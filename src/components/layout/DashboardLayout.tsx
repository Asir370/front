import React, { useState, useRef, useEffect } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import type { LucideIcon } from 'lucide-react';
import {
  Menu,
  X,
  LogOut,
  Bell,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Search,
  Building2,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { ROLE_LABELS, type UserRole } from '../../types';
import { useToast } from '../../context/ToastContext';

export interface NavItem {
  label: string;
  to: string;
  icon: LucideIcon;
  badge?: string | number;
}

interface RoleTheme {
  portalName: string;
  sidebarBg: string;
  sidebarBorder: string;
  activeNav: string;
  brandAccent: string;
  badgeClass: string;
  avatarBg: string;
}

const ROLE_THEMES: Record<UserRole, RoleTheme> = {
  ADMIN: {
    portalName: 'Admin Workspace',
    sidebarBg: 'bg-[#142C24]',
    sidebarBorder: 'border-white/10',
    activeNav: 'bg-[#F7F5F0] text-[#142C24] font-semibold shadow-xs',
    brandAccent: 'bg-emerald-500/20 text-emerald-300 border border-emerald-400/30',
    badgeClass: 'bg-emerald-50 text-emerald-800 border-emerald-200',
    avatarBg: 'bg-[#142C24]',
  },
  SALES: {
    portalName: 'Sales & Territory',
    sidebarBg: 'bg-[#102A2E]',
    sidebarBorder: 'border-white/10',
    activeNav: 'bg-[#F7F5F0] text-[#102A2E] font-semibold shadow-xs',
    brandAccent: 'bg-teal-500/20 text-teal-300 border border-teal-400/30',
    badgeClass: 'bg-teal-50 text-teal-800 border-teal-200',
    avatarBg: 'bg-[#102A2E]',
  },
  INVENTORY: {
    portalName: 'Inventory & Dispatch',
    sidebarBg: 'bg-[#26201A]',
    sidebarBorder: 'border-white/10',
    activeNav: 'bg-[#F7F5F0] text-[#26201A] font-semibold shadow-xs',
    brandAccent: 'bg-amber-500/20 text-amber-300 border border-amber-400/30',
    badgeClass: 'bg-amber-50 text-amber-800 border-amber-200',
    avatarBg: 'bg-[#26201A]',
  },
  FINANCE: {
    portalName: 'Finance & Billing',
    sidebarBg: 'bg-[#1E1B36]',
    sidebarBorder: 'border-white/10',
    activeNav: 'bg-[#F7F5F0] text-[#1E1B36] font-semibold shadow-xs',
    brandAccent: 'bg-violet-500/20 text-violet-300 border border-violet-400/30',
    badgeClass: 'bg-violet-50 text-violet-800 border-violet-200',
    avatarBg: 'bg-[#1E1B36]',
  },
  DEALER: {
    portalName: 'Partner Portal',
    sidebarBg: 'bg-[#132638]',
    sidebarBorder: 'border-white/10',
    activeNav: 'bg-[#F7F5F0] text-[#132638] font-semibold shadow-xs',
    brandAccent: 'bg-sky-500/20 text-sky-300 border border-sky-400/30',
    badgeClass: 'bg-sky-50 text-sky-800 border-sky-200',
    avatarBg: 'bg-[#132638]',
  },
};

interface DashboardLayoutProps {
  navItems: NavItem[];
  pageTitle: string;
  pageSubtitle?: string;
  children: React.ReactNode;
}

export const DashboardLayout: React.FC<DashboardLayoutProps> = ({
  navItems,
  pageTitle,
  pageSubtitle,
  children,
}) => {
  const { currentUser, logout } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const [mobileOpen, setMobileOpen] = useState(false);
  const [collapsed, setCollapsed] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);

  const profileRef = useRef<HTMLDivElement>(null);
  const notifRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (profileRef.current && !profileRef.current.contains(e.target as Node)) {
        setProfileOpen(false);
      }
      if (notifRef.current && !notifRef.current.contains(e.target as Node)) {
        setNotifOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  if (!currentUser) return null;

  const theme = ROLE_THEMES[currentUser.role];
  const initials = currentUser.fullName
    .split(' ')
    .map((p) => p[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  const todayFormatted = new Date().toLocaleDateString('en-GB', {
    weekday: 'short',
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });

  const handleLogout = () => {
    logout();
    showToast('Signed out', 'You have been logged out of E26 Trade.', 'info');
    navigate('/login');
  };

  const SidebarContent = ({ isCollapsed = false }: { isCollapsed?: boolean }) => (
    <div className={`flex h-full flex-col ${theme.sidebarBg} text-stone-300 select-none`}>
      {/* Brand Header */}
      <div className={`flex items-center ${isCollapsed ? 'justify-center px-2' : 'justify-between px-4'} py-4.5 border-b ${theme.sidebarBorder}`}>
        <div className={`flex items-center ${isCollapsed ? 'justify-center' : 'gap-3'} min-w-0`}>
          <div
            className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${theme.brandAccent}`}
          >
            <Building2 className="h-4.5 w-4.5" />
          </div>
          {!isCollapsed && (
            <div className="min-w-0">
              <span className="block text-sm font-bold tracking-tight text-white font-display truncate">
                E26 Trade
              </span>
              <p className="text-[10px] font-medium text-stone-400 tracking-wider uppercase truncate">
                {theme.portalName}
              </p>
            </div>
          )}
        </div>

        <button
          onClick={() => setMobileOpen(false)}
          className="lg:hidden rounded-lg p-1.5 text-stone-400 hover:bg-white/10 hover:text-white"
          aria-label="Close sidebar"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      {!isCollapsed && (
        <div className="px-4 pt-3.5 pb-1">
          <span className="text-[10px] font-semibold uppercase tracking-widest text-stone-400/80">
            Workspace
          </span>
        </div>
      )}

      {/* Navigation Links */}
      <nav className="flex-1 overflow-y-auto px-3 py-2 space-y-0.5">
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.to}
              to={item.to}
              title={isCollapsed ? item.label : undefined}
              onClick={() => setMobileOpen(false)}
              className={({ isActive }) =>
                `group flex items-center ${
                  isCollapsed ? 'justify-center px-2' : 'justify-between px-3.5'
                } rounded-xl py-2.5 text-[13px] font-medium transition-all ${
                  isActive
                    ? theme.activeNav
                    : 'text-stone-300/90 hover:bg-white/8 hover:text-white'
                }`
              }
            >
              <span className="flex items-center gap-3 truncate">
                <Icon className="h-4 w-4 shrink-0" />
                {!isCollapsed && <span className="truncate">{item.label}</span>}
              </span>
              {!isCollapsed && item.badge !== undefined && (
                <span className="ml-2 rounded-full bg-white/15 px-2 py-0.5 text-[11px] font-semibold">
                  {item.badge}
                </span>
              )}
            </NavLink>
          );
        })}
      </nav>

      {/* Sidebar Footer Account Card */}
      <div className={`p-3 border-t ${theme.sidebarBorder}`}>
        <div className={`rounded-xl bg-white/6 p-2.5 flex items-center ${isCollapsed ? 'justify-center' : 'gap-3'}`}>
          <div
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#F7F5F0] text-xs font-bold text-slate-900"
          >
            {initials}
          </div>
          {!isCollapsed && (
            <>
              <div className="min-w-0 flex-1">
                <p className="truncate text-xs font-semibold text-white">{currentUser.fullName}</p>
                <p className="truncate text-[10px] text-stone-400">{ROLE_LABELS[currentUser.role]}</p>
              </div>
              <button
                onClick={handleLogout}
                title="Sign out"
                className="rounded-lg p-1.5 text-stone-400 hover:bg-white/10 hover:text-rose-300 transition-colors"
              >
                <LogOut className="h-4 w-4" />
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );

  return (
    <div className="relative min-h-screen bg-gradient-to-br from-[#F6F4EE] via-[#FAF8F4] to-emerald-50/45 flex">
      {/* Subtle Ambient Background Texture & Orbs */}
      <div
        aria-hidden
        className="pointer-events-none fixed inset-0 opacity-[0.3]"
        style={{
          backgroundImage: 'radial-gradient(#cbd5e1 1px, transparent 1px)',
          backgroundSize: '26px 26px',
        }}
      />
      <motion.div
        aria-hidden
        animate={{ x: [0, 30, -20, 0], y: [0, -25, 20, 0], scale: [1, 1.08, 0.96, 1] }}
        transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none fixed top-16 right-12 h-96 w-96 rounded-full bg-emerald-200/30 blur-3xl"
      />
      <motion.div
        aria-hidden
        animate={{ x: [0, -30, 20, 0], y: [0, 25, -20, 0], scale: [1, 1.1, 0.95, 1] }}
        transition={{ duration: 22, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none fixed bottom-10 left-64 h-96 w-96 rounded-full bg-sky-200/30 blur-3xl"
      />
      {/* Desktop Sidebar (Fixed full height, no white space on scroll) */}
      <aside
        className={`hidden lg:block fixed inset-y-0 left-0 z-40 transition-all duration-200 ${
          collapsed ? 'w-[74px]' : 'w-64'
        }`}
      >
        <button
          onClick={() => setCollapsed((c) => !c)}
          className={`absolute -right-3.5 top-[52px] z-50 flex h-7 w-7 items-center justify-center rounded-full border-2 border-[#F7F5F0] ${theme.sidebarBg} text-white shadow-md hover:scale-105 transition-transform`}
          aria-label="Toggle sidebar"
        >
          {collapsed ? <ChevronRight className="h-3.5 w-3.5" /> : <ChevronLeft className="h-3.5 w-3.5" />}
        </button>
        <SidebarContent isCollapsed={collapsed} />
      </aside>

      {/* Mobile Sidebar Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <div className="fixed inset-0 z-50 lg:hidden flex">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs"
            />
            <motion.aside
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 28, stiffness: 320 }}
              className="relative z-10 w-72 max-w-[85vw] h-full shadow-2xl"
            >
              <SidebarContent />
            </motion.aside>
          </div>
        )}
      </AnimatePresence>

      {/* Main Content Area */}
      <div
        className={`flex-1 flex flex-col min-w-0 transition-all duration-200 ${
          collapsed ? 'lg:pl-[74px]' : 'lg:pl-64'
        }`}
      >
        {/* Top Navbar */}
        <header className="sticky top-0 z-30 border-b border-stone-200/80 bg-white/95 backdrop-blur-md">
          <div className="flex h-15 items-center justify-between px-4 sm:px-6 lg:px-8 gap-4">
            <div className="flex items-center gap-3 min-w-0">
              <button
                onClick={() => setMobileOpen(true)}
                className="lg:hidden rounded-xl border border-stone-200 p-2 text-slate-600 hover:bg-stone-100"
                aria-label="Open menu"
              >
                <Menu className="h-5 w-5" />
              </button>

              {/* Search Bar Pill */}
              <div className="hidden md:flex items-center gap-2 rounded-xl border border-stone-200/90 bg-[#F7F5F0]/70 px-3 py-1.5 w-72 text-xs text-stone-400">
                <Search className="h-3.5 w-3.5 shrink-0" />
                <span className="flex-1 truncate">Search {pageTitle.toLowerCase()}...</span>
                <kbd className="rounded bg-white px-1.5 py-0.5 text-[10px] font-semibold text-stone-500 border border-stone-200">
                  ⌘K
                </kbd>
              </div>

              <div className="md:hidden min-w-0">
                <h1 className="text-base font-bold text-slate-900 truncate font-display">
                  {pageTitle}
                </h1>
              </div>
            </div>

            <div className="flex items-center gap-2.5 sm:gap-3.5">
              {/* Date Stamp */}
              <span className="hidden xl:inline-block text-xs font-medium text-stone-500">
                {todayFormatted}
              </span>

              {/* Notifications */}
              <div className="relative" ref={notifRef}>
                <button
                  onClick={() => setNotifOpen((v) => !v)}
                  className="relative rounded-xl border border-stone-200 bg-white p-2 text-slate-600 hover:bg-stone-50 transition-colors"
                  aria-label="Notifications"
                >
                  <Bell className="h-4 w-4" />
                </button>

                <AnimatePresence>
                  {notifOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 8, scale: 0.97 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 8, scale: 0.97 }}
                      className="absolute right-0 mt-2 w-72 rounded-2xl border border-stone-200 bg-white p-4 shadow-xl z-40"
                    >
                      <div className="flex items-center justify-between pb-2.5 border-b border-stone-100">
                        <span className="text-sm font-bold text-slate-900">Activity Alerts</span>
                      </div>
                      <p className="mt-3 text-xs text-stone-500 text-center py-4">
                        No new notifications.
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Profile Menu */}
              <div className="relative" ref={profileRef}>
                <button
                  onClick={() => setProfileOpen((v) => !v)}
                  className="flex items-center gap-2.5 rounded-xl border border-stone-200 bg-white py-1 pl-1.5 pr-3 hover:bg-stone-50 transition-colors"
                >
                  <div
                    className={`flex h-7 w-7 items-center justify-center rounded-lg ${theme.avatarBg} text-xs font-bold text-white`}
                  >
                    {initials}
                  </div>
                  <div className="hidden sm:block text-left">
                    <p className="text-xs font-semibold text-slate-900 leading-tight max-w-[120px] truncate">
                      {currentUser.fullName}
                    </p>
                    <p className="text-[10px] text-stone-500 leading-tight">
                      {ROLE_LABELS[currentUser.role]}
                    </p>
                  </div>
                  <ChevronDown className="h-3.5 w-3.5 text-stone-400" />
                </button>

                <AnimatePresence>
                  {profileOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 8, scale: 0.97 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 8, scale: 0.97 }}
                      className="absolute right-0 mt-2 w-64 rounded-2xl border border-stone-200 bg-white p-2 shadow-xl z-40"
                    >
                      <div className="px-3 py-2.5 border-b border-stone-100">
                        <p className="text-sm font-bold text-slate-900 truncate">{currentUser.fullName}</p>
                        <p className="text-xs text-stone-500 truncate">{currentUser.email}</p>
                        <span
                          className={`mt-1.5 inline-block rounded-md border px-2 py-0.5 text-[11px] font-semibold ${theme.badgeClass}`}
                        >
                          {ROLE_LABELS[currentUser.role]}
                        </span>
                      </div>
                      <div className="py-1.5">
                        <button
                          onClick={handleLogout}
                          className="w-full flex items-center gap-2.5 rounded-xl px-3 py-2 text-xs font-semibold text-rose-600 hover:bg-rose-50 transition-colors"
                        >
                          <LogOut className="h-4 w-4" />
                          <span>Sign Out</span>
                        </button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </div>
        </header>

        {/* Page Body */}
        <motion.main
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.28, ease: 'easeOut' }}
          className="relative z-10 flex-1 p-4 sm:p-6 lg:p-7 max-w-[1440px] w-full mx-auto"
        >
          {pageSubtitle && (
            <div className="mb-5 hidden md:block">
              <h1 className="text-xl font-bold text-slate-900 font-display">{pageTitle}</h1>
              <p className="text-xs text-stone-500 mt-0.5">{pageSubtitle}</p>
            </div>
          )}
          {children}
        </motion.main>
      </div>
    </div>
  );
};
