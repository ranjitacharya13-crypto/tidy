import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  CalendarCheck,
  CalendarDays,
  ChevronRight,
  Clock3,
  MapPin,
  Plus,
  Sparkles,
} from 'lucide-react';
import { api, getErrorMessage } from '../lib/api';
import type { Booking } from '../types';
import { formatCurrency, formatDateKey } from '../lib/format';
import { categoryMetaFor } from '../lib/theme';
import { CategoryIcon } from '../components/CategoryIcon';
import { Button, EmptyState, ErrorState, Skeleton, StatusBadge } from '../components/ui';

const tabs: { value: 'all' | 'upcoming' | 'past' | 'cancelled'; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'upcoming', label: 'Upcoming' },
  { value: 'past', label: 'Completed' },
  { value: 'cancelled', label: 'Cancelled' },
];

function isUpcoming(booking: Booking): boolean {
  return (
    booking.status === 'pending' ||
    booking.status === 'confirmed' ||
    booking.status === 'in_progress'
  );
}

export function BookingsPage() {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [tab, setTab] = useState<(typeof tabs)[number]['value']>('all');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    setLoading(true);
    api
      .get<{ bookings: Booking[] }>('/bookings/mine')
      .then((response) => {
        if (active) {
          setBookings(response.data.bookings);
          setError(null);
        }
      })
      .catch((requestError) => {
        if (active) setError(getErrorMessage(requestError));
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const counts = useMemo(() => {
    return {
      all: bookings.length,
      upcoming: bookings.filter(isUpcoming).length,
      past: bookings.filter((booking) => booking.status === 'completed').length,
      cancelled: bookings.filter((booking) => booking.status === 'cancelled').length,
    };
  }, [bookings]);

  const filtered = useMemo(() => {
    if (tab === 'upcoming') return bookings.filter(isUpcoming);
    if (tab === 'past') return bookings.filter((booking) => booking.status === 'completed');
    if (tab === 'cancelled') return bookings.filter((booking) => booking.status === 'cancelled');
    return bookings;
  }, [bookings, tab]);

  return (
    <div className="container-page py-10">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-700">
            Your account
          </p>
          <h1 className="mt-1 font-display text-3xl font-semibold tracking-tight sm:text-4xl">
            My bookings
          </h1>
          <p className="mt-1.5 text-sm text-ink-900/55">
            Track every service from pending to completed, or cancel before the visit starts.
          </p>
        </div>
        <Link to="/services">
          <Button size="sm">
            <Plus className="h-4 w-4" /> Book a service
          </Button>
        </Link>
      </div>

      <div className="mt-6 flex gap-2 overflow-x-auto pb-1 no-scrollbar">
        {tabs.map((item) => {
          const active = item.value === tab;
          const count = counts[item.value];
          return (
            <button
              key={item.value}
              onClick={() => setTab(item.value)}
              className={`shrink-0 rounded-full border px-4 py-2 text-xs font-semibold transition ${
                active
                  ? 'border-ink-900 bg-ink-900 text-cream'
                  : 'border-ink-900/10 bg-white text-ink-800 hover:border-brand-300'
              }`}
            >
              {item.label}
              <span className={`ml-1.5 ${active ? 'text-cream/60' : 'text-ink-900/40'}`}>
                {count}
              </span>
            </button>
          );
        })}
      </div>

      <div className="mt-6">
        {loading ? (
          <div className="grid gap-3">
            {Array.from({ length: 3 }).map((_, index) => (
              <Skeleton key={index} className="h-32" />
            ))}
          </div>
        ) : error ? (
          <ErrorState message={error} onRetry={() => window.location.reload()} />
        ) : filtered.length === 0 ? (
          <EmptyState
            icon={<CalendarCheck className="h-5 w-5" />}
            title={tab === 'all' ? 'No bookings yet' : `No ${tab} bookings`}
            description={
              tab === 'all'
                ? 'Book your first service to see it here with a live status timeline.'
                : 'Switch tabs to see your other bookings.'
            }
            action={
              <Link to="/services">
                <Button size="sm">Browse services</Button>
              </Link>
            }
          />
        ) : (
          <div className="grid gap-3">
            {filtered.map((booking, index) => {
              const meta = categoryMetaFor(booking.categorySlug);
              return (
                <motion.div
                  key={booking.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: Math.min(index * 0.03, 0.2) }}
                >
                  <Link
                    to={`/bookings/${booking.id}`}
                    className="group flex flex-col gap-4 rounded-3xl border border-ink-900/10 bg-white p-4 shadow-card transition hover:border-brand-300 hover:shadow-lift sm:flex-row sm:items-center sm:p-5"
                  >
                    <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-brand-50 text-brand-700">
                      <CategoryIcon name={meta.icon} className="h-6 w-6" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <h2 className="font-display text-lg font-semibold leading-tight">
                          {booking.serviceName}
                        </h2>
                        <StatusBadge status={booking.status} />
                      </div>
                      <p className="mt-0.5 text-xs text-ink-900/50">
                        {booking.packageName} · {booking.reference}
                      </p>
                      <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-ink-900/60">
                        <span className="inline-flex items-center gap-1">
                          <CalendarDays className="h-3.5 w-3.5" /> {formatDateKey(booking.date)}
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <Clock3 className="h-3.5 w-3.5" /> {booking.slotLabel}
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <MapPin className="h-3.5 w-3.5" /> {booking.address.label},{' '}
                          {booking.address.city}
                        </span>
                      </div>
                    </div>
                    <div className="flex items-center justify-between gap-3 sm:flex-col sm:items-end">
                      <p className="text-base font-bold">{formatCurrency(booking.total)}</p>
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-brand-700">
                        Details <ChevronRight className="h-3.5 w-3.5 transition group-hover:translate-x-0.5" />
                      </span>
                    </div>
                  </Link>
                </motion.div>
              );
            })}
          </div>
        )}
      </div>

      {!loading && !error && bookings.length === 0 && (
        <div className="mt-4 flex items-start gap-2 rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3 text-[11px] text-amber-900">
          <Sparkles className="mt-0.5 h-3.5 w-3.5 shrink-0" />
          Demo tip: sign in with the demo customer to see four seeded bookings in every status.
        </div>
      )}
    </div>
  );
}
