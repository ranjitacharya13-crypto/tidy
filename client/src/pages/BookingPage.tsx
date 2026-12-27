import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Link, useNavigate, useParams, useSearchParams } from 'react-router-dom';
import {
  AlertCircle,
  CalendarDays,
  Check,
  ChevronLeft,
  Clock3,
  CreditCard,
  MapPin,
  Navigation,
  Plus,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { api, getErrorMessage } from '../lib/api';
import { useToast } from '../context/ToastContext';
import type { Address, Service, SlotAvailability } from '../types';
import { formatCurrency, formatDuration, formatLongDate } from '../lib/format';
import { accentFor, categoryMetaFor } from '../lib/theme';
import { CategoryIcon } from '../components/CategoryIcon';
import { AddressForm } from '../components/AddressForm';
import { LocationDetector } from '../components/LocationDetector';
import { Button, ErrorState, Modal, Skeleton } from '../components/ui';
import { trackEvent } from '../components/Analytics';

interface AvailabilityResponse {
  date: string;
  capacity: number;
  slots: SlotAvailability[];
}

export function BookingPage() {
  const { slug = '' } = useParams();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { push } = useToast();

  const [service, setService] = useState<Service | null>(null);
  const [addresses, setAddresses] = useState<Address[]>([]);
  const [dates, setDates] = useState<string[]>([]);
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedSlot, setSelectedSlot] = useState('');
  const [slots, setSlots] = useState<SlotAvailability[]>([]);
  const [selectedPackageId, setSelectedPackageId] = useState('');
  const [selectedAddressId, setSelectedAddressId] = useState('');
  const [notes, setNotes] = useState('');
  const [loading, setLoading] = useState(true);
  const [slotsLoading, setSlotsLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [formError, setFormError] = useState<string | null>(null);
  const [addressModalOpen, setAddressModalOpen] = useState(false);
  const [locationModalOpen, setLocationModalOpen] = useState(false);

  const idempotencyKey = useRef(
    typeof crypto !== 'undefined' && 'randomUUID' in crypto
      ? crypto.randomUUID()
      : `booking-${Date.now()}-${Math.random().toString(36).slice(2)}`,
  );

  useEffect(() => {
    let active = true;
    setLoading(true);
    Promise.all([
      api.get<{ service: Service }>(`/services/${slug}`),
      api.get<{ addresses: Address[] }>('/addresses'),
      api.get<{ dates: string[] }>('/bookings/dates'),
    ])
      .then(([serviceResponse, addressResponse, dateResponse]) => {
        if (!active) return;
        const found = serviceResponse.data.service;
        setService(found);
        const requested = searchParams.get('package');
        const chosen =
          found.packages.find((item) => item.id === requested) ??
          found.packages.find((item) => item.popular) ??
          found.packages[0];
        setSelectedPackageId(chosen?.id ?? '');

        const addressList = addressResponse.data.addresses;
        setAddresses(addressList);
        setSelectedAddressId(
          addressList.find((item) => item.isDefault)?.id ?? addressList[0]?.id ?? '',
        );

        const dateList = dateResponse.data.dates;
        setDates(dateList);
        setSelectedDate(dateList[0] ?? '');
        setError(null);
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
    // Only run for the service slug; the package query is read once on mount.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [slug]);

  const loadAvailability = useCallback(
    async (date: string) => {
      if (!date) return;
      setSlotsLoading(true);
      try {
        const response = await api.get<AvailabilityResponse>('/bookings/availability', {
          params: { date },
        });
        setSlots(response.data.slots);
        setSelectedSlot((current) =>
          response.data.slots.some((slot) => slot.id === current && slot.available) ? current : '',
        );
      } catch (requestError) {
        push(getErrorMessage(requestError), 'error');
        setSlots([]);
      } finally {
        setSlotsLoading(false);
      }
    },
    [push],
  );

  useEffect(() => {
    if (selectedDate) {
      setSelectedSlot('');
      void loadAvailability(selectedDate);
    }
  }, [selectedDate, loadAvailability]);

  const selectedPackage = useMemo(
    () => service?.packages.find((item) => item.id === selectedPackageId),
    [service, selectedPackageId],
  );
  const selectedAddress = useMemo(
    () => addresses.find((item) => item.id === selectedAddressId),
    [addresses, selectedAddressId],
  );
  const meta = service ? categoryMetaFor(service.categorySlug) : null;
  const accent = accentFor(meta?.accent ?? 'mint');

  const submit = async () => {
    setFormError(null);
    if (!service || !selectedPackage) {
      setFormError('Choose a package to continue');
      return;
    }
    if (!selectedDate) {
      setFormError('Choose a service date');
      return;
    }
    if (!selectedSlot) {
      setFormError('Choose an available time slot');
      return;
    }
    if (!selectedAddressId) {
      setFormError('Add or choose a service address');
      return;
    }

    setSubmitting(true);
    try {
      const response = await api.post<{ booking: { id: string }; replayed: boolean }>('/bookings', {
        serviceId: service.id,
        packageId: selectedPackage.id,
        date: selectedDate,
        slot: selectedSlot,
        addressId: selectedAddressId,
        notes: notes.trim() || undefined,
        idempotencyKey: idempotencyKey.current,
      });
      push(
        response.data.replayed ? 'This booking was already created' : 'Booking confirmed',
        'success',
      );
      if (!response.data.replayed) {
        trackEvent('booking_confirmed', {
          service_slug: service.slug,
          package_name: selectedPackage.name,
          value: selectedPackage.price,
          currency: 'INR',
        });
      }
      navigate(`/bookings/${response.data.booking.id}`, { state: { justBooked: true } });
    } catch (requestError) {
      const message = getErrorMessage(requestError);
      setFormError(message);
      push(message, 'error');
      if (message.toLowerCase().includes('slot')) {
        void loadAvailability(selectedDate);
      }
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="container-page py-10">
        <div className="grid gap-6 lg:grid-cols-[1.5fr_0.9fr]">
          <div className="space-y-4">
            <Skeleton className="h-24" />
            <Skeleton className="h-48" />
            <Skeleton className="h-56" />
          </div>
          <Skeleton className="h-80" />
        </div>
      </div>
    );
  }

  if (error || !service || !meta) {
    return (
      <div className="container-page py-16">
        <ErrorState message={error ?? 'Service not found'} />
        <div className="mt-4 text-center">
          <Button variant="secondary" onClick={() => navigate('/services')}>
            Browse services
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="container-page py-8">
      <button
        onClick={() => navigate(-1)}
        className="inline-flex items-center gap-1 text-xs font-semibold text-ink-900/55 hover:text-ink-900"
      >
        <ChevronLeft className="h-3.5 w-3.5" /> Back
      </button>

      <div className="mt-3 flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-700">
            Booking · step 2 and 3
          </p>
          <h1 className="mt-1 font-display text-3xl font-semibold tracking-tight">
            Pick a date, slot and address
          </h1>
          <p className="mt-1 text-sm text-ink-900/55">
            Availability is checked live, so you won&apos;t pick a slot that just filled up.
          </p>
        </div>
        <Link
          to={`/service/${service.slug}`}
          className="rounded-full border border-ink-900/10 bg-white px-4 py-2 text-xs font-semibold text-ink-800 transition hover:border-brand-300"
        >
          Change package
        </Link>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-[1.5fr_0.9fr] lg:items-start">
        <div className="space-y-4">
          {/* Service summary */}
          <div className="flex items-center gap-3 rounded-3xl border border-ink-900/10 bg-white p-4 shadow-card">
            <span
              className={`grid h-12 w-12 place-items-center rounded-2xl ${accent.icon}`}
            >
              <CategoryIcon name={meta.icon} className="h-6 w-6" />
            </span>
            <div className="min-w-0 flex-1">
              <p className="truncate font-display text-lg font-semibold">{service.name}</p>
              <p className="text-xs text-ink-900/55">
                {selectedPackage?.name} ·{' '}
                {formatDuration(selectedPackage?.durationMins ?? service.durationMins)}
              </p>
            </div>
            <p className="text-lg font-bold">{formatCurrency(selectedPackage?.price ?? service.basePrice)}</p>
          </div>

          {/* Date */}
          <section className="rounded-3xl border border-ink-900/10 bg-white p-5 shadow-card">
            <div className="flex items-center gap-2">
              <span className="grid h-7 w-7 place-items-center rounded-full bg-brand-600 text-xs font-bold text-white">
                1
              </span>
              <h2 className="font-display text-lg font-semibold">Choose a date</h2>
            </div>
            <div className="mt-3 flex gap-2 overflow-x-auto pb-1 no-scrollbar">
              {dates.map((date) => {
                const parsed = new Date(`${date}T00:00:00`);
                const active = date === selectedDate;
                return (
                  <button
                    key={date}
                    onClick={() => setSelectedDate(date)}
                    className={`flex min-w-[72px] shrink-0 flex-col items-center rounded-2xl border px-3 py-2.5 transition ${
                      active
                        ? 'border-brand-600 bg-brand-600 text-white'
                        : 'border-ink-900/10 bg-white text-ink-900 hover:border-brand-300'
                    }`}
                  >
                    <span className={`text-[10px] font-semibold uppercase ${active ? 'text-white/70' : 'text-ink-900/45'}`}>
                      {parsed.toLocaleDateString('en-IN', { weekday: 'short' })}
                    </span>
                    <span className="text-lg font-bold leading-tight">{parsed.getDate()}</span>
                    <span className={`text-[10px] ${active ? 'text-white/75' : 'text-ink-900/45'}`}>
                      {parsed.toLocaleDateString('en-IN', { month: 'short' })}
                    </span>
                  </button>
                );
              })}
            </div>
            {selectedDate && (
              <p className="mt-2 text-xs text-ink-900/50">{formatLongDate(selectedDate)}</p>
            )}
          </section>

          {/* Slot */}
          <section className="rounded-3xl border border-ink-900/10 bg-white p-5 shadow-card">
            <div className="flex items-center gap-2">
              <span className="grid h-7 w-7 place-items-center rounded-full bg-brand-600 text-xs font-bold text-white">
                2
              </span>
              <h2 className="font-display text-lg font-semibold">Choose a time slot</h2>
            </div>
            {slotsLoading ? (
              <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3">
                {Array.from({ length: 6 }).map((_, index) => (
                  <Skeleton key={index} className="h-14" />
                ))}
              </div>
            ) : (
              <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3">
                {slots.map((slot) => {
                  const active = slot.id === selectedSlot;
                  return (
                    <button
                      key={slot.id}
                      disabled={!slot.available}
                      onClick={() => setSelectedSlot(slot.id)}
                      className={`rounded-2xl border px-3 py-2.5 text-left text-xs transition ${
                        active
                          ? 'border-brand-600 bg-brand-50 ring-2 ring-brand-500/20'
                          : slot.available
                            ? 'border-ink-900/10 bg-white hover:border-brand-300'
                            : 'cursor-not-allowed border-ink-900/5 bg-ink-900/[0.03] text-ink-900/30'
                      }`}
                    >
                      <span className="block font-semibold">{slot.label}</span>
                      <span className="mt-0.5 block text-[10px]">
                        {slot.available ? `${slot.remaining} of 3 slots left` : 'Fully booked'}
                      </span>
                    </button>
                  );
                })}
              </div>
            )}
            <p className="mt-3 flex items-center gap-1.5 text-[11px] text-ink-900/45">
              <Clock3 className="h-3.5 w-3.5" /> Each slot has capacity for 3 demo bookings.
            </p>
          </section>

          {/* Address */}
          <section className="rounded-3xl border border-ink-900/10 bg-white p-5 shadow-card">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="grid h-7 w-7 place-items-center rounded-full bg-brand-600 text-xs font-bold text-white">
                  3
                </span>
                <h2 className="font-display text-lg font-semibold">Service address</h2>
              </div>
              <div className="flex gap-2">
                <Button variant="secondary" size="sm" onClick={() => setLocationModalOpen(true)}>
                  <Navigation className="h-3.5 w-3.5" /> Detect location
                </Button>
                <Button variant="secondary" size="sm" onClick={() => setAddressModalOpen(true)}>
                  <Plus className="h-3.5 w-3.5" /> Add address
                </Button>
              </div>
            </div>

            {addresses.length === 0 ? (
              <div className="mt-4 rounded-2xl border border-dashed border-ink-900/20 bg-cream/60 p-5 text-center">
                <MapPin className="mx-auto h-5 w-5 text-ink-900/35" />
                <p className="mt-2 text-sm font-semibold">No saved addresses yet</p>
                <p className="mt-1 text-xs text-ink-900/50">
                  Add an address to continue with this booking.
                </p>
                <Button size="sm" className="mt-3" onClick={() => setAddressModalOpen(true)}>
                  Add your address
                </Button>
              </div>
            ) : (
              <div className="mt-3 grid gap-2">
                {addresses.map((address) => {
                  const active = address.id === selectedAddressId;
                  return (
                    <button
                      key={address.id}
                      onClick={() => setSelectedAddressId(address.id)}
                      className={`flex items-start gap-3 rounded-2xl border p-3.5 text-left transition ${
                        active
                          ? 'border-brand-500 bg-brand-50/60 ring-2 ring-brand-500/15'
                          : 'border-ink-900/10 hover:border-brand-300'
                      }`}
                    >
                      <span
                        className={`mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full border ${
                          active ? 'border-brand-600 bg-brand-600 text-white' : 'border-ink-900/25'
                        }`}
                      >
                        {active && <Check className="h-3 w-3" />}
                      </span>
                      <span>
                        <span className="flex items-center gap-2 text-sm font-semibold">
                          {address.label}
                          {address.isDefault && (
                            <span className="rounded-full bg-ink-900/5 px-2 py-0.5 text-[10px] font-bold uppercase text-ink-900/55">
                              Default
                            </span>
                          )}
                        </span>
                        <span className="mt-0.5 block text-xs text-ink-900/55">
                          {address.line1}
                          {address.line2 ? `, ${address.line2}` : ''}, {address.city}, {address.state}{' '}
                          {address.pincode}
                        </span>
                        <span className="mt-0.5 block text-[11px] text-ink-900/40">
                          {address.contactName} · {address.phone}
                        </span>
                      </span>
                    </button>
                  );
                })}
              </div>
            )}
            <Link
              to="/account"
              className="mt-3 inline-block text-[11px] font-semibold text-brand-700 hover:text-brand-800"
            >
              Manage addresses in your account
            </Link>
          </section>

          {/* Notes */}
          <section className="rounded-3xl border border-ink-900/10 bg-white p-5 shadow-card">
            <h2 className="font-display text-lg font-semibold">Anything we should know?</h2>
            <p className="mt-1 text-xs text-ink-900/50">
              Optional notes for the visit, such as gate codes or pets at home.
            </p>
            <textarea
              value={notes}
              onChange={(event) => setNotes(event.target.value)}
              maxLength={500}
              rows={3}
              placeholder="e.g. Call on arrival, second floor, lift available"
              className="input-base mt-3 resize-none"
            />
            <p className="mt-1 text-right text-[10px] text-ink-900/35">{notes.length}/500</p>
          </section>
        </div>

        {/* Summary */}
        <aside className="lg:sticky lg:top-24">
          <div className="rounded-3xl border border-ink-900/10 bg-white p-5 shadow-card">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-ink-900/45">
              Booking summary
            </p>
            <div className="mt-3 space-y-2.5 text-sm">
              <div className="flex justify-between gap-3">
                <span className="text-ink-900/55">Service</span>
                <span className="text-right font-semibold">{service.name}</span>
              </div>
              <div className="flex justify-between gap-3">
                <span className="text-ink-900/55">Package</span>
                <span className="text-right font-semibold">{selectedPackage?.name}</span>
              </div>
              <div className="flex justify-between gap-3">
                <span className="text-ink-900/55">Date</span>
                <span className="text-right font-semibold">
                  {selectedDate ? formatLongDate(selectedDate) : 'Not selected'}
                </span>
              </div>
              <div className="flex justify-between gap-3">
                <span className="text-ink-900/55">Slot</span>
                <span className="text-right font-semibold">
                  {slots.find((slot) => slot.id === selectedSlot)?.label ?? 'Not selected'}
                </span>
              </div>
              <div className="flex justify-between gap-3">
                <span className="text-ink-900/55">Address</span>
                <span className="text-right font-semibold">
                  {selectedAddress ? selectedAddress.label : 'Not selected'}
                </span>
              </div>
            </div>
            <div className="my-4 h-px bg-ink-900/10" />
            <div className="flex items-baseline justify-between">
              <span className="text-sm font-semibold">Total</span>
              <span className="font-display text-3xl font-semibold">
                {formatCurrency(selectedPackage?.price ?? service.basePrice)}
              </span>
            </div>
            <p className="mt-1 text-right text-[10px] text-ink-900/40">All taxes included · demo pricing</p>

            <Button fullWidth className="mt-4" loading={submitting} onClick={submit}>
              Confirm booking
            </Button>
            {formError && (
              <p className="mt-2 flex items-start gap-1.5 rounded-xl bg-rose-50 px-3 py-2 text-xs font-medium text-rose-700">
                <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" /> {formError}
              </p>
            )}

            <div className="mt-4 space-y-2 text-[11px] text-ink-900/50">
              <p className="flex items-center gap-1.5">
                <ShieldCheck className="h-3.5 w-3.5 text-brand-600" /> Cancel before the visit starts
              </p>
              <p className="flex items-center gap-1.5">
                <CreditCard className="h-3.5 w-3.5 text-brand-600" /> Pay after the service
              </p>
              <p className="flex items-center gap-1.5">
                <CalendarDays className="h-3.5 w-3.5 text-brand-600" /> Status tracked in your account
              </p>
            </div>
          </div>

          <div className="mt-3 flex items-start gap-2 rounded-2xl border border-brand-200 bg-brand-50 px-4 py-3 text-[11px] text-brand-900">
            <Sparkles className="mt-0.5 h-3.5 w-3.5 shrink-0" />
            Demo booking. No payment is collected and no real professional is assigned.
          </div>
        </aside>
      </div>

      <Modal
        open={addressModalOpen}
        onClose={() => setAddressModalOpen(false)}
        title="Add a service address"
        description="This address is saved to your account for future bookings."
        width="max-w-xl"
      >
        <AddressForm
          onCancel={() => setAddressModalOpen(false)}
          onSaved={(saved) => {
            setAddresses((current) => {
              const next = saved.isDefault
                ? current.map((item) => ({ ...item, isDefault: false }))
                : current;
              return [...next, saved];
            });
            setSelectedAddressId(saved.id);
            setAddressModalOpen(false);
          }}
        />
      </Modal>

      <Modal
        open={locationModalOpen}
        onClose={() => setLocationModalOpen(false)}
        title="Detect Your Location"
        description="Use GPS for precise location or IP for approximate location."
        width="max-w-xl"
      >
        <LocationDetector
          onAddressConfirmed={(saved) => {
            setAddresses((current) => {
              const next = saved.isDefault
                ? current.map((item) => ({ ...item, isDefault: false }))
                : current;
              return [...next, saved];
            });
            setSelectedAddressId(saved.id);
            setLocationModalOpen(false);
          }}
          onClose={() => setLocationModalOpen(false)}
          initialLabel="Service Location"
        />
      </Modal>
    </div>
  );
}
