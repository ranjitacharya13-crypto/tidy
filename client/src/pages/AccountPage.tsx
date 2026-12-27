import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  CalendarCheck,
  Edit3,
  Mail,
  MapPin,
  Phone,
  Plus,
  ShieldCheck,
  Trash2,
  User as UserIcon,
} from 'lucide-react';
import { api, getErrorMessage } from '../lib/api';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import type { Address } from '../types';
import { initials } from '../lib/format';
import { AddressForm } from '../components/AddressForm';
import { Button, EmptyState, ErrorState, Modal, Skeleton } from '../components/ui';

export function AccountPage() {
  const { user } = useAuth();
  const { push } = useToast();
  const [addresses, setAddresses] = useState<Address[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [formOpen, setFormOpen] = useState(false);
  const [editing, setEditing] = useState<Address | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const loadAddresses = () => {
    setLoading(true);
    api
      .get<{ addresses: Address[] }>('/addresses')
      .then((response) => {
        setAddresses(response.data.addresses);
        setError(null);
      })
      .catch((requestError) => setError(getErrorMessage(requestError)))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    loadAddresses();
  }, []);

  const openAdd = () => {
    setEditing(null);
    setFormOpen(true);
  };

  const openEdit = (address: Address) => {
    setEditing(address);
    setFormOpen(true);
  };

  const handleSaved = () => {
    setFormOpen(false);
    setEditing(null);
    loadAddresses();
  };

  const remove = async (address: Address) => {
    setDeletingId(address.id);
    try {
      await api.delete(`/addresses/${address.id}`);
      push('Address removed', 'success');
      setAddresses((current) => current.filter((item) => item.id !== address.id));
    } catch (requestError) {
      push(getErrorMessage(requestError), 'error');
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <div className="container-page py-10">
      <div>
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-700">Your account</p>
        <h1 className="mt-1 font-display text-3xl font-semibold tracking-tight sm:text-4xl">
          Profile &amp; addresses
        </h1>
        <p className="mt-1.5 text-sm text-ink-900/55">
          Manage the addresses used for bookings and review your account details.
        </p>
      </div>

      <div className="mt-6 grid gap-4 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
        {/* Profile card */}
        <section className="rounded-3xl border border-ink-900/10 bg-white p-5 shadow-card">
          <div className="flex items-center gap-3">
            <span className="grid h-14 w-14 place-items-center rounded-2xl bg-brand-600 text-lg font-bold text-white">
              {user ? initials(user.name) : 'T'}
            </span>
            <div className="min-w-0">
              <h2 className="truncate font-display text-xl font-semibold">{user?.name}</h2>
              <p className="text-xs font-semibold uppercase tracking-wide text-brand-700">
                {user?.role}
              </p>
            </div>
          </div>

          <dl className="mt-5 space-y-3 text-sm">
            <div className="flex items-center gap-2">
              <Mail className="h-4 w-4 text-ink-900/40" />
              <div className="min-w-0">
                <dt className="text-[10px] font-bold uppercase tracking-wide text-ink-900/40">
                  Email
                </dt>
                <dd className="truncate text-ink-900">{user?.email}</dd>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Phone className="h-4 w-4 text-ink-900/40" />
              <div>
                <dt className="text-[10px] font-bold uppercase tracking-wide text-ink-900/40">
                  Phone
                </dt>
                <dd className="text-ink-900">{user?.phone ?? 'Not added'}</dd>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <UserIcon className="h-4 w-4 text-ink-900/40" />
              <div>
                <dt className="text-[10px] font-bold uppercase tracking-wide text-ink-900/40">
                  Account role
                </dt>
                <dd className="text-ink-900 capitalize">{user?.role}</dd>
              </div>
            </div>
          </dl>

          <div className="mt-5 grid gap-2">
            <Link to="/bookings">
              <Button variant="secondary" fullWidth size="sm">
                <CalendarCheck className="h-4 w-4" /> View my bookings
              </Button>
            </Link>
            {user?.role === 'admin' && (
              <Link to="/admin">
                <Button variant="primary" fullWidth size="sm">
                  <ShieldCheck className="h-4 w-4" /> Open admin dashboard
                </Button>
              </Link>
            )}
          </div>
        </section>

        {/* Addresses */}
        <section className="rounded-3xl border border-ink-900/10 bg-white p-5 shadow-card">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="font-display text-xl font-semibold">Saved addresses</h2>
              <p className="text-xs text-ink-900/50">
                {addresses.length} saved · used to fill service bookings
              </p>
            </div>
            <Button size="sm" onClick={openAdd}>
              <Plus className="h-4 w-4" /> Add address
            </Button>
          </div>

          <div className="mt-4">
            {loading ? (
              <div className="space-y-3">
                <Skeleton className="h-24" />
                <Skeleton className="h-24" />
              </div>
            ) : error ? (
              <ErrorState message={error} onRetry={loadAddresses} />
            ) : addresses.length === 0 ? (
              <EmptyState
                icon={<MapPin className="h-5 w-5" />}
                title="No addresses yet"
                description="Add your first address so bookings can be created faster."
                action={
                  <Button size="sm" onClick={openAdd}>
                    Add address
                  </Button>
                }
              />
            ) : (
              <div className="grid gap-3">
                {addresses.map((address) => (
                  <div
                    key={address.id}
                    className="rounded-2xl border border-ink-900/10 p-4 transition hover:border-brand-200"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="inline-flex items-center gap-1.5 text-sm font-semibold">
                            <MapPin className="h-3.5 w-3.5 text-coral" /> {address.label}
                          </span>
                          {address.isDefault && (
                            <span className="rounded-full bg-brand-50 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-brand-700">
                              Default
                            </span>
                          )}
                        </div>
                        <p className="mt-1 text-xs text-ink-900/60">
                          {address.line1}
                          {address.line2 ? `, ${address.line2}` : ''}, {address.city},{' '}
                          {address.state} {address.pincode}
                        </p>
                        <p className="mt-0.5 text-[11px] text-ink-900/45">
                          {address.contactName} · {address.phone}
                        </p>
                      </div>
                      <div className="flex shrink-0 gap-1">
                        <button
                          onClick={() => openEdit(address)}
                          className="grid h-8 w-8 place-items-center rounded-full border border-ink-900/10 text-ink-900/60 transition hover:border-brand-300 hover:text-brand-700"
                          aria-label={`Edit ${address.label} address`}
                        >
                          <Edit3 className="h-3.5 w-3.5" />
                        </button>
                        <button
                          onClick={() => remove(address)}
                          disabled={deletingId === address.id}
                          className="grid h-8 w-8 place-items-center rounded-full border border-ink-900/10 text-ink-900/60 transition hover:border-rose-300 hover:text-rose-600 disabled:opacity-50"
                          aria-label={`Delete ${address.label} address`}
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>
      </div>

      <Modal
        open={formOpen}
        onClose={() => {
          setFormOpen(false);
          setEditing(null);
        }}
        title={editing ? 'Edit address' : 'Add a new address'}
        description="Saved addresses are available when you book a service."
        width="max-w-xl"
      >
        <AddressForm
          key={editing?.id ?? 'new'}
          address={editing ?? undefined}
          onSaved={handleSaved}
          onCancel={() => {
            setFormOpen(false);
            setEditing(null);
          }}
        />
      </Modal>
    </div>
  );
}
