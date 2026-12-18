import React from 'react';
import { motion } from 'framer-motion';
import { useAuth } from '../../context/AuthContext';
import type { UserRole } from '../../types';

interface HeroBannerProps {
  subtitle: string;
  quote: string;
  tagline: string;
}

const HERO_THEMES: Record<
  UserRole,
  {
    gradient: string;
    ringBorder: string;
    glowBg: string;
    labelText: string;
    dotBg: string;
  }
> = {
  ADMIN: {
    gradient: 'from-[#142C24] via-[#19382E] to-[#142C24]',
    ringBorder: 'border-emerald-400/20',
    glowBg: 'bg-emerald-400/25',
    labelText: 'text-emerald-200/85',
    dotBg: 'bg-emerald-400',
  },
  SALES: {
    gradient: 'from-[#102A2E] via-[#15383E] to-[#102A2E]',
    ringBorder: 'border-teal-400/20',
    glowBg: 'bg-teal-400/25',
    labelText: 'text-teal-200/85',
    dotBg: 'bg-teal-400',
  },
  INVENTORY: {
    gradient: 'from-[#26201A] via-[#352C23] to-[#26201A]',
    ringBorder: 'border-amber-400/20',
    glowBg: 'bg-amber-400/25',
    labelText: 'text-amber-200/85',
    dotBg: 'bg-amber-400',
  },
  FINANCE: {
    gradient: 'from-[#1E1B36] via-[#282449] to-[#1E1B36]',
    ringBorder: 'border-violet-400/20',
    glowBg: 'bg-violet-400/25',
    labelText: 'text-violet-200/85',
    dotBg: 'bg-violet-400',
  },
  DEALER: {
    gradient: 'from-[#132638] via-[#19344D] to-[#132638]',
    ringBorder: 'border-sky-400/20',
    glowBg: 'bg-sky-400/25',
    labelText: 'text-sky-200/85',
    dotBg: 'bg-sky-400',
  },
};

function getGreeting(): string {
  const hour = new Date().getHours();
  if (hour < 12) return 'Good Morning,';
  if (hour < 17) return 'Good Afternoon,';
  return 'Good Evening,';
}

export const HeroBanner: React.FC<HeroBannerProps> = ({ subtitle, quote, tagline }) => {
  const { currentUser } = useAuth();
  const role: UserRole = currentUser?.role || 'ADMIN';
  const theme = HERO_THEMES[role];

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      className={`relative mb-5 rounded-2xl border border-black/10 bg-gradient-to-r ${theme.gradient} text-white overflow-hidden grid grid-cols-1 lg:grid-cols-5 shadow-md`}
    >
      {/* Unified Ambient Effects */}
      <motion.div
        aria-hidden
        animate={{ rotate: 360 }}
        transition={{ duration: 40, repeat: Infinity, ease: 'linear' }}
        className={`pointer-events-none absolute -right-14 -top-14 h-48 w-48 rounded-full border border-dashed ${theme.ringBorder}`}
      />
      <motion.div
        aria-hidden
        animate={{ scale: [1, 1.2, 1], opacity: [0.18, 0.36, 0.18] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        className={`pointer-events-none absolute -right-10 -top-10 h-52 w-52 rounded-full ${theme.glowBg} blur-3xl`}
      />
      <motion.div
        aria-hidden
        animate={{ x: ['-120%', '220%'] }}
        transition={{ duration: 4.5, repeat: Infinity, repeatDelay: 5, ease: 'easeInOut' }}
        className="pointer-events-none absolute inset-y-0 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-white/8 to-transparent"
      />

      <div className="relative z-10 lg:col-span-3 p-6 sm:p-7 flex flex-col justify-center">
        <div className="flex items-center gap-2.5">
          <span className={`text-[11px] font-semibold uppercase tracking-widest ${theme.labelText}`}>
            {getGreeting()}
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 border border-white/15 px-2.5 py-0.5 text-[10px] font-semibold text-white/90">
            <span className="relative flex h-1.5 w-1.5">
              <span className={`animate-ping absolute inline-flex h-full w-full rounded-full ${theme.dotBg} opacity-75`} />
              <span className={`relative inline-flex rounded-full h-1.5 w-1.5 ${theme.dotBg}`} />
            </span>
            Active Session
          </span>
        </div>
        <h1 className="mt-1.5 text-2xl sm:text-3xl font-bold text-white font-serif-display">
          {currentUser?.fullName || 'Welcome'}
        </h1>
        <p className="mt-2 text-sm text-stone-300/90">{subtitle}</p>
      </div>

      <div className="relative z-10 lg:col-span-2 p-6 sm:p-7 flex flex-col justify-between border-t lg:border-t-0 lg:border-l border-white/10 bg-black/10">
        <p className="text-base sm:text-lg italic leading-snug text-stone-100 font-serif-display">
          “{quote}”
        </p>
        <p className={`mt-4 text-[10px] font-semibold uppercase tracking-[0.2em] ${theme.labelText}`}>
          {tagline}
        </p>
      </div>
    </motion.div>
  );
};
