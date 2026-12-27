import { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  CalendarDays,
  Check,
  ChevronRight,
  Clock3,
  Info,
  ShieldCheck,
  Sparkles,
  Star,
  X,
} from 'lucide-react';
import { api, getErrorMessage } from '../lib/api';
import type { Category, Service } from '../types';
import { accentFor, categoryMetaFor } from '../lib/theme';
import { formatCurrency, formatDuration } from '../lib/format';
import { CategoryIcon } from '../components/CategoryIcon';
import { ServiceCard } from '../components/ServiceCard';
import { Button, ErrorState, Skeleton } from '../components/ui';

export function ServiceDetailPage() {
  const { slug = '' } = useParams();
  const navigate = useNavigate();
  const [service, setService] = useState<Service | null>(null);
  const [related, setRelated] = useState<Service[]>([]);
  const [category, setCategory] = useState<Category | null>(null);
  const [selectedPackageId, setSelectedPackageId] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    setLoading(true);
    api
      .get<{ service: Service; related: Service[] }>(`/services/${slug}`)
      .then(async (response) => {
        if (!active) return;
        const found = response.data.service;
        setService(found);
        setRelated(response.data.related);
        setSelectedPackageId(
          found.packages.find((item) => item.popular)?.id ?? found.packages[0]?.id ?? '',
        );
        setError(null);
        try {
          const categoryResponse = await api.get<{ category: Category }>(
            `/categories/${found.categorySlug}`,
          );
          if (active) setCategory(categoryResponse.data.category);
        } catch {
          // fall back to the static metadata map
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
  }, [slug]);

  const selectedPackage = useMemo(
    () => service?.packages.find((item) => item.id === selectedPackageId) ?? service?.packages[0],
    [service, selectedPackageId],
  );

  if (loading) {
    return (
      <div className="container-page py-10">
        <div className="grid gap-6 lg:grid-cols-[1.6fr_0.9fr]">
          <Skeleton className="h-72" />
          <Skeleton className="h-72" />
        </div>
        <Skeleton className="mt-6 h-64" />
      </div>
    );
  }

  if (error || !service) {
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

  const meta = categoryMetaFor(service.categorySlug);
  const accent = accentFor(category?.accent ?? meta.accent);
  const categoryName = category?.name ?? 'Service';
  const price = selectedPackage?.price ?? service.basePrice;

  const goToBooking = () => {
    navigate(`/service/${service.slug}/book?package=${selectedPackage?.id ?? ''}`);
  };

  return (
    <div className="container-page py-8">
      <nav className="flex flex-wrap items-center gap-1.5 text-xs font-medium text-ink-900/50">
        <Link to="/" className="hover:text-ink-900">
          Home
        </Link>
        <ChevronRight className="h-3 w-3" />
        <Link to="/services" className="hover:text-ink-900">
          Services
        </Link>
        <ChevronRight className="h-3 w-3" />
        <Link to={`/category/${service.categorySlug}`} className="hover:text-ink-900">
          {categoryName}
        </Link>
        <ChevronRight className="h-3 w-3" />
        <span className="text-ink-900">{service.name}</span>
      </nav>

      <div className="mt-4 grid gap-6 lg:grid-cols-[1.6fr_0.9fr] lg:items-start">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            className={`relative overflow-hidden rounded-[2rem] border border-ink-900/10 bg-gradient-to-br ${accent.gradient} p-6 sm:p-8`}
          >
            <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-white/40 blur-2xl" />
            <div className="relative">
              <div className="flex flex-wrap items-center gap-2">
                {service.badge && (
                  <span className="rounded-full bg-ink-900 px-3 py-1 text-[10px] font-bold uppercase tracking-wide text-cream">
                    {service.badge}
                  </span>
                )}
                <span className="chip">
                  <CategoryIcon name={meta.icon} className="h-3.5 w-3.5" /> {categoryName}
                </span>
              </div>
              <h1 className="mt-3 max-w-2xl font-display text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
                {service.name}
              </h1>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-ink-900/65">
                {service.summary}
              </p>
              <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-semibold text-ink-900/70">
                <span className="inline-flex items-center gap-1">
                  <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
                  {service.rating.toFixed(1)}
                  <span className="font-normal text-ink-900/45">
                    ({service.reviewCount.toLocaleString('en-IN')} demo reviews)
                  </span>
                </span>
                <span className="inline-flex items-center gap-1">
                  <Clock3 className="h-4 w-4" /> {formatDuration(service.durationMins)}
                </span>
                <span className="inline-flex items-center gap-1">
                  <ShieldCheck className="h-4 w-4" /> Cancel before the visit starts
                </span>
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                {service.highlights.map((highlight) => (
                  <span key={highlight} className="chip bg-white/70">
                    <Check className="h-3.5 w-3.5 text-brand-700" /> {highlight}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>

          <section className="mt-6 rounded-3xl border border-ink-900/10 bg-white p-6 shadow-card">
            <h2 className="font-display text-xl font-semibold">About this service</h2>
            <p className="mt-2 text-sm leading-relaxed text-ink-900/65">{service.description}</p>

            <div className="mt-6 grid gap-5 sm:grid-cols-2">
              <div className="rounded-2xl bg-emerald-50/70 p-4">
                <h3 className="text-xs font-bold uppercase tracking-wide text-emerald-800">
                  What&apos;s included
                </h3>
                <ul className="mt-2.5 space-y-2">
                  {service.includes.map((item) => (
                    <li key={item} className="flex gap-2 text-xs text-emerald-900/80">
                      <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="rounded-2xl bg-rose-50/70 p-4">
                <h3 className="text-xs font-bold uppercase tracking-wide text-rose-800">
                  Not included
                </h3>
                <ul className="mt-2.5 space-y-2">
                  {service.excludes.map((item) => (
                    <li key={item} className="flex gap-2 text-xs text-rose-900/80">
                      <X className="mt-0.5 h-3.5 w-3.5 shrink-0 text-rose-500" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>

          <section className="mt-6 rounded-3xl border border-ink-900/10 bg-white p-6 shadow-card">
            <div className="flex items-center justify-between gap-3">
              <h2 className="font-display text-xl font-semibold">Choose a package</h2>
              <span className="chip">Step 1 of 3</span>
            </div>
            <div className="mt-4 grid gap-3">
              {service.packages.map((item) => {
                const selected = item.id === selectedPackage?.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => setSelectedPackageId(item.id)}
                    className={`flex w-full items-start justify-between gap-4 rounded-2xl border p-4 text-left transition ${
                      selected
                        ? 'border-brand-500 bg-brand-50/60 ring-2 ring-brand-500/20'
                        : 'border-ink-900/10 hover:border-brand-300 hover:bg-brand-50/20'
                    }`}
                  >
                    <span className="flex items-start gap-3">
                      <span
                        className={`mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full border ${
                          selected
                            ? 'border-brand-600 bg-brand-600 text-white'
                            : 'border-ink-900/25 bg-white'
                        }`}
                      >
                        {selected && <Check className="h-3 w-3" />}
                      </span>
                      <span>
                        <span className="flex flex-wrap items-center gap-2">
                          <span className="text-sm font-bold text-ink-900">{item.name}</span>
                          {item.popular && (
                            <span className="rounded-full bg-coral/10 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-coral">
                              Popular
                            </span>
                          )}
                        </span>
                        {item.description && (
                          <span className="mt-0.5 block text-xs text-ink-900/55">
                            {item.description}
                          </span>
                        )}
                        <span className="mt-1 inline-flex items-center gap-1 text-[11px] text-ink-900/45">
                          <Clock3 className="h-3 w-3" /> {formatDuration(item.durationMins)}
                        </span>
                      </span>
                    </span>
                    <span className="shrink-0 text-sm font-bold">{formatCurrency(item.price)}</span>
                  </button>
                );
              })}
            </div>
          </section>

          {related.length > 0 && (
            <section className="mt-8">
              <h2 className="font-display text-2xl font-semibold">You might also need</h2>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                {related.slice(0, 4).map((item, index) => (
                  <ServiceCard key={item.id} service={item} category={category ?? undefined} index={index} />
                ))}
              </div>
            </section>
          )}
        </div>

        <aside className="lg:sticky lg:top-24">
          <div className="rounded-3xl border border-ink-900/10 bg-white p-5 shadow-card">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-ink-900/45">
              Your selection
            </p>
            <div className="mt-2 flex items-baseline gap-2">
              <span className="font-display text-3xl font-semibold">{formatCurrency(price)}</span>
              <span className="text-xs text-ink-900/45">incl. all fees</span>
            </div>
            <div className="mt-4 space-y-2 rounded-2xl bg-cream p-3 text-xs">
              <div className="flex justify-between gap-3">
                <span className="text-ink-900/55">Package</span>
                <span className="text-right font-semibold">{selectedPackage?.name}</span>
              </div>
              <div className="flex justify-between gap-3">
                <span className="text-ink-900/55">Duration</span>
                <span className="font-semibold">
                  {formatDuration(selectedPackage?.durationMins ?? service.durationMins)}
                </span>
              </div>
              <div className="flex justify-between gap-3">
                <span className="text-ink-900/55">Payment</span>
                <span className="font-semibold">Pay after service</span>
              </div>
            </div>
            <Button fullWidth className="mt-4" onClick={goToBooking}>
              Continue to booking <ArrowRight className="h-4 w-4" />
            </Button>
            <p className="mt-3 flex items-start gap-1.5 text-[11px] leading-relaxed text-ink-900/45">
              <Info className="mt-0.5 h-3.5 w-3.5 shrink-0" />
              You&apos;ll pick a date, time slot and address on the next step.
            </p>
          </div>

          <div className="mt-3 rounded-3xl border border-ink-900/10 bg-ink-950 p-5 text-cream">
            <div className="flex items-center gap-2 text-sm font-semibold">
              <CalendarDays className="h-4 w-4 text-brand-300" /> Flexible scheduling
            </div>
            <p className="mt-1.5 text-xs leading-relaxed text-cream/60">
              Choose from six two-hour slots a day, up to 14 days ahead. Availability is checked
              against live bookings.
            </p>
            <div className="mt-3 flex items-center gap-2 text-xs font-semibold text-brand-300">
              <Sparkles className="h-3.5 w-3.5" /> Seeded demo catalogue
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
