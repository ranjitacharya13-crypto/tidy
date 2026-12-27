import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Lock, Mail, ShieldCheck, Sparkles } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { getErrorMessage } from '../lib/api';
import { useToast } from '../context/ToastContext';
import { Button } from '../components/ui';
import { BrandMark } from '../components/Navbar';

export function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const { push } = useToast();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const redirectTo =
    (location.state as { from?: string } | null)?.from ?? '/bookings';

  const onSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      const user = await login(email.trim(), password);
      push(`Welcome back, ${user.name.split(' ')[0]}`, 'success');
      navigate(redirectTo, { replace: true });
    } catch (requestError) {
      setError(getErrorMessage(requestError));
    } finally {
      setSubmitting(false);
    }
  };

  const useDemo = (account: 'customer' | 'admin') => {
    setEmail(account === 'admin' ? 'admin@tidy.test' : 'customer@tidy.test');
    setPassword(account === 'admin' ? 'Admin@1234' : 'Tidy@1234');
    setError(null);
  };

  return (
    <div className="container-page grid gap-10 py-12 lg:grid-cols-[1fr_0.9fr] lg:items-center">
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        className="mx-auto w-full max-w-md"
      >
        <Link to="/" className="inline-block">
          <BrandMark />
        </Link>
        <h1 className="mt-6 font-display text-3xl font-semibold tracking-tight sm:text-4xl">
          Welcome back
        </h1>
        <p className="mt-1.5 text-sm text-ink-900/60">
          Sign in to book services, manage addresses and track your bookings.
        </p>

        <form onSubmit={onSubmit} className="mt-6 space-y-4">
          <div>
            <label className="label-base" htmlFor="email">
              Email
            </label>
            <div className="relative">
              <Mail className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-900/40" />
              <input
                id="email"
                type="email"
                autoComplete="email"
                required
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                className="input-base pl-11"
                placeholder="you@example.com"
              />
            </div>
          </div>
          <div>
            <label className="label-base" htmlFor="password">
              Password
            </label>
            <div className="relative">
              <Lock className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-900/40" />
              <input
                id="password"
                type="password"
                autoComplete="current-password"
                required
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                className="input-base pl-11"
                placeholder="Your password"
              />
            </div>
          </div>

          {error && (
            <p className="rounded-xl bg-rose-50 px-3 py-2 text-xs font-medium text-rose-700">
              {error}
            </p>
          )}

          <Button type="submit" fullWidth loading={submitting}>
            Sign in <ArrowRight className="h-4 w-4" />
          </Button>
        </form>

        <p className="mt-4 text-center text-sm text-ink-900/60">
          New to Tidy?{' '}
          <Link to="/register" className="font-semibold text-brand-700 hover:text-brand-800">
            Create an account
          </Link>
        </p>

        <div className="mt-6 rounded-2xl border border-ink-900/10 bg-white/70 p-4">
          <p className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-ink-900/50">
            <Sparkles className="h-3.5 w-3.5 text-coral" /> Demo accounts
          </p>
          <div className="mt-2 grid gap-2 sm:grid-cols-2">
            <button
              type="button"
              onClick={() => useDemo('customer')}
              className="rounded-xl border border-ink-900/10 bg-white px-3 py-2 text-left text-xs transition hover:border-brand-300"
            >
              <span className="block font-semibold">Customer</span>
              <span className="block text-ink-900/50">customer@tidy.test</span>
              <span className="block text-ink-900/50">Tidy@1234</span>
            </button>
            <button
              type="button"
              onClick={() => useDemo('admin')}
              className="rounded-xl border border-ink-900/10 bg-white px-3 py-2 text-left text-xs transition hover:border-brand-300"
            >
              <span className="block font-semibold">Admin</span>
              <span className="block text-ink-900/50">admin@tidy.test</span>
              <span className="block text-ink-900/50">Admin@1234</span>
            </button>
          </div>
          <p className="mt-2 text-[11px] text-ink-900/45">
            Tap a card to fill the form. Demo data only.
          </p>
        </div>
      </motion.div>

      <div className="hidden lg:block">
        <div className="relative overflow-hidden rounded-[2rem] border border-ink-900/10 bg-ink-950 p-10 text-cream">
          <div className="pointer-events-none absolute -right-16 -top-16 h-52 w-52 rounded-full bg-brand-500/20 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-20 -left-10 h-52 w-52 rounded-full bg-coral/20 blur-3xl" />
          <div className="relative">
            <ShieldCheck className="h-8 w-8 text-brand-300" />
            <h2 className="mt-4 font-display text-3xl font-semibold leading-tight">
              Your home, handled with care.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-cream/60">
              One account for every service. Save addresses, track bookings from pending to
              completed, and cancel before the visit starts if plans change.
            </p>
            <ul className="mt-6 space-y-3 text-sm text-cream/75">
              {[
                'JWT-secured sessions',
                'Live slot availability',
                'Booking history and status timeline',
              ].map((item) => (
                <li key={item} className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-brand-400" /> {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
