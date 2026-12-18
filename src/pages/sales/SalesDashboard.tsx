import React from 'react';
import {
  LayoutDashboard,
  Building,
  Store,
  ShoppingCart,
  CalendarClock,
  Target,
  TrendingUp,
  CheckCircle2,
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
import { REVENUE_CHART_DATA } from '../../data/mockData';

export const SALES_NAV_ITEMS: NavItem[] = [
  { label: 'Sales Overview', to: '/sales/dashboard', icon: LayoutDashboard },
  { label: 'Assigned Dealers', to: '/sales/dealers', icon: Building },
  { label: 'Assigned Retailers', to: '/sales/retailers', icon: Store },
  { label: 'Pending Orders', to: '/sales/orders', icon: ShoppingCart },
  { label: 'Follow-ups', to: '/sales/follow-ups', icon: CalendarClock },
  { label: 'Sales Targets', to: '/sales/targets', icon: Target },
];

export const SalesDashboard: React.FC<{ section?: string }> = ({ section = 'overview' }) => {
  const { dealers, retailers, orders, followUps, toggleFollowUpStatus } = useData();
  const { showToast } = useToast();

  const totalSales = orders.reduce((sum, o) => sum + o.totalAmount, 0);
  const pendingOrders = orders.filter((o) => o.status === 'Pending' || o.status === 'Processing');
  const openFollowUps = followUps.filter((f) => f.status !== 'Completed');

  const pageMeta: Record<string, { title: string; subtitle: string }> = {
    overview: {
      title: 'Sales Team Dashboard',
      subtitle: 'Territory pipeline, assigned accounts, follow-ups, and quota attainment',
    },
    dealers: {
      title: 'Assigned Dealers',
      subtitle: 'Wholesale distributor accounts in your territory',
    },
    retailers: {
      title: 'Assigned Retailers',
      subtitle: 'Retail outlets managed under your regional quota',
    },
    orders: {
      title: 'Pending Orders',
      subtitle: 'Orders awaiting confirmation or warehouse processing',
    },
    followups: {
      title: 'Account Follow-ups',
      subtitle: 'Scheduled calls, restock reminders, and collection check-ins',
    },
    targets: {
      title: 'Sales Targets',
      subtitle: 'Monthly revenue attainment against regional targets',
    },
  };

  const currentMeta = pageMeta[section] || pageMeta.overview;

  return (
    <DashboardLayout
      navItems={SALES_NAV_ITEMS}
      pageTitle={currentMeta.title}
      pageSubtitle={currentMeta.subtitle}
    >
      <HeroBanner
        subtitle="Track your assigned dealers, retail pipelines, follow-ups, and monthly territory targets."
        quote="Every customer conversation is an opportunity to build lasting trade trust."
        tagline="CONNECT · GROW · CLOSE"
      />

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <StatCard
          index={0}
          to="/sales/dealers"
          title="Assigned Dealers"
          value={dealers.length}
          trend="4 Platinum/Gold"
          trendUp
          icon={Building}
          accentClass="bg-emerald-50 text-emerald-600"
        />
        <StatCard
          index={1}
          to="/sales/retailers"
          title="Assigned Retailers"
          value={retailers.length}
          trend="+2 this month"
          trendUp
          icon={Store}
          accentClass="bg-teal-50 text-teal-600"
        />
        <StatCard
          index={2}
          to="/sales/targets"
          title="Total Sales"
          value={`$${totalSales.toLocaleString()}`}
          trend="109% of target"
          trendUp
          icon={TrendingUp}
          accentClass="bg-emerald-50 text-emerald-700"
        />
        <StatCard
          index={3}
          to="/sales/orders"
          title="Pending Orders"
          value={pendingOrders.length}
          subtitle={`${openFollowUps.length} open follow-ups`}
          icon={ShoppingCart}
          accentClass="bg-amber-50 text-amber-600"
        />
      </div>

      {/* Sales Targets Chart */}
      {(section === 'overview' || section === 'targets') && (
        <div className="mt-6 rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm">
          <div className="flex items-center justify-between mb-5">
            <div>
              <h2 className="text-base font-bold text-slate-900 font-display">
                Sales Targets vs Actual Achievement
              </h2>
              <p className="text-xs text-slate-500">6-month territory quota performance (USD)</p>
            </div>
            <StatusBadge label="On Track" variant="success" dot />
          </div>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={REVENUE_CHART_DATA}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
                <XAxis dataKey="month" tick={{ fontSize: 12, fill: '#64748b' }} axisLine={false} tickLine={false} />
                <YAxis
                  tick={{ fontSize: 12, fill: '#64748b' }}
                  axisLine={false}
                  tickLine={false}
                  tickFormatter={(v) => `$${v / 1000}k`}
                />
                <Tooltip formatter={(val: unknown) => [`$${Number(val).toLocaleString()}`, '']} />
                <Legend />
                <Bar dataKey="revenue" name="Actual Sales" fill="#059669" radius={[6, 6, 0, 0]} />
                <Bar dataKey="target" name="Monthly Target" fill="#cbd5e1" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}

      {/* Follow-ups & Pending Orders */}
      <div className="mt-6 grid grid-cols-1 lg:grid-cols-2 gap-6">
        {(section === 'overview' || section === 'followups') && (
          <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="text-sm font-bold text-slate-900 font-display">Follow-ups Queue</h3>
                <p className="text-xs text-slate-500">Click check to mark follow-up completed</p>
              </div>
              <span className="text-xs font-semibold text-emerald-700">{openFollowUps.length} open</span>
            </div>
            <div className="space-y-3">
              {followUps.map((f) => (
                <div
                  key={f.id}
                  className="flex items-start justify-between gap-3 rounded-xl border border-slate-100 p-3.5 hover:bg-slate-50/70"
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <p className="text-xs font-bold text-slate-900 truncate">{f.accountName}</p>
                      <StatusBadge label={f.priority} />
                    </div>
                    <p className="text-xs text-slate-600 mt-1">{f.topic}</p>
                    <p className="text-[11px] text-slate-400 mt-1">Due: {f.dueDate}</p>
                  </div>
                  <button
                    onClick={() => {
                      toggleFollowUpStatus(f.id);
                      showToast('Follow-up updated', `${f.accountName} status toggled.`, 'success');
                    }}
                    className={`shrink-0 rounded-lg p-2 transition-colors ${
                      f.status === 'Completed'
                        ? 'bg-emerald-100 text-emerald-700'
                        : 'bg-slate-100 text-slate-500 hover:bg-emerald-50 hover:text-emerald-600'
                    }`}
                    title="Toggle completed"
                  >
                    <CheckCircle2 className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {(section === 'overview' || section === 'orders') && (
          <div className="rounded-2xl border border-slate-200/80 bg-white shadow-sm overflow-hidden">
            <div className="px-5 py-4 border-b border-slate-100">
              <h3 className="text-sm font-bold text-slate-900 font-display">Pending & Active Orders</h3>
              <p className="text-xs text-slate-500">Orders from your assigned accounts</p>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-50 text-slate-500 uppercase">
                  <tr>
                    <th className="px-5 py-3 font-semibold">Order</th>
                    <th className="px-4 py-3 font-semibold">Account</th>
                    <th className="px-4 py-3 font-semibold">Amount</th>
                    <th className="px-4 py-3 font-semibold">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {orders.map((o) => (
                    <tr key={o.id} className="hover:bg-slate-50/70">
                      <td className="px-5 py-3.5 font-semibold text-slate-900">{o.orderNumber}</td>
                      <td className="px-4 py-3.5 text-slate-700">{o.customerName}</td>
                      <td className="px-4 py-3.5 font-semibold text-slate-900">
                        ${o.totalAmount.toLocaleString()}
                      </td>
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
      </div>

      {/* Assigned Dealers / Retailers Table when focused */}
      {(section === 'dealers' || section === 'retailers' || section === 'overview') && (
        <div className="mt-6 rounded-2xl border border-slate-200/80 bg-white shadow-sm overflow-hidden">
          <div className="px-6 py-4 border-b border-slate-100">
            <h3 className="text-sm font-bold text-slate-900 font-display">
              {section === 'retailers' ? 'Assigned Retailers Directory' : 'Assigned Dealers Directory'}
            </h3>
          </div>
          <div className="overflow-x-auto">
            {section === 'retailers' ? (
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-50 text-slate-500 uppercase">
                  <tr>
                    <th className="px-6 py-3 font-semibold">Store</th>
                    <th className="px-4 py-3 font-semibold">City</th>
                    <th className="px-4 py-3 font-semibold">Linked Dealer</th>
                    <th className="px-4 py-3 font-semibold">Monthly Volume</th>
                    <th className="px-4 py-3 font-semibold">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {retailers.map((r) => (
                    <tr key={r.id}>
                      <td className="px-6 py-3.5 font-semibold text-slate-900">{r.storeName}</td>
                      <td className="px-4 py-3.5 text-slate-700">{r.city}</td>
                      <td className="px-4 py-3.5 text-slate-700">{r.linkedDealer}</td>
                      <td className="px-4 py-3.5 font-semibold text-emerald-700">
                        ${r.monthlyVolume.toLocaleString()}
                      </td>
                      <td className="px-4 py-3.5">
                        <StatusBadge label={r.status} dot />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            ) : (
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-50 text-slate-500 uppercase">
                  <tr>
                    <th className="px-6 py-3 font-semibold">Dealer</th>
                    <th className="px-4 py-3 font-semibold">Region</th>
                    <th className="px-4 py-3 font-semibold">Tier</th>
                    <th className="px-4 py-3 font-semibold">Credit Limit</th>
                    <th className="px-4 py-3 font-semibold">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {dealers.map((d) => (
                    <tr key={d.id}>
                      <td className="px-6 py-3.5 font-semibold text-slate-900">{d.name}</td>
                      <td className="px-4 py-3.5 text-slate-700">{d.region}</td>
                      <td className="px-4 py-3.5"><StatusBadge label={d.tier} /></td>
                      <td className="px-4 py-3.5 font-semibold text-slate-900">
                        ${d.creditLimit.toLocaleString()}
                      </td>
                      <td className="px-4 py-3.5"><StatusBadge label={d.status} dot /></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </div>
      )}
    </DashboardLayout>
  );
};
