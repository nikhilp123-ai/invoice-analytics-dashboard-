import React, { useState, useEffect } from 'react';
import OverviewCard from '../components/dashboard/OverviewCard';
import InvoiceTrendChart from '../components/dashboard/InvoiceTrendChart';
import VendorSpendChart from '../components/dashboard/VendorSpendChart';
import CategorySpendChart from '../components/dashboard/CategorySpendChart';
import InvoicesTable from '../components/dashboard/InvoicesTable';
import CashOutflowChart from '../components/dashboard/CashOutflowChart';
import Icon from '../components/ui/Icon';
import { getStats } from '../services/api';
import { Stats } from '../types';

const DashboardView: React.FC = () => {
  const [stats, setStats] = useState<Stats | null>(null);

  useEffect(() => {
    getStats().then(setStats);
  }, []);

  return (
    <div className="space-y-6">
      {/* Overview Cards */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        <OverviewCard title="Total Spend (YTD)" value={stats?.totalSpend ?? 0} formatAsCurrency icon={<Icon name="dollar" className="w-6 h-6 text-muted-foreground" />} />
        <OverviewCard title="Total Invoices Processed" value={stats?.totalInvoices ?? 0} icon={<Icon name="file" className="w-6 h-6 text-muted-foreground" />} />
        <OverviewCard title="Documents Uploaded" value={stats?.documentsUploaded ?? 0} icon={<Icon name="upload" className="w-6 h-6 text-muted-foreground" />} />
        <OverviewCard title="Average Invoice Value" value={stats?.avgInvoiceValue ?? 0} formatAsCurrency icon={<Icon name="dollar" className="w-6 h-6 text-muted-foreground" />} />
      </div>

      {/* Main Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
            <InvoiceTrendChart />
        </div>
        <div className="lg:col-span-1">
            <VendorSpendChart />
        </div>
      </div>
      
      {/* Secondary Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-1">
          <CategorySpendChart />
        </div>
        <div className="lg:col-span-2">
          <CashOutflowChart />
        </div>
      </div>

      {/* Invoices Table */}
      <div>
        <InvoicesTable />
      </div>
    </div>
  );
};

export default DashboardView;
