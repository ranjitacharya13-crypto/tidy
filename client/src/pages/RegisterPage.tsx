import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Check, Lock, Mail, Phone, User as UserIcon } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { getErrorMessage } from '../lib/api';
import { useToast } from '../context/ToastContext';
import { Button } from '../components/ui';
import { BrandMark } from '../components/Navbar';

export function RegisterPage() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const { push } = useToast();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const onSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      const user = await register({
        name: name.trim(),
        email: email.trim(),
        phone: phone.trim() || undefined,
        password,
      });
      push(`Account created — welcome, ${user.name.split(' ')[0]}`, 'success');
      navigate('/bookings', { replace: true });
    } catch (requestError) {
      setError(getErrorMessage(requestError));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="container-page grid gap-10 py-12 lg:grid-cols-[0.9fr_1fr] lg:items-center">
      <div className="hidden lg:block">
        <div className="relative overflow-hidden rounded-[2rem] border border-ink-900/10 bg-gradient-to-br from-brand-100 via-cream to-sand p-10">
          <h2 className="font-display text-3xl font-semibold leading-tight text-ink-900">
            Join Tidy in under a minute.
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-ink-900/60">
            Create an account to save addresses and keep every booking in one place.
          </p>
          <ul className="mt-6 space-y-3 text-sm text-ink-900/70">
            {[
              'Book any of 43 seeded services',
              'Six time slots a day, 14 days ahead',
              'Cancel before the visit starts',
              'Admin dashboard included for reviewers',
            ].map((item) => (
              <li key={item} className="flex items-center gap-2">
                <span className="grid h-5 w-5 place-items-center rounded-full bg-brand-600 text-white">
                  <Check className="h-3 w-3" />
                </span>
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        className="mx-auto w-full max-w-md"
      >
        <Link to="/" className="inline-block">
          <BrandMark />
        </Link>
        <h1 className="mt-6 font-display text-3xl font-semibold tracking-tight sm:text-4xl">
          Create your account
        </h1>
        <p className="mt-1.5 text-sm text-ink-900/60">
          Already have an account?{' '}
          <Link to="/login" className="font-semibold text-brand-700 hover:text-brand-800">
            Sign in
          </Link>
        </p>

        <form onSubmit={onSubmit} className="mt-6 space-y-4">
          <div>
            <label className="label-base" htmlFor="name">
              Full name
            </label>
            <div className="relative">
              <UserIcon className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-900/40" />
              <input
                id="name"
                required
                minLength={2}
                autoComplete="name"
                value={name}
                onChange={(event) => setName(event.target.value)}
                className="input-base pl-11"
                placeholder="Your name"
              />
            </div>
          </div>
          <div>
            <label className="label-base" htmlFor="email">
              Email
            </label>
            <div className="relative">
              <Mail className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-900/40" />
              <input
                id="email"
                type="email"
                required
                autoComplete="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                className="input-base pl-11"
                placeholder="you@example.com"
              />
            </div>
          </div>
          <div>
            <label className="label-base" htmlFor="phone">
              Phone <span className="normal-case text-ink-900/35">(optional)</span>
            </label>
            <div className="relative">
              <Phone className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-900/40" />
              <input
                id="phone"
                inputMode="tel"
                autoComplete="tel"
                value={phone}
                onChange={(event) => setPhone(event.target.value)}
                className="input-base pl-11"
                placeholder="10-digit mobile number"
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
                required
                minLength={8}
                autoComplete="new-password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                className="input-base pl-11"
                placeholder="At least 8 characters"
              />
            </div>
          </div>

          {error && (
            <p className="rounded-xl bg-rose-50 px-3 py-2 text-xs font-medium text-rose-700">
              {error}
            </p>
          )}

          <Button type="submit" fullWidth loading={submitting}>
            Create account <ArrowRight className="h-4 w-4" />
          </Button>
          <p className="text-center text-[11px] leading-relaxed text-ink-900/45">
            This is a portfolio demo. No real payments, professionals or customer data are involved.
          </p>
        </form>
      </motion.div>
    </div>
  );
}
