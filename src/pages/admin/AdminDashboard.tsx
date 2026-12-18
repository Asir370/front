import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Users,
  Building,
  Store,
  Package,
  ShoppingCart,
  ArrowUpRight,
  UserPlus,
  Plus,
  Truck,
} from 'lucide-react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  BarChart,
  Bar,
} from 'recharts';
import { DashboardLayout } from '../../components/layout/DashboardLayout';
import { StatCard } from '../../components/ui/StatCard';
import { StatusBadge } from '../../components/ui/StatusBadge';
import { ADMIN_NAV_ITEMS } from './adminNav';
import { useAuth } from '../../context/AuthContext';
import { useData } from '../../context/DataContext';
import { REVENUE_CHART_DATA } from '../../data/mockData';
import { ROLE_LABELS } from '../../types';

export const AdminDashboard: React.FC = () => {
  const { users, currentUser } = useAuth();
  const { dealers, retailers, products, orders } = useData();

  const activeUsersCount = users.filter((u) => u.status === 'Active').length;
  const totalRevenue = orders.reduce((sum, o) => sum + o.totalAmount, 0);

  const quickActions = [
    {
      label: 'Create User',
      to: '/admin/users',
      icon: UserPlus,
      cardClass: 'border-emerald-200/70 bg-emerald-50/70 text-emerald-950 hover:bg-emerald-100/80',
      iconClass: 'text-emerald-700',
    },
    {
      label: 'Add Dealer',
      to: '/admin/dealers',
      icon: Plus,
      cardClass: 'border-sky-200/70 bg-sky-50/70 text-sky-950 hover:bg-sky-100/80',
      iconClass: 'text-sky-700',
    },
    {
      label: 'Add Product',
      to: '/admin/products',
      icon: Package,
      cardClass: 'border-violet-200/70 bg-violet-50/70 text-violet-950 hover:bg-violet-100/80',
      iconClass: 'text-violet-700',
    },
    {
      label: 'Add Supplier',
      to: '/admin/suppliers',
      icon: Truck,
      cardClass: 'border-amber-200/70 bg-amber-50/70 text-amber-950 hover:bg-amber-100/80',
      iconClass: 'text-amber-700',
    },
  ];

  return (
    <DashboardLayout navItems={ADMIN_NAV_ITEMS} pageTitle="Admin Dashboard">
      {/* Synced Greeting & Thought Hero Banner */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
        className="relative rounded-2xl border border-emerald-950/20 bg-gradient-to-r from-[#142C24] via-[#19382E] to-[#142C24] text-white overflow-hidden grid grid-cols-1 lg:grid-cols-5 shadow-md shadow-emerald-950/10"
      >
        {/* Unified Ambient Effects Across Both Sides */}
        <motion.div
          aria-hidden
          animate={{ rotate: 360 }}
          transition={{ duration: 40, repeat: Infinity, ease: 'linear' }}
          className="pointer-events-none absolute -right-14 -top-14 h-48 w-48 rounded-full border border-dashed border-emerald-400/20"
        />
        <motion.div
          aria-hidden
          animate={{ scale: [1, 1.2, 1], opacity: [0.18, 0.36, 0.18] }}
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
          className="pointer-events-none absolute -right-10 -top-10 h-52 w-52 rounded-full bg-emerald-400/25 blur-3xl"
        />
        <motion.div
          aria-hidden
          animate={{ x: ['-120%', '220%'] }}
          transition={{ duration: 4.5, repeat: Infinity, repeatDelay: 5, ease: 'easeInOut' }}
          className="pointer-events-none absolute inset-y-0 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-white/8 to-transparent"
        />

        <div className="relative z-10 lg:col-span-3 p-6 sm:p-7 flex flex-col justify-center">
          <div className="flex items-center gap-2.5">
            <span className="text-[11px] font-semibold uppercase tracking-widest text-emerald-200/80">
              Good Morning,
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 border border-white/15 px-2.5 py-0.5 text-[10px] font-semibold text-emerald-200">
              <span className="relative flex h-1.5 w-1.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-400" />
              </span>
              System Active
            </span>
          </div>
          <h1 className="mt-1.5 text-2xl sm:text-3xl font-bold text-white font-serif-display">
            {currentUser?.fullName || 'Administrator'}
          </h1>
          <p className="mt-2 text-sm text-stone-300/90">
            Here’s what’s happening across your wholesale & distribution network today.
          </p>
        </div>

        <div className="relative z-10 lg:col-span-2 p-6 sm:p-7 flex flex-col justify-between border-t lg:border-t-0 lg:border-l border-white/10 bg-black/10">
          <p className="text-base sm:text-lg italic leading-snug text-stone-100 font-serif-display">
            “Strong partnerships power every supply chain.”
          </p>
          <p className="mt-4 text-[10px] font-semibold uppercase tracking-[0.2em] text-emerald-300/90">
            DISTRIBUTE · SCALE · DELIVER
          </p>
        </div>
      </motion.div>

      {/* Pastel KPI Summary Row */}
      <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-5 gap-4">
        <StatCard
          index={0}
          to="/admin/users"
          title="Total Users"
          value={users.length}
          trend={`${activeUsersCount} active`}
          trendUp
          icon={Users}
          cardBgClass="bg-emerald-50/80"
          accentClass="bg-white text-emerald-700"
        />
        <StatCard
          index={1}
          to="/admin/dealers"
          title="Total Dealers"
          value={dealers.length}
          subtitle="authorized partners"
          icon={Building}
          cardBgClass="bg-sky-50/80"
          accentClass="bg-white text-sky-700"
        />
        <StatCard
          index={2}
          to="/admin/retailers"
          title="Total Retailers"
          value={retailers.length}
          subtitle="linked outlets"
          icon={Store}
          cardBgClass="bg-amber-50/80"
          accentClass="bg-white text-amber-700"
        />
        <StatCard
          index={3}
          to="/admin/products"
          title="Total Products"
          value={products.length}
          subtitle="active SKUs"
          icon={Package}
          cardBgClass="bg-violet-50/80"
          accentClass="bg-white text-violet-700"
        />
        <StatCard
          index={4}
          to="/admin/orders"
          title="Total Orders"
          value={orders.length}
          subtitle={`$${totalRevenue.toLocaleString()} value`}
          icon={ShoppingCart}
          cardBgClass="bg-rose-50/75"
          accentClass="bg-white text-rose-700"
        />
      </div>

      {/* Quick Actions Card */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, delay: 0.15 }}
        className="mt-5 rounded-2xl border border-stone-200/80 bg-white/95 backdrop-blur-xs p-5 shadow-xs"
      >
        <div className="flex items-center justify-between mb-3.5">
          <h2 className="text-xs font-bold uppercase tracking-wider text-stone-500">Quick Actions</h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {quickActions.map((act) => {
            const Icon = act.icon;
            return (
              <motion.div key={act.to} whileHover={{ y: -2, scale: 1.01 }} whileTap={{ scale: 0.985 }}>
                <Link
                  to={act.to}
                  className={`group flex items-center justify-between rounded-xl border px-4 py-3 text-sm font-semibold transition-all ${act.cardClass}`}
                >
                  <span className="flex items-center gap-3">
                    <span
                      className={`flex h-8 w-8 items-center justify-center rounded-lg bg-white shadow-xs transition-transform duration-200 group-hover:scale-110 ${act.iconClass}`}
                    >
                      <Icon className="h-4 w-4" />
                    </span>
                    <span>{act.label}</span>
                  </span>
                  <ArrowUpRight className="h-4 w-4 opacity-50 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                </Link>
              </motion.div>
            );
          })}
        </div>
      </motion.div>

      {/* Business Overview Charts */}
      <div className="mt-5 grid grid-cols-1 lg:grid-cols-3 gap-5">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, delay: 0.2 }}
          className="lg:col-span-2 rounded-2xl border border-stone-200/80 bg-white/95 backdrop-blur-xs p-6 shadow-xs hover:shadow-md transition-shadow"
        >
          <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
            <div>
              <h2 className="text-base font-bold text-slate-900 font-display">
                Business Overview — Wholesale Revenue
              </h2>
              <p className="text-xs text-stone-500">Monthly wholesale revenue vs target (USD)</p>
            </div>
            <Link
              to="/admin/reports"
              className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 hover:text-emerald-800"
            >
              View Reports <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>
          <div className="h-68">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={REVENUE_CHART_DATA} margin={{ top: 8, right: 12, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="adminRevGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#142C24" stopOpacity={0.2} />
                    <stop offset="95%" stopColor="#142C24" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#e7e5e4" vertical={false} />
                <XAxis dataKey="month" tick={{ fontSize: 12, fill: '#78716c' }} axisLine={false} tickLine={false} />
                <YAxis
                  tick={{ fontSize: 12, fill: '#78716c' }}
                  axisLine={false}
                  tickLine={false}
                  tickFormatter={(v) => `$${v / 1000}k`}
                />
                <Tooltip
                  contentStyle={{ borderRadius: '12px', border: '1px solid #e7e5e4', fontSize: '12px' }}
                  formatter={(value: unknown) => [`$${Number(value).toLocaleString()}`, '']}
                />
                <Area
                  type="monotone"
                  dataKey="revenue"
                  name="Revenue"
                  stroke="#142C24"
                  strokeWidth={2.5}
                  fill="url(#adminRevGrad)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* Orders Volume Bar Chart */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, delay: 0.25 }}
          className="rounded-2xl border border-stone-200/80 bg-white/95 backdrop-blur-xs p-6 shadow-xs hover:shadow-md transition-shadow flex flex-col justify-between"
        >
          <div>
            <h2 className="text-base font-bold text-slate-900 font-display">Order Volume</h2>
            <p className="text-xs text-stone-500">Monthly wholesale purchase orders</p>
          </div>
          <div className="h-56 my-4">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={REVENUE_CHART_DATA}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e7e5e4" vertical={false} />
                <XAxis dataKey="month" tick={{ fontSize: 12, fill: '#78716c' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 12, fill: '#78716c' }} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={{ borderRadius: '12px', border: '1px solid #e7e5e4', fontSize: '12px' }} />
                <Bar dataKey="orders" name="Orders" fill="#142C24" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </motion.div>
      </div>

      {/* Bottom Two-Column Tables */}
      <div className="mt-5 grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* Recent Users */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, delay: 0.3 }}
          className="rounded-2xl border border-stone-200/80 bg-white/95 backdrop-blur-xs overflow-hidden shadow-xs"
        >
          <div className="flex items-center justify-between px-6 py-4 border-b border-stone-100">
            <div>
              <h3 className="text-sm font-bold text-slate-900 font-display">System Users</h3>
              <p className="text-xs text-stone-500">Provisioned accounts across roles</p>
            </div>
            <Link to="/admin/users" className="text-xs font-semibold text-emerald-700 hover:text-emerald-800">
              Manage Users →
            </Link>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-[#F7F5F0]/70 text-stone-500 uppercase tracking-wider">
                <tr>
                  <th className="px-6 py-3 font-semibold">Name</th>
                  <th className="px-4 py-3 font-semibold">Role</th>
                  <th className="px-4 py-3 font-semibold">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-100">
                {users.slice(0, 5).map((u) => (
                  <tr key={u.id} className="hover:bg-stone-50/70 transition-colors">
                    <td className="px-6 py-3">
                      <p className="font-semibold text-slate-900">{u.fullName}</p>
                      <p className="text-stone-500">{u.email}</p>
                    </td>
                    <td className="px-4 py-3">
                      <StatusBadge label={ROLE_LABELS[u.role]} variant={u.role === 'ADMIN' ? 'success' : 'purple'} />
                    </td>
                    <td className="px-4 py-3">
                      <StatusBadge label={u.status} dot />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>

        {/* Recent Orders */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, delay: 0.35 }}
          className="rounded-2xl border border-stone-200/80 bg-white/95 backdrop-blur-xs overflow-hidden shadow-xs"
        >
          <div className="flex items-center justify-between px-6 py-4 border-b border-stone-100">
            <div>
              <h3 className="text-sm font-bold text-slate-900 font-display">Recent Wholesale Orders</h3>
              <p className="text-xs text-stone-500">Live order pipeline</p>
            </div>
            <Link to="/admin/orders" className="text-xs font-semibold text-emerald-700 hover:text-emerald-800">
              All Orders →
            </Link>
          </div>
          <div className="overflow-x-auto">
            {orders.length === 0 ? (
              <p className="px-6 py-10 text-center text-xs text-stone-500">
                No wholesale orders recorded yet.
              </p>
            ) : (
              <table className="w-full text-left text-xs">
                <thead className="bg-[#F7F5F0]/70 text-stone-500 uppercase tracking-wider">
                  <tr>
                    <th className="px-6 py-3 font-semibold">Order</th>
                    <th className="px-4 py-3 font-semibold">Customer</th>
                    <th className="px-4 py-3 font-semibold">Amount</th>
                    <th className="px-4 py-3 font-semibold">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-100">
                  {orders.slice(0, 5).map((o) => (
                    <tr key={o.id} className="hover:bg-stone-50/70 transition-colors">
                      <td className="px-6 py-3 font-semibold text-slate-900">{o.orderNumber}</td>
                      <td className="px-4 py-3 text-stone-700">{o.customerName}</td>
                      <td className="px-4 py-3 font-semibold text-slate-900">
                        ${o.totalAmount.toLocaleString()}
                      </td>
                      <td className="px-4 py-3">
                        <StatusBadge label={o.status} dot />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </motion.div>
      </div>
    </DashboardLayout>
  );
};
