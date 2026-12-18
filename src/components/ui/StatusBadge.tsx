import React from 'react';

type BadgeVariant =
  | 'success'
  | 'warning'
  | 'danger'
  | 'info'
  | 'neutral'
  | 'purple';

const VARIANT_MAP: Record<BadgeVariant, string> = {
  success: 'bg-emerald-50 text-emerald-700 ring-emerald-600/20',
  warning: 'bg-amber-50 text-amber-700 ring-amber-600/20',
  danger: 'bg-rose-50 text-rose-700 ring-rose-600/20',
  info: 'bg-blue-50 text-blue-700 ring-blue-600/20',
  purple: 'bg-violet-50 text-violet-700 ring-violet-600/20',
  neutral: 'bg-slate-100 text-slate-700 ring-slate-500/20',
};

const STATUS_TO_VARIANT: Record<string, BadgeVariant> = {
  Active: 'success',
  Paid: 'success',
  Delivered: 'success',
  Cleared: 'success',
  Completed: 'success',
  'In Stock': 'success',
  'Goods Received': 'success',
  ADMIN: 'info',
  SALES: 'success',
  INVENTORY: 'warning',
  FINANCE: 'purple',
  DEALER: 'info',
  Platinum: 'purple',
  Gold: 'warning',
  Silver: 'neutral',
  Pending: 'warning',
  Processing: 'info',
  Dispatched: 'purple',
  Partial: 'warning',
  'Low Stock': 'warning',
  Scheduled: 'info',
  Draft: 'neutral',
  Review: 'warning',
  Inactive: 'neutral',
  'On Hold': 'danger',
  Overdue: 'danger',
  Unpaid: 'danger',
  Cancelled: 'danger',
  'Out of Stock': 'danger',
  Dispatch: 'info',
  Adjustment: 'warning',
  High: 'danger',
  Medium: 'warning',
  Low: 'neutral',
};

interface StatusBadgeProps {
  label: string;
  variant?: BadgeVariant;
  dot?: boolean;
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({ label, variant, dot = false }) => {
  const resolved = variant || STATUS_TO_VARIANT[label] || 'neutral';
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-semibold ring-1 ring-inset ${VARIANT_MAP[resolved]}`}
    >
      {dot && <span className="h-1.5 w-1.5 rounded-full bg-current" />}
      {label}
    </span>
  );
};
