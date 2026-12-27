import { useCallback, useEffect, useState } from 'react';
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  AlertTriangle,
  ArrowLeft,
  CalendarDays,
  Check,
  Clock3,
  MapPin,
  Phone,
  ShieldCheck,
  Sparkles,
  User as UserIcon,
} from 'lucide-react';
import { api, getErrorMessage } from '../lib/api';
import type { Booking } from '../types';
import { formatCurrency, formatDateKey, formatDateTime, titleCase } from '../lib/format';
import { categoryMetaFor, statusDot } from '../lib/theme';
import { CategoryIcon } from '../components/CategoryIcon';
import { Button, ErrorState, Skeleton, StatusBadge } from '../components/ui';
import { useToast } from '../context/ToastContext';

const timelineStatuses = ['pending', 'confirmed', 'in_progress', 'completed'];

export function BookingDetailPage() {
  const { id = '' } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const { push } = useToast();

  const justBooked = Boolean((location.state as { justBooked?: boolean } | null)?.justBooked);

  const [booking, setBooking] = useState<Booking | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [cancelling, setCancelling] = useState(false);
  const [confirmOpen, setConfirmOpen] = useState(false);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const response = await api.get<{ booking: Booking }>(`/bookings/${id}`);
      setBooking(response.data.booking);
      setError(null);
    } catch (requestError) {
      setError(getErrorMessage(requestError));
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    void load();
  }, [load]);

  const cancelBooking = async () => {
    if (!booking) return;
    setCancelling(true);
    try {
      const response = await api.patch<{ booking: Booking; alreadyCancelled: boolean }>(
        `/bookings/${booking.id}/cancel`,
      );
      setBooking(response.data.booking);
      push(
        response.data.alreadyCancelled ? 'This booking was already cancelled' : 'Booking cancelled',
        'success',
      );
      setConfirmOpen(false);
    } catch (requestError) {
      push(getErrorMessage(requestError), 'error');
    } finally {
      setCancelling(false);
    }
  };

  if (loading) {
    return (
      <div className="container-page py-10">
        <Skeleton className="h-40" />
        <div className="mt-4 grid gap-4 lg:grid-cols-[1.4fr_0.9fr]">
          <Skeleton className="h-64" />
          <Skeleton className="h-64" />
        </div>
      </div>
    );
  }

  if (error || !booking) {
    return (
      <div className="container-page py-16">
        <ErrorState message={error ?? 'Booking not found'} />
        <div className="mt-4 text-center">
          <Link to="/bookings">
            <Button variant="secondary">Back to bookings</Button>
          </Link>
        </div>
      </div>
    );
  }

  const meta = categoryMetaFor(booking.categorySlug);
  const canCancel = booking.status === 'pending' || booking.status === 'confirmed';
  const cancelled = booking.status === 'cancelled';
  const completedSteps = booking.status === 'cancelled' ? [] : timelineStatuses;
  const currentIndex = cancelled ? -1 : completedSteps.indexOf(booking.status);

  return (
    <div className="container-page py-8">
      <button
        onClick={() => navigate('/bookings')}
        className="inline-flex items-center gap-1 text-xs font-semibold text-ink-900/55 hover:text-ink-900"
      >
        <ArrowLeft className="h-3.5 w-3.5" /> All bookings
      </button>

      {justBooked && (
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-3 flex items-start gap-2 rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-xs font-medium text-emerald-900"
        >
          <Check className="mt-0.5 h-4 w-4 shrink-0" />
          Booking created. We&apos;ve saved it to your account — you can track it from this page.
        </motion.div>
      )}

      <div className="mt-4 flex flex-wrap items-start justify-between gap-4">
        <div className="flex items-start gap-3">
          <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-brand-50 text-brand-700">
            <CategoryIcon name={meta.icon} className="h-6 w-6" />
          </span>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="font-display text-2xl font-semibold tracking-tight sm:text-3xl">
                {booking.serviceName}
              </h1>
              <StatusBadge status={booking.status} />
            </div>
            <p className="mt-0.5 text-sm text-ink-900/55">
              {booking.packageName} · {booking.reference}
            </p>
          </div>
        </div>
        {canCancel && (
          <Button variant="danger" size="sm" onClick={() => setConfirmOpen(true)}>
            Cancel booking
          </Button>
        )}
      </div>

      <div className="mt-6 grid gap-4 lg:grid-cols-[1.4fr_0.9fr] lg:items-start">
        <div className="space-y-4">
          {/* Status tracker */}
          <section className="rounded-3xl border border-ink-900/10 bg-white p-5 shadow-card">
            <h2 className="font-display text-lg font-semibold">Status</h2>
            {cancelled ? (
              <div className="mt-3 flex items-center gap-3 rounded-2xl border border-rose-200 bg-rose-50 p-4">
                <span className="grid h-9 w-9 place-items-center rounded-full bg-rose-100 text-rose-600">
                  <AlertTriangle className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-sm font-semibold text-rose-900">This booking was cancelled</p>
                  <p className="text-xs text-rose-700">
                    Seed/demo bookings can&apos;t be reopened. Create a new booking any time.
                  </p>
                </div>
              </div>
            ) : (
              <div className="mt-4 grid grid-cols-4 gap-1">
                {completedSteps.map((status, index) => {
                  const reached = index <= currentIndex;
                  const active = index === currentIndex;
                  return (
                    <div key={status} className="flex flex-col items-center text-center">
                      <div className="flex w-full items-center">
                        <span
                          className={`h-0.5 flex-1 ${index === 0 ? 'opacity-0' : reached ? 'bg-brand-500' : 'bg-ink-900/10'}`}
                        />
                        <span
                          className={`grid h-7 w-7 shrink-0 place-items-center rounded-full border-2 ${
                            active
                              ? 'border-brand-600 bg-brand-600 text-white'
                              : reached
                                ? 'border-brand-500 bg-brand-500 text-white'
                                : 'border-ink-900/15 bg-white text-ink-900/30'
                          }`}
                        >
                          {reached ? <Check className="h-3.5 w-3.5" /> : <span className="text-[10px] font-bold">{index + 1}</span>}
                        </span>
                        <span
                          className={`h-0.5 flex-1 ${index === completedSteps.length - 1 ? 'opacity-0' : index < currentIndex ? 'bg-brand-500' : 'bg-ink-900/10'}`}
                        />
                      </div>
                      <span
                        className={`mt-2 text-[10px] font-semibold uppercase tracking-wide ${
                          active ? 'text-brand-700' : reached ? 'text-ink-900/70' : 'text-ink-900/35'
                        }`}
                      >
                        {titleCase(status)}
                      </span>
                    </div>
                  );
                })}
              </div>
            )}

            <div className="mt-5 space-y-3 border-t border-ink-900/10 pt-4">
              {booking.statusHistory.map((event, index) => (
                <div key={`${event.status}-${index}`} className="flex gap-3">
                  <span className={`mt-1 h-2 w-2 shrink-0 rounded-full ${statusDot[event.status] ?? 'bg-slate-400'}`} />
                  <div className="flex-1">
                    <div className="flex flex-wrap items-center justify-between gap-1">
                      <p className="text-xs font-semibold text-ink-900">{titleCase(event.status)}</p>
                      <p className="text-[11px] text-ink-900/40">{formatDateTime(event.at)}</p>
                    </div>
                    {event.note && <p className="text-[11px] text-ink-900/55">{event.note}</p>}
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Schedule + address */}
          <section className="rounded-3xl border border-ink-900/10 bg-white p-5 shadow-card">
            <h2 className="font-display text-lg font-semibold">Visit details</h2>
            <div className="mt-3 grid gap-3 sm:grid-cols-2">
              <InfoRow
                icon={<CalendarDays className="h-4 w-4" />}
                label="Date"
                value={formatDateKey(booking.date)}
              />
              <InfoRow
                icon={<Clock3 className="h-4 w-4" />}
                label="Time slot"
                value={booking.slotLabel}
              />
              <InfoRow
                icon={<UserIcon className="h-4 w-4" />}
                label="Duration"
                value={`${Math.round(booking.durationMins / 60)} hr${booking.durationMins >= 120 ? 's' : ''}`}
              />
              <InfoRow
                icon={<ShieldCheck className="h-4 w-4" />}
                label="Booking reference"
                value={booking.reference}
              />
            </div>

            <div className="mt-4 rounded-2xl bg-cream p-4">
              <p className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-ink-900/45">
                <MapPin className="h-3.5 w-3.5" /> Service address
              </p>
              <p className="mt-1.5 text-sm font-semibold">
                {booking.address.label} · {booking.address.contactName}
              </p>
              <p className="text-xs text-ink-900/60">
                {booking.address.line1}
                {booking.address.line2 ? `, ${booking.address.line2}` : ''}, {booking.address.city},{' '}
                {booking.address.state} {booking.address.pincode}
              </p>
              <p className="mt-1 inline-flex items-center gap-1 text-xs text-ink-900/55">
                <Phone className="h-3 w-3" /> {booking.address.phone}
              </p>
            </div>

            {booking.notes && (
              <div className="mt-3 rounded-2xl border border-ink-900/10 p-3">
                <p className="text-[11px] font-bold uppercase tracking-wide text-ink-900/45">
                  Notes
                </p>
                <p className="mt-1 text-xs text-ink-900/65">{booking.notes}</p>
              </div>
            )}
          </section>
        </div>

        {/* Summary */}
        <aside className="space-y-3 lg:sticky lg:top-24">
          <div className="rounded-3xl border border-ink-900/10 bg-white p-5 shadow-card">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-ink-900/45">
              Payment summary
            </p>
            <div className="mt-3 space-y-2 text-sm">
              <div className="flex justify-between gap-3">
                <span className="text-ink-900/55">{booking.packageName}</span>
                <span className="font-semibold">{formatCurrency(booking.packagePrice)}</span>
              </div>
              <div className="flex justify-between gap-3 text-xs text-ink-900/45">
                <span>Taxes &amp; fees</span>
                <span>Included</span>
              </div>
            </div>
            <div className="my-3 h-px bg-ink-900/10" />
            <div className="flex items-baseline justify-between">
              <span className="text-sm font-semibold">Total</span>
              <span className="font-display text-2xl font-semibold">
                {formatCurrency(booking.total)}
              </span>
            </div>
            <p className="mt-1 text-[10px] text-ink-900/40">Pay after the service · demo pricing</p>
          </div>

          <div className="flex items-start gap-2 rounded-2xl border border-brand-200 bg-brand-50 px-4 py-3 text-[11px] text-brand-900">
            <Sparkles className="mt-0.5 h-3.5 w-3.5 shrink-0" />
            Demo booking. No payment is collected and no real professional is assigned.
          </div>

          {booking.status === 'completed' && (
            <div className="rounded-3xl border border-ink-900/10 bg-white p-5 shadow-card">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-ink-900/45">After-service feedback</p>
              <h3 className="mt-2 font-display text-lg font-semibold text-ink-900">How did it go?</h3>
              <p className="mt-1.5 text-xs leading-relaxed text-ink-900/60">
                Your feedback helps improve service quality. This request is optional and never incentivised.
              </p>
              <div className="mt-4 space-y-2">
                {import.meta.env.VITE_GOOGLE_REVIEW_URL ? (
                  <a href={import.meta.env.VITE_GOOGLE_REVIEW_URL} target="_blank" rel="noopener noreferrer" className="inline-flex h-10 w-full items-center justify-center rounded-full bg-ink-900 px-4 text-xs font-semibold text-cream">
                    Leave a Google review
                  </a>
                ) : null}
                {import.meta.env.VITE_BUSINESS_EMAIL ? (
                  <a href={`mailto:${import.meta.env.VITE_BUSINESS_EMAIL}?subject=${encodeURIComponent('Tidy service feedback - ' + booking.reference)}`} className="inline-flex h-10 w-full items-center justify-center rounded-full border border-ink-900/15 bg-white px-4 text-xs font-semibold text-ink-900">
                    Share private feedback
                  </a>
                ) : (
                  <p className="rounded-2xl bg-cream px-3 py-2 text-[11px] text-ink-900/55">
                    Public review links appear only when a verified Google Business Profile review URL is configured.
                  </p>
                )}
              </div>
            </div>
          )}
        </aside>
      </div>

      {/* Cancel confirm */}
      {confirmOpen && (
        <div className="fixed inset-0 z-[80] flex items-center justify-center p-4">
          <button
            aria-label="Close"
            onClick={() => setConfirmOpen(false)}
            className="absolute inset-0 bg-ink-950/50 backdrop-blur-sm"
          />
          <div className="relative z-10 w-full max-w-md rounded-3xl bg-cream p-6 shadow-lift">
            <h2 className="font-display text-xl font-semibold">Cancel this booking?</h2>
            <p className="mt-1.5 text-sm text-ink-900/60">
              You can cancel while the booking is pending or confirmed. Cancellation is immediate and
              cannot be undone.
            </p>
            <div className="mt-5 flex gap-2">
              <Button variant="danger" loading={cancelling} onClick={cancelBooking}>
                Yes, cancel booking
              </Button>
              <Button variant="secondary" onClick={() => setConfirmOpen(false)}>
                Keep booking
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function InfoRow({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-start gap-2 rounded-2xl border border-ink-900/10 px-3 py-2.5">
      <span className="mt-0.5 text-brand-600">{icon}</span>
      <div className="min-w-0">
        <p className="text-[10px] font-bold uppercase tracking-wide text-ink-900/40">{label}</p>
        <p className="truncate text-xs font-semibold text-ink-900">{value}</p>
      </div>
    </div>
  );
}
