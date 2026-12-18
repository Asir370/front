export type UserRole = 'ADMIN' | 'SALES' | 'INVENTORY' | 'FINANCE' | 'DEALER';

export type UserStatus = 'Active' | 'Inactive';

export interface User {
  id: string;
  fullName: string;
  email: string;
  phoneNumber: string;
  password: string;
  role: UserRole;
  status: UserStatus;
  createdAt: string;
  lastLogin?: string;
  territory?: string;
  companyName?: string;
}

export interface Dealer {
  id: string;
  name: string;
  contactPerson: string;
  email: string;
  phone: string;
  region: string;
  tier: 'Platinum' | 'Gold' | 'Silver';
  creditLimit: number;
  outstandingBalance: number;
  status: 'Active' | 'On Hold';
  assignedSalesRep: string;
}

export interface Retailer {
  id: string;
  storeName: string;
  ownerName: string;
  email: string;
  phone: string;
  city: string;
  linkedDealer: string;
  monthlyVolume: number;
  status: 'Active' | 'Inactive';
  assignedSalesRep: string;
}

export interface Product {
  id: string;
  sku: string;
  name: string;
  category: string;
  supplier: string;
  wholesalePrice: number;
  mrp: number;
  stockQty: number;
  reorderLevel: number;
  unit: string;
  status: 'In Stock' | 'Low Stock' | 'Out of Stock';
}

export interface Supplier {
  id: string;
  name: string;
  category: string;
  contactPerson: string;
  email: string;
  phone: string;
  leadTimeDays: number;
  rating: number;
  status: 'Active' | 'Review';
}

export interface PriceList {
  id: string;
  name: string;
  tier: 'Platinum' | 'Gold' | 'Silver' | 'Retail Standard';
  discountPercent: number;
  effectiveFrom: string;
  productsCount: number;
  status: 'Active' | 'Draft';
}

export interface Order {
  id: string;
  orderNumber: string;
  customerName: string;
  customerType: 'Dealer' | 'Retailer';
  date: string;
  itemsCount: number;
  totalAmount: number;
  status: 'Pending' | 'Processing' | 'Dispatched' | 'Delivered' | 'Cancelled';
  paymentStatus: 'Paid' | 'Partial' | 'Unpaid';
  trackingCode?: string;
  assignedRep: string;
}

export interface StockMovement {
  id: string;
  date: string;
  sku: string;
  productName: string;
  type: 'Goods Received' | 'Dispatch' | 'Adjustment' | 'Return';
  quantity: number;
  warehouse: string;
  reference: string;
  performedBy: string;
}

export interface Invoice {
  id: string;
  invoiceNumber: string;
  orderNumber: string;
  customerName: string;
  issueDate: string;
  dueDate: string;
  totalAmount: number;
  paidAmount: number;
  status: 'Paid' | 'Partial' | 'Overdue' | 'Pending';
}

export interface PaymentRecord {
  id: string;
  receiptNo: string;
  invoiceNumber: string;
  customerName: string;
  date: string;
  amount: number;
  method: 'Bank Transfer' | 'NEFT/RTGS' | 'UPI Corporate' | 'Cheque';
  status: 'Cleared' | 'Processing';
}

export interface FollowUp {
  id: string;
  accountName: string;
  accountType: 'Dealer' | 'Retailer';
  topic: string;
  dueDate: string;
  priority: 'High' | 'Medium' | 'Low';
  status: 'Scheduled' | 'Completed' | 'Overdue';
}

export const ROLE_LABELS: Record<UserRole, string> = {
  ADMIN: 'Admin',
  SALES: 'Sales Team',
  INVENTORY: 'Inventory & Dispatch',
  FINANCE: 'Finance',
  DEALER: 'Dealer / Retailer',
};

export const ROLE_ROUTES: Record<UserRole, string> = {
  ADMIN: '/admin/dashboard',
  SALES: '/sales/dashboard',
  INVENTORY: '/inventory/dashboard',
  FINANCE: '/finance/dashboard',
  DEALER: '/dealer/dashboard',
};
