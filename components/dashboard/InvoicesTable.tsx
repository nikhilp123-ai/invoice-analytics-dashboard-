
import React, { useState, useEffect, useMemo } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../ui/Card';
import { Invoice, InvoiceStatus } from '../../types';
import { getInvoices } from '../../services/api';
import Icon from '../ui/Icon';

const getStatusClass = (status: InvoiceStatus) => {
  switch (status) {
    case InvoiceStatus.Paid:
      return 'bg-green-500/10 text-green-400';
    case InvoiceStatus.Pending:
      return 'bg-yellow-500/10 text-yellow-400';
    case InvoiceStatus.Overdue:
      return 'bg-red-500/10 text-red-400';
    default:
      return 'bg-muted text-muted-foreground';
  }
};

const InvoicesTable: React.FC = () => {
  const [invoices, setInvoices] = useState<Invoice[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  
  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      const invoiceData = await getInvoices();
      setInvoices(invoiceData);
      setLoading(false);
    };
    fetchData();
  }, []);

  const filteredInvoices = useMemo(() => {
    return invoices.filter(invoice =>
      invoice.vendorName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      invoice.invoiceNumber.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [invoices, searchTerm]);
  
  const TableSkeleton = () => (
      <div className="space-y-2">
          {[...Array(5)].map((_, i) => (
              <div key={i} className="animate-pulse flex justify-between p-4 bg-muted rounded-md">
                  <div className="h-5 bg-muted-foreground/20 rounded w-1/4"></div>
                  <div className="h-5 bg-muted-foreground/20 rounded w-1/4"></div>
                  <div className="h-5 bg-muted-foreground/20 rounded w-1/4"></div>
                  <div className="h-5 bg-muted-foreground/20 rounded w-1/4"></div>
              </div>
          ))}
      </div>
  );


  return (
    <Card>
      <CardHeader>
        <div className="flex justify-between items-center">
            <div>
                <CardTitle>Recent Invoices</CardTitle>
                <CardDescription>A list of recent invoices.</CardDescription>
            </div>
            <div className="relative w-full max-w-sm">
                <Icon name="search" className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <input
                    type="text"
                    placeholder="Search by vendor or invoice..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full bg-muted border border-border pl-10 pr-4 py-2 rounded-md text-sm"
                />
            </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="overflow-x-auto">
          {loading ? <TableSkeleton/> : (
            <table className="w-full text-sm text-left">
              <thead className="text-xs text-muted-foreground uppercase bg-muted/50">
                <tr>
                  <th scope="col" className="px-6 py-3">Vendor</th>
                  <th scope="col" className="px-6 py-3">Date</th>
                  <th scope="col" className="px-6 py-3">Invoice #</th>
                  <th scope="col" className="px-6 py-3 text-right">Amount</th>
                  <th scope="col" className="px-6 py-3 text-center">Status</th>
                </tr>
              </thead>
              <tbody>
                {filteredInvoices.slice(0, 10).map((invoice) => (
                  <tr key={invoice.id} className="border-b border-border hover:bg-muted/50">
                    <td className="px-6 py-4 font-medium">{invoice.vendorName}</td>
                    <td className="px-6 py-4 text-muted-foreground">{invoice.date}</td>
                    <td className="px-6 py-4 text-muted-foreground">{invoice.invoiceNumber}</td>
                    <td className="px-6 py-4 text-right font-mono">${invoice.amount.toFixed(2)}</td>
                    <td className="px-6 py-4 text-center">
                      <span className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusClass(invoice.status)}`}>
                        {invoice.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </CardContent>
    </Card>
  );
};

export default InvoicesTable;
