import { Stats, TrendDataPoint, VendorSpend, CategorySpend, CashOutflow, Invoice, InvoiceStatus } from '../types';
import { rawInvoiceData } from '../data/Analytics_Test_Data';

// --- UTILITY FUNCTIONS ---

const formatCurrency = (value: number) => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value);
};

const formatNumber = (value: number) => {
  return new Intl.NumberFormat('en-US').format(value);
};

// --- DATA TRANSFORMATION LOGIC ---

const processedInvoices: Invoice[] = rawInvoiceData
  .map((raw: any): Invoice | null => {
    const total = raw.extractedData?.llmData?.summary?.value?.invoiceTotal?.value;
    // Skip if essential data is missing
    if (!raw._id || !total) {
      return null;
    }
    
    let status = InvoiceStatus.Pending;
    const dueDateString = raw.extractedData?.llmData?.payment?.value?.dueDate?.value;
    if (dueDateString) {
        const dueDate = new Date(dueDateString);
        const today = new Date();
        if (dueDate < today) {
            status = InvoiceStatus.Overdue;
        }
    }
    // Note: 'Paid' status is not available in the source data, so we'll use Pending/Overdue.
    // For visual variety, we can uncomment the following line to randomly assign some as paid.
    // if (Math.random() > 0.5) status = InvoiceStatus.Paid;


    return {
      id: raw._id,
      vendorName: raw.extractedData?.llmData?.vendor?.value?.vendorName?.value || 'Unknown Vendor',
      date: raw.extractedData?.llmData?.invoice?.value?.invoiceDate?.value || new Date().toISOString().split('T')[0],
      invoiceNumber: raw.extractedData?.llmData?.invoice?.value?.invoiceId?.value || 'N/A',
      amount: Math.abs(total),
      status: status,
      dueDate: dueDateString || null,
      lineItems: raw.extractedData?.llmData?.lineItems?.value?.items?.value?.map((item:any) => ({
        description: item.description?.value || 'N/A',
        quantity: item.quantity?.value || 0,
        unitPrice: Math.abs(item.unitPrice?.value || 0),
        totalPrice: Math.abs(item.totalPrice?.value || 0),
        categoryCode: item.Sachkonto?.value || 'UNKNOWN'
      })) || []
    };
  })
  .filter((invoice): invoice is Invoice => invoice !== null);
  
const simulateDelay = <T,>(data: T): Promise<T> => {
  return new Promise(resolve => setTimeout(() => resolve(data), 500 + Math.random() * 500));
};

// --- API FUNCTIONS ---

export const getStats = async (): Promise<Stats> => {
  const invoices = await getInvoices();
  const totalSpend = invoices.reduce((sum, inv) => sum + inv.amount, 0);
  const totalInvoices = invoices.length;
  const avgInvoiceValue = totalInvoices > 0 ? totalSpend / totalInvoices : 0;

  return simulateDelay({
    totalSpend,
    totalInvoices,
    documentsUploaded: rawInvoiceData.length,
    avgInvoiceValue
  });
};

export const getInvoiceTrends = async (): Promise<TrendDataPoint[]> => {
  const invoices = await getInvoices();
  const monthlyData: Record<string, { value: number; volume: number }> = {};
  
  const monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

  invoices.forEach(invoice => {
    const date = new Date(invoice.date);
    const monthIndex = date.getMonth();
    const year = date.getFullYear();
    const monthKey = `${year}-${String(monthIndex + 1).padStart(2, '0')}`;

    if (!monthlyData[monthKey]) {
      monthlyData[monthKey] = { value: 0, volume: 0 };
    }
    monthlyData[monthKey].value += invoice.amount;
    monthlyData[monthKey].volume += 1;
  });

  const trendData = Object.keys(monthlyData)
    .sort()
    .map(key => {
        const [year, month] = key.split('-');
        return {
            month: `${monthNames[parseInt(month, 10) - 1]} '${String(year).slice(2)}`,
            value: monthlyData[key].value,
            volume: monthlyData[key].volume
        };
    });
    
  return simulateDelay(trendData);
};

export const getTopVendors = async (): Promise<VendorSpend[]> => {
    const invoices = await getInvoices();
    const vendorSpend: Record<string, number> = {};

    invoices.forEach(invoice => {
        if (!vendorSpend[invoice.vendorName]) {
            vendorSpend[invoice.vendorName] = 0;
        }
        vendorSpend[invoice.vendorName] += invoice.amount;
    });

    const sortedVendors = Object.entries(vendorSpend)
        .map(([name, spend]) => ({ name, spend }))
        .sort((a, b) => b.spend - a.spend)
        .slice(0, 10);
        
    return simulateDelay(sortedVendors);
};

const sachkontoToCategory: Record<string, string> = {
    '4400': 'Services',
    '3400': 'Products',
    '4925': 'Software',
    '4910': 'Repairs',
    '4200': 'Transport',
    '3450': 'Export Goods',
    '4920': 'Accomodation',
    '4425': 'Training',
    'UNKNOWN': 'Other'
};


export const getCategorySpend = async (): Promise<CategorySpend[]> => {
    const invoices = await getInvoices();
    const categorySpend: Record<string, number> = {};

    invoices.forEach(invoice => {
        invoice.lineItems.forEach(item => {
            const category = sachkontoToCategory[item.categoryCode] || 'Other';
            if(!categorySpend[category]) {
                categorySpend[category] = 0;
            }
            categorySpend[category] += item.totalPrice;
        });
    });

    const result = Object.entries(categorySpend).map(([name, value]) => ({name, value}));
    
    return simulateDelay(result);
};

export const getCashOutflow = async (): Promise<CashOutflow[]> => {
    const invoices = await getInvoices();
    const today = new Date();
    const next4Weeks: { amount: number }[] = [{ amount: 0 }, { amount: 0 }, { amount: 0 }, { amount: 0 }];

    invoices.forEach(invoice => {
        if (invoice.status !== InvoiceStatus.Paid && invoice.dueDate) {
            const dueDate = new Date(invoice.dueDate);
            const diffTime = dueDate.getTime() - today.getTime();
            const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

            if (diffDays >= 0 && diffDays < 28) {
                const weekIndex = Math.floor(diffDays / 7);
                next4Weeks[weekIndex].amount += invoice.amount;
            }
        }
    });

    const result = next4Weeks.map((week, index) => ({
        date: `Week ${index + 1}`,
        amount: week.amount,
    }));
    
    return simulateDelay(result);
};

export const getInvoices = (): Promise<Invoice[]> => simulateDelay(processedInvoices);
