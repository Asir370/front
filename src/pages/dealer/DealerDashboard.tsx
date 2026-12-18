import React, { useState } from 'react';
import {
  LayoutDashboard,
  Package,
  ShoppingCart,
  Truck,
  FileText,
  CreditCard,
  Wallet,
  Plus,
} from 'lucide-react';
import { DashboardLayout, type NavItem } from '../../components/layout/DashboardLayout';
import { StatCard } from '../../components/ui/StatCard';
import { StatusBadge } from '../../components/ui/StatusBadge';
import { Modal } from '../../components/ui/Modal';
import { HeroBanner } from '../../components/ui/HeroBanner';
import { useAuth } from '../../context/AuthContext';
import { useData } from '../../context/DataContext';
import { useToast } from '../../context/ToastContext';
import type { Product } from '../../types';

export const DEALER_NAV_ITEMS: NavItem[] = [
  { label: 'Partner Overview', to: '/dealer/dashboard', icon: LayoutDashboard },
  { label: 'Available Products', to: '/dealer/catalog', icon: Package },
  { label: 'My Orders', to: '/dealer/orders', icon: ShoppingCart },
  { label: 'Order Tracking', to: '/dealer/tracking', icon: Truck },
  { label: 'My Invoices', to: '/dealer/invoices', icon: FileText },
  { label: 'Payment History', to: '/dealer/payments', icon: CreditCard },
];

export const DealerDashboard: React.FC<{ section?: string }> = ({ section = 'overview' }) => {
  const { currentUser } = useAuth();
  const { products, orders, invoices, payments, placeDealerOrder } = useData();
  const { showToast } = useToast();

  const [orderProduct, setOrderProduct] = useState<Product | null>(null);
  const [orderQty, setOrderQty] = useState(10);

  const accountName = currentUser?.companyName || currentUser?.fullName || 'Apex Distributors Pvt Ltd';

  // Show orders & invoices relevant to the dealer (or fallback to sample dealer items for newly created dealer users)
  const myOrders = orders.filter((o) =>
    o.customerName.toLowerCase().includes(accountName.split(' ')[0].toLowerCase())
  );
  const displayOrders = myOrders.length > 0 ? myOrders : orders.slice(0, 3);

  const myInvoices = invoices.filter((i) =>
    i.customerName.toLowerCase().includes(accountName.split(' ')[0].toLowerCase())
  );
  const displayInvoices = myInvoices.length > 0 ? myInvoices : invoices.slice(0, 3);

  const outstandingBalance = displayInvoices.reduce(
    (sum, inv) => sum + (inv.totalAmount - inv.paidAmount),
    0
  );

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!orderProduct || orderQty < 1) return;
    const created = placeDealerOrder(accountName, orderProduct, orderQty);
    showToast(
      'Wholesale order placed',
      `Order ${created.orderNumber} for ${orderQty} × ${orderProduct.name} submitted.`,
      'success'
    );
    setOrderProduct(null);
    setOrderQty(10);
  };

  return (
    <DashboardLayout
      navItems={DEALER_NAV_ITEMS}
      pageTitle="Dealer / Retailer Portal"
      pageSubtitle={`Welcome, ${accountName} • Wholesale catalog, live tracking & billing`}
    >
      <HeroBanner
        subtitle="Browse wholesale stock, place orders, track shipments, and manage your invoices."
        quote="Reliable supply, transparent pricing, and seamless fulfillment."
        tagline="ORDER · TRACK · PROSPER"
      />

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <StatCard
          index={0}
          to="/dealer/catalog"
          title="Available Products"
          value={products.filter((p) => p.stockQty > 0).length}
          subtitle="ready for dispatch"
          icon={Package}
          accentClass="bg-sky-50 text-sky-600"
        />
        <StatCard
          index={1}
          to="/dealer/orders"
          title="My Orders"
          value={displayOrders.length}
          trend={`${displayOrders.filter((o) => o.status !== 'Delivered').length} active`}
          trendUp
          icon={ShoppingCart}
          accentClass="bg-cyan-50 text-cyan-600"
        />
        <StatCard
          index={2}
          to="/dealer/invoices"
          title="My Invoices"
          value={displayInvoices.length}
          subtitle="current billing cycle"
          icon={FileText}
          accentClass="bg-indigo-50 text-indigo-600"
        />
        <StatCard
          index={3}
          to="/dealer/payments"
          title="Outstanding Balance"
          value={`$${outstandingBalance.toLocaleString()}`}
          subtitle="Net-30 credit terms"
          icon={Wallet}
          accentClass="bg-amber-50 text-amber-600"
        />
      </div>

      {/* Available Products Catalog */}
      {(section === 'overview' || section === 'catalog') && (
        <div className="mt-6 rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm">
          <div className="flex items-center justify-between mb-5">
            <div>
              <h2 className="text-base font-bold text-slate-900 font-display">
                Available Wholesale Products
              </h2>
              <p className="text-xs text-slate-500">Place direct wholesale orders from live stock</p>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
            {products.map((p) => (
              <div
                key={p.id}
                className="rounded-xl border border-slate-200/80 p-4 flex flex-col justify-between hover:border-sky-300 transition-colors"
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <span className="text-[11px] font-semibold text-slate-400">{p.sku}</span>
                    <StatusBadge label={p.status} />
                  </div>
                  <h3 className="mt-1.5 text-sm font-bold text-slate-900">{p.name}</h3>
                  <p className="text-xs text-slate-500 mt-0.5">{p.category}</p>
                </div>
                <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between">
                  <div>
                    <span className="text-base font-extrabold text-slate-900">${p.wholesalePrice}</span>
                    <span className="text-xs text-slate-400 ml-1">/ {p.unit.slice(0, -1)}</span>
                  </div>
                  <button
                    disabled={p.stockQty === 0}
                    onClick={() => {
                      setOrderProduct(p);
                      setOrderQty(10);
                    }}
                    className="inline-flex items-center gap-1 rounded-lg bg-sky-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-sky-700 disabled:opacity-40 disabled:cursor-not-allowed"
                  >
                    <Plus className="h-3.5 w-3.5" />
                    Order
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Orders & Tracking */}
      {(section === 'overview' || section === 'orders' || section === 'tracking') && (
        <div className="mt-6 rounded-2xl border border-slate-200/80 bg-white shadow-sm overflow-hidden">
          <div className="px-6 py-4 border-b border-slate-100">
            <h3 className="text-sm font-bold text-slate-900 font-display">
              {section === 'tracking' ? 'Live Shipment Tracking' : 'My Orders'}
            </h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 text-slate-500 uppercase">
                <tr>
                  <th className="px-6 py-3 font-semibold">Order #</th>
                  <th className="px-4 py-3 font-semibold">Date</th>
                  <th className="px-4 py-3 font-semibold">Items</th>
                  <th className="px-4 py-3 font-semibold">Total</th>
                  <th className="px-4 py-3 font-semibold">Tracking ID</th>
                  <th className="px-4 py-3 font-semibold">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {displayOrders.map((o) => (
                  <tr key={o.id} className="hover:bg-slate-50/70">
                    <td className="px-6 py-3.5 font-bold text-slate-900">{o.orderNumber}</td>
                    <td className="px-4 py-3.5 text-slate-600">{o.date}</td>
                    <td className="px-4 py-3.5 text-slate-700">{o.itemsCount}</td>
                    <td className="px-4 py-3.5 font-semibold text-slate-900">
                      ${o.totalAmount.toLocaleString()}
                    </td>
                    <td className="px-4 py-3.5 font-mono text-sky-700">{o.trackingCode}</td>
                    <td className="px-4 py-3.5">
                      <StatusBadge label={o.status} dot />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Invoices & Payment History */}
      {(section === 'overview' || section === 'invoices' || section === 'payments') && (
        <div className="mt-6 grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="rounded-2xl border border-slate-200/80 bg-white shadow-sm overflow-hidden">
            <div className="px-6 py-4 border-b border-slate-100">
              <h3 className="text-sm font-bold text-slate-900 font-display">My Invoices</h3>
            </div>
            <div className="divide-y divide-slate-100">
              {displayInvoices.map((inv) => (
                <div key={inv.id} className="p-4 flex items-center justify-between">
                  <div>
                    <p className="text-xs font-bold text-slate-900">{inv.invoiceNumber}</p>
                    <p className="text-[11px] text-slate-500">
                      Issued {inv.issueDate} • Due {inv.dueDate}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs font-bold text-slate-900">${inv.totalAmount.toLocaleString()}</p>
                    <StatusBadge label={inv.status} dot />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200/80 bg-white shadow-sm overflow-hidden">
            <div className="px-6 py-4 border-b border-slate-100">
              <h3 className="text-sm font-bold text-slate-900 font-display">Payment History</h3>
            </div>
            <div className="divide-y divide-slate-100">
              {payments.slice(0, 4).map((p) => (
                <div key={p.id} className="p-4 flex items-center justify-between">
                  <div>
                    <p className="text-xs font-bold text-slate-900">{p.receiptNo}</p>
                    <p className="text-[11px] text-slate-500">
                      {p.invoiceNumber} • {p.method} • {p.date}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs font-bold text-emerald-600">${p.amount.toLocaleString()}</p>
                    <StatusBadge label={p.status} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Quick Order Modal */}
      <Modal
        isOpen={Boolean(orderProduct)}
        onClose={() => setOrderProduct(null)}
        title="Place Wholesale Order"
        subtitle={orderProduct?.name}
        maxWidth="max-w-md"
      >
        {orderProduct && (
          <form onSubmit={handlePlaceOrder} className="space-y-4">
            <div className="rounded-xl bg-slate-50 p-3.5 text-xs space-y-1">
              <p className="font-semibold text-slate-900">SKU: {orderProduct.sku}</p>
              <p className="text-slate-600">
                Unit Wholesale Price: <strong>${orderProduct.wholesalePrice}</strong>
              </p>
              <p className="text-slate-600">Available Stock: {orderProduct.stockQty}</p>
            </div>
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
                Order Quantity
              </label>
              <input
                type="number"
                min={1}
                max={orderProduct.stockQty}
                value={orderQty}
                onChange={(e) => setOrderQty(Number(e.target.value))}
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:border-sky-500 focus:outline-none"
              />
            </div>
            <div className="flex items-center justify-between pt-2 border-t border-slate-100 text-sm">
              <span className="text-slate-600">Order Total</span>
              <span className="text-lg font-extrabold text-slate-900">
                ${(orderProduct.wholesalePrice * orderQty).toLocaleString()}
              </span>
            </div>
            <div className="flex justify-end gap-2.5 pt-2">
              <button
                type="button"
                onClick={() => setOrderProduct(null)}
                className="rounded-xl border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="rounded-xl bg-sky-600 px-5 py-2 text-sm font-semibold text-white hover:bg-sky-700"
              >
                Confirm Order
              </button>
            </div>
          </form>
        )}
      </Modal>
    </DashboardLayout>
  );
};
