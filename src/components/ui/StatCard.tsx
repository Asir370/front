import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import type { LucideIcon } from 'lucide-react';
import { TrendingUp, TrendingDown } from 'lucide-react';

interface StatCardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  trend?: string;
  trendUp?: boolean;
  icon: LucideIcon;
  accentClass?: string;
  cardBgClass?: string;
  index?: number;
  to?: string;
}

export const StatCard: React.FC<StatCardProps> = ({
  title,
  value,
  subtitle,
  trend,
  trendUp = true,
  icon: Icon,
  accentClass = 'bg-white text-emerald-700',
  cardBgClass = 'bg-white',
  index = 0,
  to,
}) => {
  const navigate = useNavigate();

  return (
    <motion.div
      initial={{ opacity: 0, y: 14, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      whileHover={{ y: -4, scale: 1.015 }}
      whileTap={to ? { scale: 0.985 } : undefined}
      transition={{ duration: 0.25, delay: index * 0.05 }}
      onClick={to ? () => navigate(to) : undefined}
      role={to ? 'button' : undefined}
      tabIndex={to ? 0 : undefined}
      onKeyDown={
        to
          ? (e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                navigate(to);
              }
            }
          : undefined
      }
      className={`group rounded-2xl border border-stone-200/80 ${cardBgClass} p-5 shadow-xs hover:shadow-md hover:border-stone-300/90 transition-shadow ${
        to ? 'cursor-pointer' : ''
      }`}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-stone-500">{title}</p>
          <p className="mt-2 text-2xl font-bold tracking-tight text-slate-900 font-display">{value}</p>
          {(trend || subtitle) && (
            <div className="mt-2 flex items-center gap-1.5 text-xs">
              {trend && (
                <span
                  className={`inline-flex items-center gap-1 font-semibold ${
                    trendUp ? 'text-emerald-700' : 'text-rose-600'
                  }`}
                >
                  {trendUp ? <TrendingUp className="h-3.5 w-3.5" /> : <TrendingDown className="h-3.5 w-3.5" />}
                  {trend}
                </span>
              )}
              {subtitle && <span className="text-stone-500 truncate">{subtitle}</span>}
            </div>
          )}
        </div>
        <div
          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl shadow-xs border border-stone-200/60 transition-transform duration-200 group-hover:scale-110 group-hover:rotate-3 ${accentClass}`}
        >
          <Icon className="h-4.5 w-4.5" />
        </div>
      </div>
    </motion.div>
  );
};
