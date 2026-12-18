import React, { createContext, useContext, useState, useEffect } from 'react';
import type {
  Dealer,
  Retailer,
  Product,
  Supplier,
  PriceList,
  Order,
  StockMovement,
  Invoice,
  PaymentRecord,
  FollowUp,
} from '../types';

function loadList<T>(key: string): T[] {
  try {
    const raw = localStorage.getItem(key);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) return parsed as T[];
    }
  } catch {
    // ignore parse error
  }
  return [];
}

interface DataContextValue {
  dealers: Dealer[];
  retailers: Retailer[];
  products: Product[];
  suppliers: Supplier[];
  priceLists: PriceList[];
  orders: Order[];
  stockMovements: StockMovement[];
  invoices: Invoice[];
  payments: PaymentRecord[];
  followUps: FollowUp[];
  addDealer: (dealer: Omit<Dealer, 'id'>) => void;
  addRetailer: (retailer: Omit<Retailer, 'id'>) => void;
  addProduct: (product: Omit<Product, 'id' | 'status'>) => void;
  addSupplier: (supplier: Omit<Supplier, 'id'>) => void;
  addPriceList: (priceList: Omit<PriceList, 'id'>) => void;
  updateOrderStatus: (orderId: string, status: Order['status']) => void;
  placeDealerOrder: (customerName: string, product: Product, quantity: number) => Order;
  toggleFollowUpStatus: (id: string) => void;
  recordStockMovement: (movement: Omit<StockMovement, 'id' | 'date'>) => void;
  markInvoicePaid: (invoiceId: string) => void;
}

const DataContext = createContext<DataContextValue | undefined>(undefined);

export const DataProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [dealers, setDealers] = useState<Dealer[]>(() => loadList('e26_trade_dealers_v2'));
  const [retailers, setRetailers] = useState<Retailer[]>(() => loadList('e26_trade_retailers_v2'));
  const [products, setProducts] = useState<Product[]>(() => loadList('e26_trade_products_v2'));
  const [suppliers, setSuppliers] = useState<Supplier[]>(() => loadList('e26_trade_suppliers_v2'));
  const [priceLists, setPriceLists] = useState<PriceList[]>(() => loadList('e26_trade_pricelists_v2'));
  const [orders, setOrders] = useState<Order[]>(() => loadList('e26_trade_orders_v2'));
  const [stockMovements, setStockMovements] = useState<StockMovement[]>(() =>
    loadList('e26_trade_movements_v2')
  );
  const [invoices, setInvoices] = useState<Invoice[]>(() => loadList('e26_trade_invoices_v2'));
  const [payments, setPayments] = useState<PaymentRecord[]>(() => loadList('e26_trade_payments_v2'));
  const [followUps, setFollowUps] = useState<FollowUp[]>(() => loadList('e26_trade_followups_v2'));

  useEffect(() => localStorage.setItem('e26_trade_dealers_v2', JSON.stringify(dealers)), [dealers]);
  useEffect(() => localStorage.setItem('e26_trade_retailers_v2', JSON.stringify(retailers)), [retailers]);
  useEffect(() => localStorage.setItem('e26_trade_products_v2', JSON.stringify(products)), [products]);
  useEffect(() => localStorage.setItem('e26_trade_suppliers_v2', JSON.stringify(suppliers)), [suppliers]);
  useEffect(() => localStorage.setItem('e26_trade_pricelists_v2', JSON.stringify(priceLists)), [priceLists]);
  useEffect(() => localStorage.setItem('e26_trade_orders_v2', JSON.stringify(orders)), [orders]);
  useEffect(
    () => localStorage.setItem('e26_trade_movements_v2', JSON.stringify(stockMovements)),
    [stockMovements]
  );
  useEffect(() => localStorage.setItem('e26_trade_invoices_v2', JSON.stringify(invoices)), [invoices]);
  useEffect(() => localStorage.setItem('e26_trade_payments_v2', JSON.stringify(payments)), [payments]);
  useEffect(() => localStorage.setItem('e26_trade_followups_v2', JSON.stringify(followUps)), [followUps]);

  const addDealer = (dealer: Omit<Dealer, 'id'>) => {
    setDealers((prev) => [{ ...dealer, id: `DLR-${100 + prev.length + 1}` }, ...prev]);
  };

  const addRetailer = (retailer: Omit<Retailer, 'id'>) => {
    setRetailers((prev) => [{ ...retailer, id: `RTL-${100 + prev.length + 1}` }, ...prev]);
  };

  const addProduct = (product: Omit<Product, 'id' | 'status'>) => {
    const status: Product['status'] =
      product.stockQty === 0
        ? 'Out of Stock'
        : product.stockQty <= product.reorderLevel
        ? 'Low Stock'
        : 'In Stock';
    setProducts((prev) => [{ ...product, id: `PRD-${100 + prev.length + 1}`, status }, ...prev]);
  };

  const addSupplier = (supplier: Omit<Supplier, 'id'>) => {
    setSuppliers((prev) => [{ ...supplier, id: `SUP-${100 + prev.length + 1}` }, ...prev]);
  };

  const addPriceList = (priceList: Omit<PriceList, 'id'>) => {
    setPriceLists((prev) => [{ ...priceList, id: `PL-${100 + prev.length + 1}` }, ...prev]);
  };

  const updateOrderStatus = (orderId: string, status: Order['status']) => {
    setOrders((prev) => prev.map((o) => (o.id === orderId ? { ...o, status } : o)));
  };

  const placeDealerOrder = (customerName: string, product: Product, quantity: number): Order => {
    const orderNum = `SO-${new Date().getFullYear()}-${1001 + orders.length}`;
    const totalAmount = product.wholesalePrice * quantity;
    const newOrder: Order = {
      id: `ORD-${100 + orders.length + 1}`,
      orderNumber: orderNum,
      customerName,
      customerType: 'Dealer',
      date: new Date().toISOString().slice(0, 10),
      itemsCount: quantity,
      totalAmount,
      status: 'Pending',
      paymentStatus: 'Unpaid',
      trackingCode: `TRK-E26-${1000 + orders.length + 1}`,
      assignedRep: 'Unassigned',
    };
    setOrders((prev) => [newOrder, ...prev]);

    const newInvoice: Invoice = {
      id: `INV-${100 + invoices.length + 1}`,
      invoiceNumber: `INV-${new Date().getFullYear()}-${1001 + invoices.length}`,
      orderNumber: orderNum,
      customerName,
      issueDate: new Date().toISOString().slice(0, 10),
      dueDate: new Date(Date.now() + 30 * 86400000).toISOString().slice(0, 10),
      totalAmount,
      paidAmount: 0,
      status: 'Pending',
    };
    setInvoices((prev) => [newInvoice, ...prev]);

    return newOrder;
  };

  const toggleFollowUpStatus = (id: string) => {
    setFollowUps((prev) =>
      prev.map((f) =>
        f.id === id ? { ...f, status: f.status === 'Completed' ? 'Scheduled' : 'Completed' } : f
      )
    );
  };

  const recordStockMovement = (movement: Omit<StockMovement, 'id' | 'date'>) => {
    const now = new Date();
    const formattedDate = `${now.toISOString().slice(0, 10)} ${now.toTimeString().slice(0, 5)}`;
    const newMov: StockMovement = {
      ...movement,
      id: `MOV-${100 + stockMovements.length + 1}`,
      date: formattedDate,
    };
    setStockMovements((prev) => [newMov, ...prev]);
    setProducts((prev) =>
      prev.map((p) => {
        if (p.sku !== movement.sku) return p;
        const nextQty = Math.max(0, p.stockQty + movement.quantity);
        const nextStatus: Product['status'] =
          nextQty === 0 ? 'Out of Stock' : nextQty <= p.reorderLevel ? 'Low Stock' : 'In Stock';
        return { ...p, stockQty: nextQty, status: nextStatus };
      })
    );
  };

  const markInvoicePaid = (invoiceId: string) => {
    setInvoices((prev) =>
      prev.map((inv) => {
        if (inv.id !== invoiceId) return inv;
        const remaining = inv.totalAmount - inv.paidAmount;
        if (remaining > 0) {
          setPayments((pPrev) => [
            {
              id: `PAY-${100 + pPrev.length + 1}`,
              receiptNo: `RCPT-${1001 + pPrev.length}`,
              invoiceNumber: inv.invoiceNumber,
              customerName: inv.customerName,
              date: new Date().toISOString().slice(0, 10),
              amount: remaining,
              method: 'Bank Transfer',
              status: 'Cleared',
            },
            ...pPrev,
          ]);
        }
        return { ...inv, paidAmount: inv.totalAmount, status: 'Paid' };
      })
    );
  };

  return (
    <DataContext.Provider
      value={{
        dealers,
        retailers,
        products,
        suppliers,
        priceLists,
        orders,
        stockMovements,
        invoices,
        payments,
        followUps,
        addDealer,
        addRetailer,
        addProduct,
        addSupplier,
        addPriceList,
        updateOrderStatus,
        placeDealerOrder,
        toggleFollowUpStatus,
        recordStockMovement,
        markInvoicePaid,
      }}
    >
      {children}
    </DataContext.Provider>
  );
};

export const useData = () => {
  const ctx = useContext(DataContext);
  if (!ctx) throw new Error('useData must be used within DataProvider');
  return ctx;
};
