import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Building2, Eye, EyeOff, ArrowRight, AlertCircle } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { ROLE_LABELS, ROLE_ROUTES } from '../types';
import { Modal } from '../components/ui/Modal';

export const LoginPage: React.FC = () => {
  const { login, rememberedEmail } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const [email, setEmail] = useState(rememberedEmail || '');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [error, setError] = useState('');
  const [errorKey, setErrorKey] = useState(0);

  const [forgotOpen, setForgotOpen] = useState(false);
  const [resetEmail, setResetEmail] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!email.trim() || !password) {
      setError('Please enter both your email address and password.');
      setErrorKey((k) => k + 1);
      return;
    }

    const res = login(email, password, rememberMe);
    if (!res.success || !res.user) {
      setError(res.error || 'Authentication failed.');
      setErrorKey((k) => k + 1);
      return;
    }

    showToast(
      `Welcome back, ${res.user.fullName}`,
      `Signed in as ${ROLE_LABELS[res.user.role]}`,
      'success'
    );
    navigate(ROLE_ROUTES[res.user.role]);
  };

  const handleForgotSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!resetEmail.trim()) return;
    showToast(
      'Reset instructions sent',
      `If ${resetEmail} exists in E26 Trade, a reset link has been dispatched.`,
      'info'
    );
    setForgotOpen(false);
    setResetEmail('');
  };

  const floatingParticles = [
    { left: '8%', top: '18%', size: 14, delay: 0, duration: 8, shape: 'rounded-sm' },
    { left: '86%', top: '16%', size: 18, delay: 0.8, duration: 10, shape: 'rounded-md' },
    { left: '14%', top: '76%', size: 16, delay: 1.5, duration: 9, shape: 'rounded-full' },
    { left: '80%', top: '72%', size: 12, delay: 0.4, duration: 7.5, shape: 'rounded-sm' },
    { left: '46%', top: '10%', size: 10, delay: 1.2, duration: 11, shape: 'rounded-full' },
    { left: '62%', top: '86%', size: 16, delay: 2.1, duration: 8.5, shape: 'rounded-md' },
    { left: '26%', top: '34%', size: 10, delay: 0.9, duration: 9.5, shape: 'rounded-full' },
    { left: '72%', top: '38%', size: 14, delay: 1.9, duration: 10.5, shape: 'rounded-sm' },
    { left: '34%', top: '82%', size: 12, delay: 2.6, duration: 8, shape: 'rounded-full' },
    { left: '92%', top: '48%', size: 14, delay: 0.3, duration: 9, shape: 'rounded-md' },
    { left: '5%', top: '52%', size: 12, delay: 1.4, duration: 10, shape: 'rounded-sm' },
    { left: '54%', top: '26%', size: 8, delay: 2.3, duration: 7, shape: 'rounded-full' },
  ];

  const lightStreaks = [
    { left: '15%', delay: 0, duration: 6 },
    { left: '38%', delay: 2.2, duration: 7.5 },
    { left: '68%', delay: 1.1, duration: 6.5 },
    { left: '88%', delay: 3.4, duration: 8 },
  ];

  return (
    <div className="relative min-h-screen bg-[#F7F5F0] flex flex-col items-center justify-center p-5 sm:p-8 overflow-hidden">
      {/* Animated Drifting Dot Grid */}
      <motion.div
        aria-hidden
        animate={{ backgroundPosition: ['0px 0px', '24px 24px'] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'linear' }}
        className="pointer-events-none absolute inset-0 opacity-[0.45]"
        style={{
          backgroundImage: 'radial-gradient(#94a3b8 1.15px, transparent 1.15px)',
          backgroundSize: '24px 24px',
        }}
      />

      {/* Concentric Rotating Orbital Rings */}
      <motion.div
        aria-hidden
        animate={{ rotate: 360 }}
        transition={{ duration: 55, repeat: Infinity, ease: 'linear' }}
        className="pointer-events-none absolute h-[540px] w-[540px] rounded-full border border-dashed border-emerald-800/15"
      />
      <motion.div
        aria-hidden
        animate={{ rotate: -360 }}
        transition={{ duration: 75, repeat: Infinity, ease: 'linear' }}
        className="pointer-events-none absolute h-[760px] w-[760px] rounded-full border border-emerald-900/10"
      />
      <motion.div
        aria-hidden
        animate={{ rotate: 360, scale: [0.98, 1.03, 0.98] }}
        transition={{ duration: 90, repeat: Infinity, ease: 'linear' }}
        className="pointer-events-none absolute h-[980px] w-[980px] rounded-full border border-dashed border-sky-800/10"
      />

      {/* Sweeping Aurora Beams */}
      <motion.div
        aria-hidden
        animate={{ x: ['-45%', '45%', '-45%'], opacity: [0.3, 0.6, 0.3] }}
        transition={{ duration: 15, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute -top-1/2 left-0 right-0 h-[150%] rotate-12 bg-gradient-to-r from-transparent via-emerald-200/35 to-transparent blur-3xl"
      />
      <motion.div
        aria-hidden
        animate={{ x: ['45%', '-45%', '45%'], opacity: [0.2, 0.45, 0.2] }}
        transition={{ duration: 19, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute -bottom-1/2 left-0 right-0 h-[140%] -rotate-12 bg-gradient-to-r from-transparent via-sky-200/35 to-transparent blur-3xl"
      />

      {/* Rising Vertical Light Streaks */}
      {lightStreaks.map((s, idx) => (
        <motion.div
          key={`streak-${idx}`}
          aria-hidden
          style={{ left: s.left }}
          animate={{ y: ['110vh', '-30vh'], opacity: [0, 0.6, 0] }}
          transition={{ duration: s.duration, delay: s.delay, repeat: Infinity, ease: 'easeInOut' }}
          className="pointer-events-none absolute top-0 h-44 w-[2px] bg-gradient-to-b from-transparent via-emerald-500/40 to-transparent blur-[0.5px]"
        />
      ))}

      {/* Ambient Floating Gradient Orbs */}
      <motion.div
        aria-hidden
        animate={{ x: [0, 75, -35, 0], y: [0, -50, 35, 0], scale: [1, 1.18, 0.92, 1] }}
        transition={{ duration: 11, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute -top-28 -left-24 h-[28rem] w-[28rem] rounded-full bg-emerald-300/45 blur-3xl"
      />
      <motion.div
        aria-hidden
        animate={{ x: [0, -70, 40, 0], y: [0, 50, -35, 0], scale: [1, 1.2, 0.9, 1] }}
        transition={{ duration: 13, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute -bottom-32 -right-24 h-[30rem] w-[30rem] rounded-full bg-sky-300/45 blur-3xl"
      />
      <motion.div
        aria-hidden
        animate={{ opacity: [0.3, 0.6, 0.3], scale: [0.9, 1.12, 0.9] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-96 w-96 rounded-full bg-amber-200/45 blur-3xl"
      />

      {/* Floating Geometric Accent Particles */}
      {floatingParticles.map((p, idx) => (
        <motion.div
          key={idx}
          aria-hidden
          style={{ left: p.left, top: p.top, width: p.size, height: p.size }}
          animate={{
            y: [0, -40, 0],
            x: [0, idx % 2 === 0 ? 14 : -14, 0],
            rotate: [0, 120, 240, 360],
            scale: [1, 1.2, 1],
            opacity: [0.22, 0.55, 0.22],
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className={`pointer-events-none absolute ${p.shape} border border-emerald-700/30 bg-white/50 shadow-xs backdrop-blur-[1px]`}
        />
      ))}

      <div className="relative z-10 w-full max-w-[420px]">
        {/* Top Brand Block */}
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: 'easeOut' }}
          className="text-center mb-7"
        >
          <motion.div
            whileHover={{ y: -3, scale: 1.03 }}
            transition={{ type: 'spring', stiffness: 400, damping: 22 }}
            className="group relative inline-flex items-center gap-3 overflow-hidden rounded-2xl bg-white/95 backdrop-blur-md border border-stone-200/90 px-4.5 py-2.5 shadow-md shadow-stone-200/60 hover:shadow-lg transition-shadow cursor-default"
          >
            {/* Periodic Sheen Sweep Across Logo Pill */}
            <motion.span
              aria-hidden
              animate={{ x: ['-140%', '240%'] }}
              transition={{ duration: 3.2, repeat: Infinity, repeatDelay: 3.5, ease: 'easeInOut' }}
              className="pointer-events-none absolute inset-y-0 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-emerald-200/35 to-transparent"
            />

            {/* Animated Logo Icon with Pulsing Halo */}
            <div className="relative flex h-8 w-8 items-center justify-center">
              <motion.span
                aria-hidden
                animate={{ scale: [1, 1.35, 1], opacity: [0.45, 0, 0.45] }}
                transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute inset-0 rounded-xl bg-emerald-600/30"
              />
              <motion.div
                whileHover={{ rotate: [0, -10, 10, 0], scale: 1.08 }}
                transition={{ duration: 0.45 }}
                className="relative flex h-8 w-8 items-center justify-center rounded-xl bg-[#142C24] text-white shadow-sm"
              >
                <Building2 className="h-4 w-4" />
              </motion.div>
            </div>

            <div className="relative text-left leading-none">
              <span className="block text-xs font-extrabold tracking-tight text-slate-900 font-display">
                E26 TRADE
              </span>
              <span className="mt-1 flex items-center gap-1.5 text-[9px] font-semibold uppercase tracking-widest text-stone-400">
                <span className="relative flex h-1.5 w-1.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-500" />
                </span>
                WHOLESALE SUITE
              </span>
            </div>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.08 }}
            className="mt-5 text-2xl sm:text-[28px] font-bold tracking-tight text-slate-900 font-serif-display"
          >
            E26 Trade Workspace
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4, delay: 0.14 }}
            className="mt-1.5 text-sm text-stone-500"
          >
            Distributor OS — sign in to your company workspace
          </motion.p>
        </motion.div>

        {/* Centered Glassmorphic White Card */}
        <motion.div
          initial={{ opacity: 0, y: 18, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.45, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          className="rounded-2xl border border-stone-200/80 bg-white/90 backdrop-blur-md p-7 sm:p-8 shadow-xl shadow-stone-300/40"
        >
          <AnimatePresence mode="wait">
            {error && (
              <motion.div
                key={errorKey}
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: [0, -6, 6, -4, 4, 0] }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.35 }}
                className="mb-5 flex items-start gap-2.5 rounded-xl border border-rose-200 bg-rose-50/90 p-3 text-xs text-rose-700"
              >
                <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
                <span>{error}</span>
              </motion.div>
            )}
          </AnimatePresence>

          <form onSubmit={handleSubmit} className="space-y-4.5">
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: 0.18 }}
            >
              <label className="block text-[11px] font-semibold uppercase tracking-wider text-stone-500 mb-1.5">
                Email Address
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@e26trade.com"
                className="w-full rounded-xl border border-stone-200 bg-white/90 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-stone-400 focus:border-[#142C24] focus:bg-white focus:outline-none focus:ring-4 focus:ring-emerald-900/10 transition-all"
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: 0.24 }}
            >
              <div className="flex items-center justify-between mb-1.5">
                <label className="block text-[11px] font-semibold uppercase tracking-wider text-stone-500">
                  Password
                </label>
                <button
                  type="button"
                  onClick={() => {
                    setResetEmail(email);
                    setForgotOpen(true);
                  }}
                  className="text-xs font-medium text-stone-500 hover:text-slate-900 transition-colors"
                >
                  Forgot password?
                </button>
              </div>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Password"
                  className="w-full rounded-xl border border-stone-200 bg-white/90 px-3.5 pr-11 py-2.5 text-sm text-slate-900 placeholder:text-stone-400 focus:border-[#142C24] focus:bg-white focus:outline-none focus:ring-4 focus:ring-emerald-900/10 transition-all"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 rounded-lg p-1 text-stone-400 hover:text-slate-700 transition-colors"
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.35, delay: 0.28 }}
              className="flex items-center justify-between pt-0.5"
            >
              <label className="inline-flex items-center gap-2 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="h-4 w-4 rounded border-stone-300 text-[#142C24] focus:ring-[#142C24]"
                />
                <span className="text-xs font-medium text-stone-600">Remember me</span>
              </label>
            </motion.div>

            <motion.button
              type="submit"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: 0.32 }}
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.985 }}
              className="group relative w-full flex items-center justify-center gap-2 overflow-hidden rounded-xl bg-[#142C24] px-4 py-3 text-sm font-semibold text-white shadow-md shadow-[#142C24]/20 hover:bg-[#1b3a30] transition-colors"
            >
              <span className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/15 to-transparent group-hover:translate-x-full transition-transform duration-700 ease-out" />
              <span>Continue</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            </motion.button>
          </form>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4, delay: 0.38 }}
          className="mt-6 text-center text-xs text-stone-400"
        >
          © {new Date().getFullYear()} E26 Trade. All rights reserved.
        </motion.p>
      </div>

      {/* Forgot Password Modal */}
      <Modal
        isOpen={forgotOpen}
        onClose={() => setForgotOpen(false)}
        title="Reset Password"
        subtitle="Enter your registered email address to receive reset instructions."
        maxWidth="max-w-md"
      >
        <form onSubmit={handleForgotSubmit} className="space-y-4">
          <div>
            <label className="block text-[11px] font-semibold uppercase tracking-wider text-stone-500 mb-1.5">
              Registered Email
            </label>
            <input
              type="email"
              required
              value={resetEmail}
              onChange={(e) => setResetEmail(e.target.value)}
              placeholder="name@e26trade.com"
              className="w-full rounded-xl border border-stone-200 px-3.5 py-2.5 text-sm focus:border-[#142C24] focus:outline-none"
            />
          </div>
          <div className="flex justify-end gap-2.5">
            <button
              type="button"
              onClick={() => setForgotOpen(false)}
              className="rounded-xl border border-stone-200 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-stone-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="rounded-xl bg-[#142C24] px-4 py-2 text-sm font-semibold text-white hover:bg-[#1c3d32]"
            >
              Send Reset Link
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
