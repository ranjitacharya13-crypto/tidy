import { useCallback, useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  CalendarCheck,
  CircleDollarSign,
  Clock3,
  Search,
  ShieldCheck,
  TrendingUp,
  Users,
} from 'lucide-react';
import { api, getErrorMessage } from '../lib/api';
import { useToast } from '../context/ToastContext';
import type { AdminStats, Booking, BookingStatus, User } from '../types';
import { formatCurrency, formatDateKey, titleCase } from '../lib/format';
import { Button, EmptyState, ErrorState, Skeleton, StatusBadge } from '../components/ui';

const statusFilters: (BookingStatus | 'all')[] = [
  'all',
  'pending',
  'confirmed',
  'in_progress',
  'completed',
  'cancelled',
];

const statusActions: Record<BookingStatus, BookingStatus[]> = {
  pending: ['confirmed', 'cancelled'],
  confirmed: ['in_progress', 'cancelled'],
  in_progress: ['completed'],
  completed: [],
  cancelled: [],
};

type Tab = 'bookings' | 'users';

export function AdminPage() {
  const { push } = useToast();
  const [stats, setStats] = useState<AdminStats | null>(null);
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [users, setUsers] = useState<User[]>([]);
  const [statusFilter, setStatusFilter] = useState<BookingStatus | 'all'>('all');
  const [query, setQuery] = useState('');
  const [tab, setTab] = useState<Tab>('bookings');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [updatingId, setUpdatingId] = useState<string | null>(null);

  const loadAll = useCallback(async () => {
    setLoading(true);
    try {
      const [statsResponse, bookingsResponse, usersResponse] = await Promise.all([
        api.get<{ stats: AdminStats }>('/admin/stats'),
        api.get<{ bookings: Booking[] }>('/admin/bookings'),
        api.get<{ users: User[] }>('/admin/users'),
      ]);
      setStats(statsResponse.data.stats);
      setBookings(bookingsResponse.data.bookings);
      setUsers(usersResponse.data.users);
      setError(null);
    } catch (requestError) {
      setError(getErrorMessage(requestError));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadAll();
  }, [loadAll]);

  const filteredBookings = useMemo(() => {
    const term = query.trim().toLowerCase();
    return bookings.filter((booking) => {
      if (statusFilter !== 'all' && booking.status !== statusFilter) return false;
      if (!term) return true;
      return (
        booking.reference.toLowerCase().includes(term) ||
        booking.serviceName.toLowerCase().includes(term) ||
        booking.address.contactName.toLowerCase().includes(term) ||
        booking.address.city.toLowerCase().includes(term) ||
        (booking.user?.name ?? '').toLowerCase().includes(term)
      );
    });
  }, [bookings, statusFilter, query]);

  const updateStatus = async (booking: Booking, next: BookingStatus) => {
    setUpdatingId(booking.id);
    try {
      const response = await api.patch<{ booking: Booking }>(
        `/admin/bookings/${booking.id}/status`,
        { status: next, note: `Status changed to ${titleCase(next)} from the admin dashboard` },
      );
      setBookings((current) =>
        current.map((item) => (item.id === booking.id ? response.data.booking : item)),
      );
      push(`Booking ${booking.reference} moved to ${titleCase(next)}`, 'success');
      const statsResponse = await api.get<{ stats: AdminStats }>('/admin/stats');
      setStats(statsResponse.data.stats);
    } catch (requestError) {
      push(getErrorMessage(requestError), 'error');
    } finally {
      setUpdatingId(null);
    }
  };

  if (loading) {
    return (
      <div className="container-page py-10">
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {Array.from({ length: 4 }).map((_, index) => (
            <Skeleton key={index} className="h-24" />
          ))}
        </div>
        <Skeleton className="mt-4 h-96" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="container-page py-16">
        <ErrorState message={error} onRetry={loadAll} />
      </div>
    );
  }

  return (
    <div className="container-page py-10">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.18em] text-brand-700">
            <ShieldCheck className="h-3.5 w-3.5" /> Admin only
          </p>
          <h1 className="mt-1 font-display text-3xl font-semibold tracking-tight sm:text-4xl">
            Operations dashboard
          </h1>
          <p className="mt-1.5 text-sm text-ink-900/55">
            Review bookings, move them through the status flow and browse customer accounts.
          </p>
        </div>
        <Button variant="secondary" size="sm" onClick={loadAll}>
          Refresh data
        </Button>
      </div>

      {/* Stats */}
      <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          icon={<CalendarCheck className="h-5 w-5" />}
          label="Total bookings"
          value={String(stats?.totalBookings ?? 0)}
          hint={`${stats?.upcoming ?? 0} upcoming`}
        />
        <StatCard
          icon={<CircleDollarSign className="h-5 w-5" />}
          label="Confirmed revenue"
          value={formatCurrency(stats?.revenue ?? 0)}
          hint="Confirmed, in progress and completed"
        />
        <StatCard
          icon={<Users className="h-5 w-5" />}
          label="Customers"
          value={String(stats?.customers ?? 0)}
          hint="Registered customer accounts"
        />
        <StatCard
          icon={<TrendingUp className="h-5 w-5" />}
          label="Active services"
          value={String(stats?.activeServices ?? 0)}
          hint="Seeded catalogue entries"
        />
      </div>

      {/* Status summary */}
      <div className="mt-3 flex flex-wrap gap-2">
        {(['pending', 'confirmed', 'in_progress', 'completed', 'cancelled'] as BookingStatus[]).map(
          (status) => (
            <span
              key={status}
              className="inline-flex items-center gap-2 rounded-full border border-ink-900/10 bg-white px-3 py-1.5 text-xs"
            >
              <StatusBadge status={status} />
              <span className="font-bold text-ink-900">{stats?.byStatus?.[status] ?? 0}</span>
            </span>
          ),
        )}
      </div>

      {/* Tabs */}
      <div className="mt-6 flex gap-2">
        <button
          onClick={() => setTab('bookings')}
          className={`rounded-full px-4 py-2 text-xs font-semibold transition ${
            tab === 'bookings' ? 'bg-ink-900 text-cream' : 'bg-white text-ink-800 hover:bg-ink-900/5'
          }`}
        >
          Bookings ({bookings.length})
        </button>
        <button
          onClick={() => setTab('users')}
          className={`rounded-full px-4 py-2 text-xs font-semibold transition ${
            tab === 'users' ? 'bg-ink-900 text-cream' : 'bg-white text-ink-800 hover:bg-ink-900/5'
          }`}
        >
          Customers ({users.length})
        </button>
      </div>

      {tab === 'bookings' ? (
        <section className="mt-4 rounded-3xl border border-ink-900/10 bg-white p-4 shadow-card sm:p-5">
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex gap-1.5 overflow-x-auto pb-1 no-scrollbar">
              {statusFilters.map((status) => (
                <button
                  key={status}
                  onClick={() => setStatusFilter(status)}
                  className={`shrink-0 rounded-full border px-3 py-1.5 text-[11px] font-semibold transition ${
                    statusFilter === status
                      ? 'border-brand-600 bg-brand-600 text-white'
                      : 'border-ink-900/10 bg-white text-ink-800 hover:border-brand-300'
                  }`}
                >
                  {status === 'all' ? 'All' : titleCase(status)}
                </button>
              ))}
            </div>
            <div className="relative w-full lg:max-w-xs">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-900/40" />
              <input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search reference, service, customer"
                aria-label="Search bookings"
                className="h-9 w-full rounded-full border border-ink-900/10 bg-cream pl-10 pr-3 text-xs focus:border-brand-500 focus:outline-none"
              />
            </div>
          </div>

          <div className="mt-4 overflow-x-auto">
            {filteredBookings.length === 0 ? (
              <EmptyState
                icon={<Search className="h-5 w-5" />}
                title="No bookings matched"
                description="Adjust the status filter or search term to see more bookings."
              />
            ) : (
              <table className="w-full min-w-[760px] border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-ink-900/10 text-[10px] font-bold uppercase tracking-wide text-ink-900/40">
                    <th className="px-3 py-2">Reference</th>
                    <th className="px-3 py-2">Service</th>
                    <th className="px-3 py-2">Customer</th>
                    <th className="px-3 py-2">Schedule</th>
                    <th className="px-3 py-2">Total</th>
                    <th className="px-3 py-2">Status</th>
                    <th className="px-3 py-2">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredBookings.map((booking) => {
                    const actions = statusActions[booking.status];
                    return (
                      <tr key={booking.id} className="border-b border-ink-900/5 align-top last:border-0">
                        <td className="px-3 py-3">
                          <Link
                            to={`/bookings/${booking.id}`}
                            className="font-semibold text-brand-700 hover:text-brand-800"
                          >
                            {booking.reference}
                          </Link>
                          <p className="text-[10px] text-ink-900/40">
                            {new Date(booking.createdAt).toLocaleDateString('en-IN')}
                          </p>
                        </td>
                        <td className="px-3 py-3">
                          <p className="font-medium text-ink-900">{booking.serviceName}</p>
                          <p className="text-[11px] text-ink-900/45">{booking.packageName}</p>
                        </td>
                        <td className="px-3 py-3">
                          <p className="text-xs font-medium">{booking.user?.name ?? 'Customer'}</p>
                          <p className="text-[11px] text-ink-900/45">
                            {booking.user?.email ?? booking.address.city}
                          </p>
                        </td>
                        <td className="px-3 py-3 text-xs">
                          <p className="font-medium">{formatDateKey(booking.date)}</p>
                          <p className="text-[11px] text-ink-900/45">{booking.slotLabel}</p>
                        </td>
                        <td className="px-3 py-3 text-xs font-semibold">
                          {formatCurrency(booking.total)}
                        </td>
                        <td className="px-3 py-3">
                          <StatusBadge status={booking.status} />
                        </td>
                        <td className="px-3 py-3">
                          {actions.length === 0 ? (
                            <span className="text-[11px] text-ink-900/35">No actions</span>
                          ) : (
                            <div className="flex flex-wrap gap-1">
                              {actions.map((next) => (
                                <button
                                  key={next}
                                  disabled={updatingId === booking.id}
                                  onClick={() => updateStatus(booking, next)}
                                  className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide transition disabled:opacity-50 ${
                                    next === 'cancelled'
                                      ? 'bg-rose-50 text-rose-700 hover:bg-rose-100'
                                      : 'bg-brand-50 text-brand-800 hover:bg-brand-100'
                                  }`}
                                >
                                  {titleCase(next)} <ArrowRight className="h-3 w-3" />
                                </button>
                              ))}
                            </div>
                          )}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            )}
          </div>
          <p className="mt-3 flex items-center gap-1.5 text-[11px] text-ink-900/45">
            <Clock3 className="h-3.5 w-3.5" />
            Allowed transitions enforce the booking lifecycle: pending → confirmed → in progress →
            completed, with cancellation from pending or confirmed.
          </p>
        </section>
      ) : (
        <section className="mt-4 rounded-3xl border border-ink-900/10 bg-white p-4 shadow-card sm:p-5">
          {users.length === 0 ? (
            <EmptyState
              icon={<Users className="h-5 w-5" />}
              title="No customers yet"
              description="Customer accounts will appear here after registration."
            />
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[520px] border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-ink-900/10 text-[10px] font-bold uppercase tracking-wide text-ink-900/40">
                    <th className="px-3 py-2">Name</th>
                    <th className="px-3 py-2">Email</th>
                    <th className="px-3 py-2">Phone</th>
                    <th className="px-3 py-2">Bookings</th>
                    <th className="px-3 py-2">Joined</th>
                  </tr>
                </thead>
                <tbody>
                  {users.map((account) => (
                    <tr key={account.id} className="border-b border-ink-900/5 last:border-0">
                      <td className="px-3 py-3 font-medium">{account.name}</td>
                      <td className="px-3 py-3 text-xs text-ink-900/60">{account.email}</td>
                      <td className="px-3 py-3 text-xs text-ink-900/60">
                        {account.phone ?? '—'}
                      </td>
                      <td className="px-3 py-3 text-xs">
                        <span className="rounded-full bg-ink-900/5 px-2 py-0.5 font-semibold">
                          {account.bookingCount ?? 0}
                        </span>
                      </td>
                      <td className="px-3 py-3 text-xs text-ink-900/50">
                        {new Date(account.createdAt).toLocaleDateString('en-IN')}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      )}
    </div>
  );
}

function StatCard({
  icon,
  label,
  value,
  hint,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  hint: string;
}) {
  return (
    <div className="rounded-3xl border border-ink-900/10 bg-white p-4 shadow-card">
      <div className="flex items-center justify-between">
        <span className="grid h-9 w-9 place-items-center rounded-2xl bg-brand-50 text-brand-700">
          {icon}
        </span>
      </div>
      <p className="mt-3 text-[10px] font-bold uppercase tracking-wide text-ink-900/40">{label}</p>
      <p className="font-display text-2xl font-semibold text-ink-900">{value}</p>
      <p className="mt-0.5 text-[11px] text-ink-900/45">{hint}</p>
    </div>
  );
}
