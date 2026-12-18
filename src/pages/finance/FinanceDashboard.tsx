import React from 'react';
import {
  LayoutDashboard,
  FileText,
  CreditCard,
  AlertCircle,
  PieChart,
  DollarSign,
  CheckCircle2,
  Download,
} from 'lucide-react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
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
import { FINANCE_CHART_DATA } from '../../data/mockData';

export const FINANCE_NAV_ITEMS: NavItem[] = [
  { label: 'Finance Overview', to: '/finance/dashboard', icon: LayoutDashboard },
  { label: 'All Invoices', to: '/finance/invoices', icon: FileText },
  { label: 'Payments Received', to: '/finance/payments', icon: CreditCard },
  { label: 'Overdue & Partial', to: '/finance/overdue', icon: AlertCircle },
  { label: 'Financial Reports', to: '/finance/reports', icon: PieChart },
];

export const FinanceDashboard: React.FC<{ section?: string }> = ({ section = 'overview' }) => {
  const { invoices, payments, markInvoicePaid } = useData();
  const { showToast } = useToast();

  const totalBilled = invoices.reduce((sum, i) => sum + i.totalAmount, 0);
  const totalReceived = invoices.reduce((sum, i) => sum + i.paidAmount, 0);
  const outstandingAmount = totalBilled - totalReceived;
  const overdueInvoices = invoices.filter((i) => i.status === 'Overdue');
  const partialInvoices = invoices.filter((i) => i.status === 'Partial');

  const visibleInvoices =
    section === 'overdue'
      ? invoices.filter((i) => i.status === 'Overdue' || i.status === 'Partial')
      : invoices;

  return (
    <DashboardLayout
      navItems={FINANCE_NAV_ITEMS}
      pageTitle="Finance & Billing Dashboard"
      pageSubtitle="Accounts receivable, collections, overdue tracking, and financial statements"
    >
      <HeroBanner
        subtitle="Oversee wholesale invoices, collections, credit aging, and financial statements."
        quote="Clarity in numbers fuels confident business growth."
        tagline="BILL · COLLECT · RECONCILE"
      />

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-5 gap-4">
        <StatCard
          index={0}
          to="/finance/invoices"
          title="Total Invoices"
          value={invoices.length}
          subtitle={`$${totalBilled.toLocaleString()} billed`}
          icon={FileText}
          accentClass="bg-violet-50 text-violet-600"
        />
        <StatCard
          index={1}
          to="/finance/payments"
          title="Payments Received"
          value={`$${totalReceived.toLocaleString()}`}
          trend={`${payments.length} receipts`}
          trendUp
          icon={DollarSign}
          accentClass="bg-emerald-50 text-emerald-600"
        />
        <StatCard
          index={2}
          to="/finance/overdue"
          title="Outstanding Amount"
          value={`$${outstandingAmount.toLocaleString()}`}
          icon={CreditCard}
          accentClass="bg-indigo-50 text-indigo-600"
        />
        <StatCard
          index={3}
          to="/finance/overdue"
          title="Overdue Payments"
          value={overdueInvoices.length}
          trend="Follow-up needed"
          trendUp={false}
          icon={AlertCircle}
          accentClass="bg-rose-50 text-rose-600"
        />
        <StatCard
          index={4}
          to="/finance/overdue"
          title="Partial Collections"
          value={partialInvoices.length}
          subtitle="installments active"
          icon={PieChart}
          accentClass="bg-amber-50 text-amber-600"
        />
      </div>

      {/* Financial Chart */}
      {(section === 'overview' || section === 'reports') && (
        <div className="mt-6 rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
            <div>
              <h2 className="text-base font-bold text-slate-900 font-display">
                Collections vs Outstanding Receivables
              </h2>
              <p className="text-xs text-slate-500">6-month cashflow & credit aging overview (USD)</p>
            </div>
            <button
              onClick={() => showToast('Statement exported', 'Finance_AR_Summary.pdf simulated.', 'success')}
              className="inline-flex items-center gap-2 rounded-xl bg-violet-600 px-3.5 py-2 text-xs font-semibold text-white hover:bg-violet-700"
            >
              <Download className="h-3.5 w-3.5" />
              Export Statement
            </button>
          </div>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={FINANCE_CHART_DATA}>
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
                <Area
                  type="monotone"
                  dataKey="collected"
                  name="Collected"
                  stroke="#7c3aed"
                  fill="#ede9fe"
                  strokeWidth={2.5}
                />
                <Area
                  type="monotone"
                  dataKey="outstanding"
                  name="Outstanding"
                  stroke="#e11d48"
                  fill="#ffe4e6"
                  strokeWidth={2}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}

      {/* Invoices & Payments */}
      <div className="mt-6 grid grid-cols-1 lg:grid-cols-3 gap-6">
        {section !== 'payments' && (
          <div className="lg:col-span-2 rounded-2xl border border-slate-200/80 bg-white shadow-sm overflow-hidden">
            <div className="px-6 py-4 border-b border-slate-100">
              <h3 className="text-sm font-bold text-slate-900 font-display">
                {section === 'overdue' ? 'Overdue & Partial Invoices' : 'Invoices Ledger'}
              </h3>
              <p className="text-xs text-slate-500">Record full settlement or monitor due dates</p>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-50 text-slate-500 uppercase">
                  <tr>
                    <th className="px-6 py-3 font-semibold">Invoice</th>
                    <th className="px-4 py-3 font-semibold">Customer</th>
                    <th className="px-4 py-3 font-semibold">Total</th>
                    <th className="px-4 py-3 font-semibold">Balance</th>
                    <th className="px-4 py-3 font-semibold">Status</th>
                    <th className="px-6 py-3 font-semibold text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {visibleInvoices.map((inv) => {
                    const balance = inv.totalAmount - inv.paidAmount;
                    return (
                      <tr key={inv.id} className="hover:bg-slate-50/70">
                        <td className="px-6 py-3.5">
                          <p className="font-bold text-slate-900">{inv.invoiceNumber}</p>
                          <p className="text-[11px] text-slate-500">Due {inv.dueDate}</p>
                        </td>
                        <td className="px-4 py-3.5 text-slate-700">{inv.customerName}</td>
                        <td className="px-4 py-3.5 font-semibold text-slate-900">
                          ${inv.totalAmount.toLocaleString()}
                        </td>
                        <td className="px-4 py-3.5 font-semibold text-rose-600">
                          ${balance.toLocaleString()}
                        </td>
                        <td className="px-4 py-3.5">
                          <StatusBadge label={inv.status} dot />
                        </td>
                        <td className="px-6 py-3.5 text-right">
                          {balance > 0 ? (
                            <button
                              onClick={() => {
                                markInvoicePaid(inv.id);
                                showToast(
                                  'Payment recorded',
                                  `${inv.invoiceNumber} marked as fully paid.`,
                                  'success'
                                );
                              }}
                              className="inline-flex items-center gap-1 rounded-lg bg-violet-600 px-2.5 py-1.5 text-[11px] font-semibold text-white hover:bg-violet-700"
                            >
                              <CheckCircle2 className="h-3.5 w-3.5" />
                              Settle
                            </button>
                          ) : (
                            <span className="text-[11px] font-semibold text-emerald-600">Settled</span>
                          )}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}

        <div className={`${section === 'payments' ? 'lg:col-span-3' : ''} rounded-2xl border border-slate-200/80 bg-white shadow-sm overflow-hidden`}>
          <div className="px-6 py-4 border-b border-slate-100">
            <h3 className="text-sm font-bold text-slate-900 font-display">Recent Payments Received</h3>
            <p className="text-xs text-slate-500">Cleared corporate transfers & receipts</p>
          </div>
          <div className="divide-y divide-slate-100">
            {payments.map((p) => (
              <div key={p.id} className="p-4 flex items-center justify-between gap-3">
                <div>
                  <p className="text-xs font-bold text-slate-900">{p.receiptNo}</p>
                  <p className="text-xs text-slate-600">{p.customerName}</p>
                  <p className="text-[11px] text-slate-400">
                    {p.method} • {p.date}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-bold text-emerald-600">+${p.amount.toLocaleString()}</p>
                  <StatusBadge label={p.status} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};
