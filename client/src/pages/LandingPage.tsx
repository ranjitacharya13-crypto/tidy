import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Check,
  ChevronDown,
  ChevronUp,
  Clock3,
  Instagram,
  Phone,
  ShieldCheck,
  Sparkles,
  Wrench,
} from 'lucide-react';
import { CategoryIcon } from '../components/CategoryIcon';
import { RealWorkShowcase } from '../components/RealWorkShowcase';
import { TidyLogo } from '../components/TidyLogo';
import { WhatsAppFloat } from '../components/WhatsAppFloat';
import { CATEGORIES, SERVICES, type SnapshotService } from '../data/catalog';
import { accentFor } from '../lib/theme';

const INSTAGRAM_URL = 'https://www.instagram.com/tidycompany_cbe/';

/**
 * Standalone informational landing page for Tidy Company (/landing).
 *
 * Intentionally separated from Sign in / Get started, booking flows, and
 * location tracking. Explains every service category and service offering in
 * detail alongside real before-and-after photos and cleaning reels.
 */

const processSteps = [
  {
    icon: Phone,
    title: 'Share your space',
    body: 'Call or message us with what needs cleaning — home, tank, or commercial.',
  },
  {
    icon: Wrench,
    title: 'Clear scope',
    body: 'Review exactly what is covered before work begins.',
  },
  {
    icon: ShieldCheck,
    title: 'Quality service',
    body: 'Our trained team cleans thoroughly and checks the result with you.',
  },
];

function formatDurationRange(service: SnapshotService): string | null {
  if (!service.packages.length) return null;
  const mins = service.packages.map((pkg) => pkg.durationMins);
  const min = Math.min(...mins);
  const max = Math.max(...mins);
  const fmt = (m: number) => {
    if (m < 60) return `${m} mins`;
    const h = Math.floor(m / 60);
    const rem = m % 60;
    return rem ? `${h}h ${rem}m` : `${h} hr${h > 1 ? 's' : ''}`;
  };
  return min === max ? fmt(min) : `${fmt(min)} – ${fmt(max)}`;
}

function ServiceExplainerCard({ service }: { service: SnapshotService }) {
  const [expanded, setExpanded] = useState(false);
  const duration = formatDurationRange(service);

  return (
    <article className="flex h-full flex-col rounded-[1.5rem] border border-white/80 bg-white/80 p-5 shadow-card transition hover:-translate-y-0.5">
      <div className="flex items-start justify-between gap-3">
        <div>
          {service.badge && (
            <span className="mb-2 inline-flex rounded-full bg-brand-100 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-brand-800">
              {service.badge}
            </span>
          )}
          <h4 className="font-display text-lg font-semibold leading-snug text-ink-900">
            {service.name}
          </h4>
        </div>
        {duration && (
          <span className="inline-flex shrink-0 items-center gap-1 rounded-full border border-ink-900/10 bg-cream/70 px-2.5 py-1 text-[11px] font-semibold text-ink-800">
            <Clock3 className="h-3 w-3 text-brand-700" />
            {duration}
          </span>
        )}
      </div>

      <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-ink-900/65">
        {service.summary}
      </p>

      {expanded && service.description && (
        <p className="mt-2 text-xs leading-relaxed text-ink-900/60">
          {service.description}
        </p>
      )}

      {service.includes.length > 0 && (
        <div className="mt-3">
          <ul className="space-y-1">
            {(expanded ? service.includes : service.includes.slice(0, 3)).map((item) => (
              <li key={item} className="flex items-start gap-2 text-xs text-ink-900/75">
                <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand-600" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {expanded && service.excludes.length > 0 && (
        <div className="mt-3 rounded-xl bg-cream/70 p-3">
          <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-ink-900/50">
            Not covered
          </p>
          <ul className="mt-1 space-y-1 text-[11px] text-ink-900/60">
            {service.excludes.map((item) => (
              <li key={item}>• {item}</li>
            ))}
          </ul>
        </div>
      )}

      {(service.includes.length > 3 || service.excludes.length > 0 || service.description) && (
        <button
          type="button"
          onClick={() => setExpanded((prev) => !prev)}
          className="mt-3 inline-flex w-fit items-center gap-1 text-xs font-semibold text-brand-700 transition hover:text-brand-800"
        >
          {expanded ? (
            <>
              Less <ChevronUp className="h-3.5 w-3.5" />
            </>
          ) : (
            <>
              Details <ChevronDown className="h-3.5 w-3.5" />
            </>
          )}
        </button>
      )}
    </article>
  );
}

export function LandingPage() {
  const [activeCategory, setActiveCategory] = useState<string>('all');

  const groupedServices = useMemo(() => {
    const visibleCategories =
      activeCategory === 'all'
        ? CATEGORIES
        : CATEGORIES.filter((cat) => cat.slug === activeCategory);

    return visibleCategories
      .map((category) => ({
        category,
        services: SERVICES.filter((service) => service.categorySlug === category.slug),
      }))
      .filter((group) => group.services.length > 0);
  }, [activeCategory]);

  return (
    <div id="landing-top" className="min-h-screen overflow-x-clip">
      {/* Standalone informational header — no sign-in, no get-started, no location tracking */}
      <header className="sticky top-0 z-40 px-3 pt-3 sm:px-4">
        <div className="container-page">
          <div className="flex h-[4.25rem] items-center gap-2 rounded-[1.5rem] border border-white/70 bg-white/75 px-3 shadow-[0_10px_40px_-20px_rgba(8,23,19,0.35)] backdrop-blur-2xl sm:gap-3 sm:px-4">
            <a
              href="#landing-top"
              aria-label="Tidy Company home"
              className="flex min-w-0 shrink items-center gap-2 sm:gap-2.5"
            >
              <TidyLogo variant="mark" imgClassName="h-9 w-auto shrink-0 sm:h-11" />
              <div className="min-w-0 leading-none">
                <span className="block truncate font-display text-sm font-bold tracking-tight text-[#1b5e2e] sm:text-lg">
                  TIDY COMPANY
                </span>
                <span className="mt-0.5 hidden text-[10px] font-semibold uppercase tracking-[0.18em] text-ink-900/50 sm:block">
                  Cleaning Services
                </span>
              </div>
            </a>

            <nav className="ml-auto hidden items-center gap-1 md:flex">
              <a
                href="#landing-services"
                className="rounded-full px-3.5 py-2 text-sm font-medium text-ink-900/70 transition hover:bg-white/80 hover:text-ink-900"
              >
                All Services
              </a>
              <a
                href="#landing-work"
                className="rounded-full px-3.5 py-2 text-sm font-medium text-ink-900/70 transition hover:bg-white/80 hover:text-ink-900"
              >
                Real Results
              </a>
              <a
                href="#landing-how"
                className="rounded-full px-3.5 py-2 text-sm font-medium text-ink-900/70 transition hover:bg-white/80 hover:text-ink-900"
              >
                How We Work
              </a>
            </nav>

            <div className="ml-auto flex shrink-0 items-center gap-2 md:ml-2">
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Tidy Company on Instagram"
                title="Instagram (@tidycompany_cbe)"
                className="grid h-9 w-9 place-items-center rounded-full border border-pink-200/80 bg-gradient-to-tr from-[#f58529] via-[#dd2a7b] to-[#8134af] text-white shadow-sm transition hover:scale-105 hover:shadow-md"
              >
                <Instagram className="h-4 w-4" />
              </a>
              <a
                href="tel:+919600959453"
                aria-label="Call Tidy Company at +91 96009 59453"
                title="Call +91 96009 59453"
                className="grid h-9 w-9 place-items-center rounded-full bg-ink-900 text-cream shadow-sm transition hover:scale-105 hover:bg-ink-800 hover:shadow-md"
              >
                <Phone className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="pointer-events-none absolute -right-28 -top-12 h-[28rem] w-[28rem] rounded-full bg-brand-200/45 blur-3xl" />
        <div className="pointer-events-none absolute -left-24 top-32 h-80 w-80 rounded-full bg-amber-100/80 blur-3xl" />
        <div className="pointer-events-none absolute bottom-0 left-1/3 h-64 w-64 rounded-full bg-emerald-100/50 blur-3xl" />

        <div className="container-page relative grid gap-12 py-12 lg:grid-cols-[1.08fr_0.92fr] lg:items-center lg:py-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-brand-200/90 bg-white/80 px-3.5 py-1.5 text-xs font-semibold text-brand-800 shadow-sm backdrop-blur">
              <Sparkles className="h-3.5 w-3.5 text-brand-600" />
              <span>The Art of Tidiness · Tidy Company</span>
            </div>

            <h1 className="mt-6 font-display text-4xl font-semibold leading-[1.03] tracking-tight text-balance text-ink-900 sm:text-5xl lg:text-[3.75rem]">
              We care, we serve,
              <br />
              <span className="bg-gradient-to-r from-brand-700 via-brand-600 to-emerald-600 bg-clip-text italic text-transparent">
                we shine.
              </span>
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-ink-900/65">
              With our services we redefine your living and working spaces into a pristine living
              experience.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#landing-services"
                className="inline-flex h-12 items-center gap-2 rounded-full bg-ink-900 px-7 text-sm font-semibold text-cream shadow-lift transition hover:-translate-y-0.5 hover:bg-ink-800"
              >
                Explore All Services
              </a>
              <a
                href="#landing-work"
                className="inline-flex h-12 items-center gap-2 rounded-full border border-ink-900/15 bg-white/85 px-6 text-sm font-semibold text-ink-900 shadow-sm backdrop-blur transition hover:border-brand-300 hover:bg-white"
              >
                Before &amp; After Gallery
              </a>
              <a
                href="tel:+919600959453"
                className="inline-flex h-12 items-center gap-2 rounded-full border border-brand-200 bg-brand-50/90 px-5 text-sm font-semibold text-brand-800 transition hover:bg-brand-100"
              >
                <Phone className="h-4 w-4" /> Call Us
              </a>
            </div>

            <div className="mt-9 grid max-w-lg grid-cols-3 gap-2 sm:gap-3">
              <div className="rounded-2xl border border-white/80 bg-white/70 px-2.5 py-2.5 text-center shadow-soft backdrop-blur sm:px-4 sm:py-3 sm:text-left">
                <p className="font-display text-xl font-semibold text-ink-900 sm:text-2xl">
                  {CATEGORIES.length}
                </p>
                <p className="mt-0.5 text-[10px] font-medium text-ink-900/55 sm:text-[11px]">
                  Categories
                </p>
              </div>
              <div className="rounded-2xl border border-white/80 bg-white/70 px-2.5 py-2.5 text-center shadow-soft backdrop-blur sm:px-4 sm:py-3 sm:text-left">
                <p className="font-display text-xl font-semibold text-ink-900 sm:text-2xl">
                  {SERVICES.length}+
                </p>
                <p className="mt-0.5 text-[10px] font-medium text-ink-900/55 sm:text-[11px]">
                  Services
                </p>
              </div>
              <div className="rounded-2xl border border-white/80 bg-white/70 px-2.5 py-2.5 text-center shadow-soft backdrop-blur sm:px-4 sm:py-3 sm:text-left">
                <p className="font-display text-xl font-semibold text-ink-900 sm:text-2xl">100%</p>
                <p className="mt-0.5 text-[10px] font-medium text-ink-900/55 sm:text-[11px]">
                  Clear scope
                </p>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-medium text-ink-900/60">
              <span className="inline-flex items-center gap-1.5">
                <Check className="h-4 w-4 text-brand-600" /> Home &amp; commercial spaces
              </span>
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="h-4 w-4 text-brand-600" /> Full checklist transparency
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Sparkles className="h-4 w-4 text-brand-600" /> Real project results
              </span>
            </div>
          </motion.div>

          {/* Visual Showcase Stack */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.55, delay: 0.08 }}
            className="relative mx-auto w-full max-w-lg pb-8"
          >
            <div className="glass-panel relative overflow-hidden rounded-[2.25rem] p-3.5 shadow-lift">
              <div className="relative overflow-hidden rounded-[1.75rem] bg-ink-950">
                <img
                  src="/assets/showcase/tank-makeover.jpg"
                  alt="Water tank deep cleaning before and after makeover by Tidy Company"
                  className="aspect-[16/10] w-full object-cover"
                />
                <span className="absolute left-3 top-3 rounded-full bg-ink-950/70 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-white backdrop-blur-sm">
                  Real makeover
                </span>
              </div>

              <div className="mt-3 grid grid-cols-2 gap-3">
                <div className="overflow-hidden rounded-[1.25rem] border border-white/80 bg-white">
                  <img
                    src="/assets/showcase/bathroom-cleaning.jpg"
                    alt="Bathroom deep cleaning before and after by Tidy Company"
                    className="aspect-[4/3] w-full object-cover"
                  />
                  <p className="px-3 py-2 text-[11px] font-semibold text-ink-900">
                    Bathroom deep clean
                  </p>
                </div>
                <div className="overflow-hidden rounded-[1.25rem] border border-white/80 bg-white">
                  <img
                    src="/assets/showcase/door-cleaning.jpg"
                    alt="Door deep cleaning before and after by Tidy Company"
                    className="aspect-[4/3] w-full object-cover"
                  />
                  <p className="px-3 py-2 text-[11px] font-semibold text-ink-900">
                    Surface &amp; door care
                  </p>
                </div>
              </div>
            </div>

            {/* Floating brand badge */}
            <motion.div
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute -bottom-1 left-4 flex items-center gap-3 rounded-2xl border border-white/80 bg-white/90 px-4 py-2.5 shadow-card backdrop-blur-xl sm:left-6"
            >
              <TidyLogo variant="mark" imgClassName="max-h-9" />
              <div>
                <p className="text-xs font-bold leading-none text-ink-900">Tidy Company</p>
                <p className="mt-1 text-[11px] font-semibold text-brand-700">+91 96009 59453</p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* All Services Explained */}
      <section id="landing-services" className="container-page mt-6">
        <div className="mb-8">
          <p className="mb-1 text-xs font-bold uppercase tracking-[0.18em] text-brand-700">
            What we do
          </p>
          <h2 className="font-display text-2xl font-semibold tracking-tight text-ink-900 sm:text-3xl">
            All services explained in detail
          </h2>
          <p className="mt-1.5 max-w-xl text-sm text-ink-900/60">
            Pick a category to view quick highlights. Tap Details on any card for the full list.
          </p>

          <div className="no-scrollbar mt-5 flex gap-2 overflow-x-auto pb-1">
            <button
              type="button"
              onClick={() => setActiveCategory('all')}
              className={`shrink-0 rounded-full px-4 py-2 text-xs font-semibold transition ${
                activeCategory === 'all'
                  ? 'bg-ink-900 text-cream shadow-sm'
                  : 'border border-ink-900/10 bg-white/75 text-ink-800 hover:bg-white'
              }`}
            >
              All categories ({CATEGORIES.length})
            </button>
            {CATEGORIES.map((category) => (
              <button
                key={category.slug}
                type="button"
                onClick={() => setActiveCategory(category.slug)}
                className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold transition ${
                  activeCategory === category.slug
                    ? 'bg-ink-900 text-cream shadow-sm'
                    : 'border border-ink-900/10 bg-white/75 text-ink-800 hover:bg-white'
                }`}
              >
                <CategoryIcon name={category.icon} className="h-3.5 w-3.5" />
                {category.name}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-12">
          {groupedServices.map(({ category, services }) => (
            <div key={category.slug} className="scroll-mt-24">
              <div
                className={`mb-5 flex flex-col gap-3 rounded-[1.75rem] border p-5 sm:flex-row sm:items-center sm:justify-between ${accentFor(category.accent).tile}`}
              >
                <div className="flex items-start gap-3.5">
                  <span
                    className={`grid h-12 w-12 shrink-0 place-items-center rounded-2xl ${accentFor(category.accent).icon}`}
                  >
                    <CategoryIcon name={category.icon} className="h-5 w-5" />
                  </span>
                  <div>
                    <h3 className="font-display text-xl font-semibold text-ink-900">
                      {category.name}
                    </h3>
                    <p className="mt-0.5 max-w-2xl text-xs leading-relaxed text-ink-900/65 sm:text-sm">
                      {category.description}
                    </p>
                  </div>
                </div>
                <span className="w-fit shrink-0 rounded-full bg-white/80 px-3 py-1 text-xs font-semibold text-ink-800">
                  {services.length} service{services.length === 1 ? '' : 's'}
                </span>
              </div>

              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {services.map((service) => (
                  <ServiceExplainerCard key={service.slug} service={service} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Real Before & After Photos and Cleaning Reels (showcase only, no booking links) */}
      <RealWorkShowcase id="landing-work" className="mt-20" showcaseOnly />

      {/* How Tidy Company Works */}
      <section id="landing-how" className="container-page mt-20">
        <div className="rounded-[2rem] border border-white/70 bg-white/70 p-7 backdrop-blur-xl sm:p-10">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-700">
            How we work
          </p>
          <h2 className="mt-2 font-display text-2xl font-semibold tracking-tight text-ink-900 sm:text-3xl">
            Simple, transparent service from start to finish.
          </h2>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {processSteps.map((step, index) => (
              <div
                key={step.title}
                className="rounded-2xl border border-ink-900/10 bg-white/85 p-5 shadow-soft"
              >
                <div className="flex items-center justify-between">
                  <span className="grid h-10 w-10 place-items-center rounded-xl bg-brand-100 text-brand-700">
                    <step.icon className="h-5 w-5" />
                  </span>
                  <span className="text-xs font-bold text-ink-900/25">0{index + 1}</span>
                </div>
                <h3 className="mt-4 text-sm font-bold text-ink-900">{step.title}</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-ink-900/60">{step.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Standalone footer */}
      <footer className="container-page mt-16 pb-24 sm:pb-12">
        <div className="flex flex-col items-start justify-between gap-4 rounded-[1.75rem] border border-white/70 bg-white/65 px-6 py-5 backdrop-blur sm:flex-row sm:items-center">
          <div className="flex items-center gap-3">
            <TidyLogo variant="mark" imgClassName="max-h-9" />
            <div>
              <p className="text-sm font-bold text-ink-900">Tidy Company</p>
              <p className="text-xs text-ink-900/55">
                Home &amp; commercial cleaning services
              </p>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-4 text-xs font-semibold text-ink-900/70">
            <a href="#landing-services" className="hover:text-brand-700">
              All Services
            </a>
            <a href="#landing-work" className="hover:text-brand-700">
              Real Results
            </a>
            <a
              href="tel:+919600959453"
              className="inline-flex items-center gap-1.5 text-brand-700 hover:text-brand-800"
            >
              <Phone className="h-3.5 w-3.5" /> +91 96009 59453
            </a>
          </div>
        </div>
      </footer>

      <WhatsAppFloat />
    </div>
  );
}

export default LandingPage;
