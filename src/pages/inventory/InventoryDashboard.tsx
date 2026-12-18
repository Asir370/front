import React from 'react';
import {
  LayoutDashboard,
  Boxes,
  Truck,
  ArrowLeftRight,
  MapPin,
  AlertTriangle,
  PackageCheck,
} from 'lucide-react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from 'recharts';
import { DashboardLayout, type NavItem } from '../../components/layout/DashboardLayout';
import { StatCard } from '../../components/ui/StatCard';
import { StatusBadge } from '../../components/ui/StatusBadge';
import { HeroBanner } from '../../components/ui/HeroBanner';
import { useData } from '../../context/DataContext';
import { useToast } from '../../context/ToastContext';
import { INVENTORY_CHART_DATA } from '../../data/mockData';

export const INVENTORY_NAV_ITEMS: NavItem[] = [
  { label: 'Warehouse Overview', to: '/inventory/dashboard', icon: LayoutDashboard },
  { label: 'Stock Levels', to: '/inventory/stock', icon: Boxes },
  { label: 'Pending Dispatch', to: '/inventory/dispatch', icon: Truck },
  { label: 'Stock Movements', to: '/inventory/movements', icon: ArrowLeftRight },
  { label: 'Delivery Tracking', to: '/inventory/tracking', icon: MapPin },
];

export const InventoryDashboard: React.FC<{ section?: string }> = ({ section = 'overview' }) => {
  const { products, orders, stockMovements, updateOrderStatus, recordStockMovement } = useData();
  const { showToast } = useToast();

  const totalStock = products.reduce((sum, p) => sum + p.stockQty, 0);
  const lowStockCount = products.filter((p) => p.status !== 'In Stock').length;
  const pendingDispatch = orders.filter((o) => o.status === 'Pending' || o.status === 'Processing');
  const goodsReceivedQty = stockMovements
    .filter((m) => m.type === 'Goods Received')
    .reduce((sum, m) => sum + m.quantity, 0);

  return (
    <DashboardLayout
      navItems={INVENTORY_NAV_ITEMS}
      pageTitle="Inventory & Dispatch Dashboard"
      pageSubtitle="Warehouse stock health, inbound GRNs, dispatch queue, and fleet tracking"
    >
      <HeroBanner
        subtitle="Monitor warehouse stock levels, inbound receipts, and outbound delivery dispatches."
        quote="Precision in inventory keeps every promise on schedule."
        tagline="STOCK · DISPATCH · TRACK"
      />

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <StatCard
          index={0}
          to="/inventory/stock"
          title="Total Stock"
          value={totalStock.toLocaleString()}
          subtitle="units across 2 hubs"
          icon={Boxes}
          accentClass="bg-amber-50 text-amber-600"
        />
        <StatCard
          index={1}
          to="/inventory/stock"
          title="Low Stock Products"
          value={lowStockCount}
          trend="Action required"
          trendUp={false}
          icon={AlertTriangle}
          accentClass="bg-rose-50 text-rose-600"
        />
        <StatCard
          index={2}
          to="/inventory/dispatch"
          title="Pending Dispatch"
          value={pendingDispatch.length}
          subtitle="orders ready to ship"
          icon={Truck}
          accentClass="bg-orange-50 text-orange-600"
        />
        <StatCard
          index={3}
          to="/inventory/movements"
          title="Goods Received"
          value={`+${goodsReceivedQty}`}
          trend="This week"
          trendUp
          icon={PackageCheck}
          accentClass="bg-emerald-50 text-emerald-600"
        />
      </div>

      {/* Inbound vs Outbound Chart */}
      {section === 'overview' && (
        <div className="mt-6 rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm">
          <div className="mb-5">
            <h2 className="text-base font-bold text-slate-900 font-display">
              Weekly Warehouse Throughput
            </h2>
            <p className="text-xs text-slate-500">Goods received vs outbound dispatches (Units)</p>
          </div>
          <div className="h-68">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={INVENTORY_CHART_DATA}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
                <XAxis dataKey="day" tick={{ fontSize: 12, fill: '#64748b' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 12, fill: '#64748b' }} axisLine={false} tickLine={false} />
                <Tooltip />
                <Legend />
                <Bar dataKey="received" name="Goods Received" fill="#d97706" radius={[6, 6, 0, 0]} />
                <Bar dataKey="dispatched" name="Dispatched" fill="#1e293b" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}

      {/* Pending Dispatch & Low Stock */}
      <div className="mt-6 grid grid-cols-1 lg:grid-cols-2 gap-6">
        {(section === 'overview' || section === 'dispatch' || section === 'tracking') && (
          <div className="rounded-2xl border border-slate-200/80 bg-white shadow-sm overflow-hidden">
            <div className="px-6 py-4 border-b border-slate-100">
              <h3 className="text-sm font-bold text-slate-900 font-display">
                {section === 'tracking' ? 'Delivery Tracking' : 'Dispatch & Delivery Queue'}
              </h3>
              <p className="text-xs text-slate-500">Dispatch pending orders or mark delivered</p>
            </div>
            <div className="divide-y divide-slate-100">
              {orders.map((o) => (
                <div key={o.id} className="p-4 flex items-center justify-between gap-3 hover:bg-slate-50/70">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold text-slate-900">{o.orderNumber}</span>
                      <StatusBadge label={o.status} dot />
                    </div>
                    <p className="text-xs text-slate-600 mt-1">
                      {o.customerName} • {o.itemsCount} items
                    </p>
                    <p className="text-[11px] text-slate-400 mt-0.5">Tracking: {o.trackingCode}</p>
                  </div>
                  {o.status === 'Pending' || o.status === 'Processing' ? (
                    <button
                      onClick={() => {
                        updateOrderStatus(o.id, 'Dispatched');
                        showToast('Order dispatched', `${o.orderNumber} is now in transit.`, 'success');
                      }}
                      className="rounded-xl bg-amber-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-amber-700"
                    >
                      Dispatch
                    </button>
                  ) : o.status === 'Dispatched' ? (
                    <button
                      onClick={() => {
                        updateOrderStatus(o.id, 'Delivered');
                        showToast('Delivery confirmed', `${o.orderNumber} marked delivered.`, 'success');
                      }}
                      className="rounded-xl border border-emerald-200 bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-700 hover:bg-emerald-100"
                    >
                      Mark Delivered
                    </button>
                  ) : (
                    <span className="text-xs font-semibold text-emerald-600">Completed</span>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {(section === 'overview' || section === 'stock' || section === 'movements') && (
          <div className="rounded-2xl border border-slate-200/80 bg-white shadow-sm overflow-hidden">
            <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
              <div>
                <h3 className="text-sm font-bold text-slate-900 font-display">
                  {section === 'movements' ? 'Stock Movement Ledger' : 'SKU Stock & Quick Restock'}
                </h3>
                <p className="text-xs text-slate-500">Live inventory quantities</p>
              </div>
            </div>
            <div className="divide-y divide-slate-100">
              {section === 'movements'
                ? stockMovements.map((m) => (
                    <div key={m.id} className="p-4 flex items-center justify-between">
                      <div>
                        <p className="text-xs font-bold text-slate-900">{m.productName}</p>
                        <p className="text-[11px] text-slate-500">
                          {m.reference} • {m.warehouse} • {m.date}
                        </p>
                      </div>
                      <span
                        className={`text-sm font-bold ${
                          m.quantity >= 0 ? 'text-emerald-600' : 'text-rose-600'
                        }`}
                      >
                        {m.quantity >= 0 ? `+${m.quantity}` : m.quantity}
                      </span>
                    </div>
                  ))
                : products.map((p) => (
                    <div key={p.id} className="p-4 flex items-center justify-between gap-3">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-bold text-slate-900">{p.name}</span>
                          <StatusBadge label={p.status} />
                        </div>
                        <p className="text-[11px] text-slate-500 mt-0.5">
                          {p.sku} • On hand: <strong>{p.stockQty}</strong> {p.unit}
                        </p>
                      </div>
                      <button
                        onClick={() => {
                          recordStockMovement({
                            sku: p.sku,
                            productName: p.name,
                            type: 'Goods Received',
                            quantity: 50,
                            warehouse: 'Central Hub A',
                            reference: `GRN-${Math.floor(100 + Math.random() * 899)}`,
                            performedBy: 'Rohan Kulkarni',
                          });
                          showToast('Goods Received', `+50 ${p.unit} added to ${p.sku}.`, 'success');
                        }}
                        className="rounded-xl border border-amber-200 bg-amber-50 px-3 py-1.5 text-xs font-semibold text-amber-800 hover:bg-amber-100 shrink-0"
                      >
                        +50 GRN
                      </button>
                    </div>
                  ))}
            </div>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
};
