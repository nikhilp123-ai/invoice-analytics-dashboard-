export enum AppView {
  DASHBOARD = 'dashboard',
  CHAT = 'chat',
}

export interface Stats {
  totalSpend: number;
  totalInvoices: number;
  documentsUploaded: number;
  avgInvoiceValue: number;
}

export interface TrendDataPoint {
  month: string;
  value: number;
  volume: number;
}

export interface VendorSpend {
  name: string;
  spend: number;
}

export interface CategorySpend {
  name: string;
  value: number;
  // FIX: Added index signature for compatibility with the recharts Pie component,
  // which requires a generic object type that can be indexed by a string.
  [key: string]: any;
}

export interface CashOutflow {
  date: string;
  amount: number;
}

export enum InvoiceStatus {
  Paid = 'Paid',
  Pending = 'Pending',
  Overdue = 'Overdue',
}

export interface LineItem {
    description: string;
    quantity: number;
    unitPrice: number;
    totalPrice: number;
    categoryCode: string;
}

export interface Invoice {
  id: string;
  vendorName: string;
  date: string;
  invoiceNumber: string;
  amount: number;
  status: InvoiceStatus;
  dueDate?: string | null;
  lineItems: LineItem[];
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'ai';
  text?: string;
  sql?: string;
  data?: Record<string, any>[];
  isLoading?: boolean;
}
