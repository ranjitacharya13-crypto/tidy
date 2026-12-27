import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  CalendarDays,
  Check,
  ChevronRight,
  Clock3,
  Info,
  MapPin,
  Search,
  ShieldCheck,
  Sparkles,
  Wallet,
} from 'lucide-react';
import { useLocation as useCity } from '../context/LocationContext';
import { CATEGORIES, SERVICES, minPrice, servicesByCategory } from '../data/catalog';
import {
  BLOG_POSTS,
  BOOKING_FACTS,
  HOW_IT_WORKS,
  LOCATION_SEO,
  WHY_TIDY,
} from '../data/seo-content';
import { accentFor } from '../lib/theme';
import { formatCurrency } from '../lib/format';
import { HERO_IMAGE, ILLUSTRATIVE_GALLERY, imageForService } from '../lib/images';
import { CategoryIcon } from '../components/CategoryIcon';
import { RealWorkShowcase } from '../components/RealWorkShowcase';
import { FaqSection } from '../components/FaqSection';
import { HOME_FAQS } from '../data/seo-content';
import { SectionHeading } from '../components/ui';
import { JsonLd } from '../components/JsonLd';
import { serviceJsonLd } from '../lib/seo';

const quickSearches = ['Deep cleaning', 'Bathroom cleaning', 'Kitchen cleaning', 'Plumbing'];

export function HomePage() {
  const navigate = useNavigate();
  const { city, openPicker } = useCity();
  const [query, setQuery] = useState('');

  const featuredServices = servicesByCategory('cleaning');
  const cityEntries = Object.values(LOCATION_SEO);

  const submitSearch = (event: React.FormEvent) => {
    event.preventDefault();
    const trimmed = query.trim();
    navigate(trimmed ? `/services?q=${encodeURIComponent(trimmed)}` : '/services');
  };

  return (
    <div>
      <JsonLd
        data={featuredServices.slice(0, 3).map((service) =>
          serviceJsonLd({
            name: service.name,
            description: service.summary,
            path: `/services/${service.slug}`,
            minPrice: minPrice(service),
            image: imageForService(service.slug, service.categorySlug),
          }),
        )}
      />

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="pointer-events-none absolute -right-24 top-10 h-96 w-96 rounded-full bg-brand-200/35 blur-3xl" />
        <div className="pointer-events-none absolute -left-20 top-40 h-72 w-72 rounded-full bg-amber-100/70 blur-3xl" />
        <div className="container-page relative grid gap-10 py-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:py-16">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45 }}>
            <div className="flex flex-wrap items-center gap-2">
              <span className="chip border-brand-200/80 bg-white/70 text-brand-800">
                <Sparkles className="h-3.5 w-3.5" /> Home care made simple in {city.name}
              </span>
              <button
                onClick={openPicker}
                className="chip transition hover:border-brand-300 hover:bg-white"
                aria-label="Change city"
              >
                <MapPin className="h-3.5 w-3.5 text-coral" /> {city.name}
              </button>
            </div>

            <h1 className="mt-5 font-display text-4xl font-semibold leading-[1.06] tracking-tight text-balance text-ink-900 sm:text-5xl lg:text-[3.5rem]">
              Your Home Deserves Better.{' '}
              <span className="italic text-brand-700">We Make It Happen.</span>
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-ink-900/65">
              Tidy helps you book home cleaning and maintenance services with clear scope,
              upfront demo pricing, and scheduled slots � making everyday home care simple and stress-free.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Link
                to="/services"
                className="inline-flex h-12 items-center gap-2 rounded-full bg-ink-900 px-6 text-sm font-semibold text-cream shadow-soft transition hover:bg-ink-800"
              >
                Explore Our Services <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/services"
                className="inline-flex h-12 items-center gap-2 rounded-full border border-ink-900/15 bg-white/75 px-6 text-sm font-semibold text-ink-900 transition hover:border-brand-300 hover:bg-white"
              >
                Book a Service
              </Link>
            </div>

            <form
              onSubmit={submitSearch}
              className="glass-panel mt-7 flex flex-col gap-2 rounded-[1.5rem] p-2 sm:flex-row sm:items-center"
            >
              <div className="relative flex-1">
                <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-900/40" />
                <input
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="What does your home need?"
                  aria-label="Search for a service"
                  className="h-11 w-full rounded-2xl border-0 bg-transparent pl-11 pr-4 text-sm placeholder:text-ink-900/40 focus:outline-none"
                />
              </div>
              <button
                type="submit"
                className="inline-flex h-11 items-center justify-center gap-2 rounded-2xl bg-brand-600 px-5 text-sm font-semibold text-white transition hover:bg-brand-700"
              >
                Search <ArrowRight className="h-4 w-4" />
              </button>
            </form>

            <div className="mt-4 flex flex-wrap items-center gap-2">
              <span className="text-xs font-medium text-ink-900/45">Popular:</span>
              {quickSearches.map((term) => (
                <Link
                  key={term}
                  to={`/services?q=${encodeURIComponent(term)}`}
                  className="rounded-full border border-white/70 bg-white/55 px-3 py-1.5 text-xs font-semibold text-ink-800 backdrop-blur transition hover:border-brand-300 hover:bg-white"
                >
                  {term}
                </Link>
              ))}
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-medium text-ink-900/60">
              <span className="inline-flex items-center gap-1.5">
                <Wallet className="h-4 w-4 text-brand-600" /> Upfront package pricing
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CalendarDays className="h-4 w-4 text-brand-600" /> {BOOKING_FACTS.slotsPerDay} slots a day
              </span>
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="h-4 w-4 text-brand-600" /> Cancel before the visit
              </span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="relative mx-auto w-full max-w-xl"
          >
            <div className="glass-panel overflow-hidden rounded-[2rem] p-3">
              <img
                src={HERO_IMAGE}
                alt="Professional cleaning a bright, well-kept living room"
                width={1600}
                height={1067}
                fetchPriority="high"
                className="aspect-[4/3] w-full rounded-[1.5rem] object-cover"
              />
              <div className="grid gap-2 p-3 sm:grid-cols-2">
                <div className="rounded-2xl bg-white/85 px-4 py-3">
                  <p className="text-xs font-bold text-ink-900">Structured service checklists</p>
                  <p className="mt-0.5 text-[11px] text-ink-900/55">
                    Inclusions and exclusions listed before you book
                  </p>
                </div>
                <div className="rounded-2xl bg-white/85 px-4 py-3">
                  <p className="text-xs font-bold text-ink-900">Book up to 14 days ahead</p>
                  <p className="mt-0.5 text-[11px] text-ink-900/55">
                    Six two-hour slots daily, checked live
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Verified facts */}
      <section className="container-page" aria-label="Tidy at a glance">
        <div className="glass-panel grid grid-cols-2 gap-2 rounded-[1.5rem] p-4 sm:grid-cols-4 sm:gap-4 sm:p-5">
          {[
            { value: String(CATEGORIES.length), label: 'Service categories' },
            { value: String(SERVICES.length), label: 'Bookable services' },
            { value: String(cityEntries.length), label: 'Selectable cities' },
            { value: `${BOOKING_FACTS.slotsPerDay} / day`, label: 'Two-hour slots' },
          ].map((stat) => (
            <div key={stat.label} className="px-2 text-center">
              <p className="font-display text-xl font-semibold text-ink-900 sm:text-2xl">{stat.value}</p>
              <p className="mt-0.5 text-[11px] font-medium text-ink-900/50">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* About Tidy */}
      <section className="container-page mt-16" aria-labelledby="about-tidy-heading">
        <div className="grid gap-8 rounded-[2rem] border border-white/70 bg-white/60 p-7 backdrop-blur-xl sm:p-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-700">About Tidy</p>
            <h2
              id="about-tidy-heading"
              className="mt-2 font-display text-3xl font-semibold leading-tight text-ink-900 sm:text-4xl"
            >
              Making Home Care Simpler.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-ink-900/65">
              Tidy is a home-services marketplace designed to take the friction out of looking after
              your home. Instead of chasing quotes or guessing what a visit covers, you can compare
              structured service checklists, see package details and reserve a scheduled slot online.
            </p>
            <p className="mt-3 text-sm leading-relaxed text-ink-900/65">
              Our focus is a customer-first booking experience: clear scope, convenient scheduling,
              quality-oriented checklists and a booking timeline you can follow from confirmation to
              completion.
            </p>
            <Link
              to="/about"
              className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-700 hover:text-brand-800"
            >
              Learn more about Tidy <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {[
              { title: 'Purpose-built for home care', body: 'Cleaning, pest control, electrical and plumbing in one catalogue.' },
              { title: 'Customer-focused', body: 'Every listing states what is included and what is not included.' },
              { title: 'Convenient booking', body: 'Choose a date within 14 days and one of six two-hour slots.' },
              { title: 'Quality-focused process', body: 'Live availability checks, booking references and status tracking.' },
            ].map((item) => (
              <div key={item.title} className="rounded-2xl border border-ink-900/10 bg-cream/80 p-5">
                <span className="grid h-9 w-9 place-items-center rounded-xl bg-brand-100 text-brand-700">
                  <Check className="h-4 w-4" />
                </span>
                <h3 className="mt-3 text-sm font-bold text-ink-900">{item.title}</h3>
                <p className="mt-1 text-xs leading-relaxed text-ink-900/60">{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Services */}
      <section className="container-page mt-16" aria-labelledby="services-heading">
        <SectionHeading
          id="services-heading"
          eyebrow="Our services"
          title="Home care, covered from room to roof."
          description="Explore the actual services available in Tidy’s catalogue. Every card links to detailed inclusions, exclusions and demo package pricing."
          action={
            <Link to="/services" className="inline-flex items-center gap-1 text-sm font-semibold text-brand-700 hover:text-brand-800">
              See all {SERVICES.length} services <ArrowRight className="h-4 w-4" />
            </Link>
          }
        />

        <div className="mb-7 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {CATEGORIES.map((category) => (
            <Link
              key={category.slug}
              to={`/services?category=${category.slug}`}
              className={`flex items-center gap-3 rounded-2xl border p-3.5 transition hover:-translate-y-0.5 hover:shadow-card ${accentFor(category.accent).tile}`}
            >
              <span className={`grid h-10 w-10 shrink-0 place-items-center rounded-xl ${accentFor(category.accent).icon}`}>
                <CategoryIcon name={category.icon} className="h-5 w-5" />
              </span>
              <span className="min-w-0">
                <span className="block text-sm font-bold text-ink-900">{category.name}</span>
                <span className="block text-[11px] text-ink-900/55">
                  {servicesByCategory(category.slug).length} services
                </span>
              </span>
              <ChevronRight className="ml-auto h-4 w-4 shrink-0 text-ink-900/40" aria-hidden="true" />
            </Link>
          ))}
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {featuredServices.map((service) => (
            <article
              key={service.slug}
              className="group flex flex-col overflow-hidden rounded-[1.5rem] border border-white/70 bg-white/80 shadow-card transition hover:-translate-y-1 hover:shadow-lift"
            >
              <img
                src={imageForService(service.slug, service.categorySlug)}
                alt={`${service.name} — illustrative service imagery`}
                width={1200}
                height={800}
                loading="lazy"
                className="aspect-[16/10] w-full object-cover"
              />
              <div className="flex flex-1 flex-col p-5">
                <div className="flex items-start justify-between gap-2">
                  <h3 className="font-display text-lg font-semibold text-ink-900">
                    {service.name}
                  </h3>
                  {service.badge && (
                    <span className="rounded-full bg-brand-100 px-2.5 py-0.5 text-[10px] font-bold text-brand-800">
                      {service.badge}
                    </span>
                  )}
                </div>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-900/60">{service.summary}</p>
                <p className="mt-3 text-xs font-semibold text-ink-900/70">
                  Demo packages from {formatCurrency(minPrice(service))}
                </p>
                <div className="mt-4 flex flex-wrap items-center gap-3 border-t border-ink-900/10 pt-4">
                  <Link
                    to={`/services/${service.slug}`}
                    className="inline-flex items-center gap-1 text-sm font-semibold text-brand-700 hover:text-brand-800"
                  >
                    Explore Service <ArrowRight className="h-4 w-4" />
                  </Link>
                  <Link
                    to={`/service/${service.slug}`}
                    className="ml-auto inline-flex h-9 items-center rounded-full bg-ink-900 px-4 text-xs font-semibold text-cream transition hover:bg-ink-800"
                  >
                    Book now
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Why Choose Tidy */}
      <section className="container-page mt-16" aria-labelledby="why-tidy-heading">
        <SectionHeading
          id="why-tidy-heading"
          eyebrow="Why choose Tidy"
          title="Built for clarity, convenience and trust."
          description="Every claim below maps to a real capability in the Tidy application."
        />
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {WHY_TIDY.map((item, index) => (
            <div key={item.title} className="rounded-2xl border border-ink-900/10 bg-white/75 p-5 shadow-soft">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-brand-100 text-xs font-bold text-brand-800">
                0{index + 1}
              </span>
              <h3 className="mt-3 text-sm font-bold text-ink-900">
                {item.title}
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-ink-900/60">{item.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* How It Works */}
      <section className="container-page mt-16" aria-labelledby="how-it-works-heading">
        <div className="overflow-hidden rounded-[2rem] border border-ink-900/10 bg-ink-950 p-8 text-cream sm:p-12">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-300">How it works</p>
          <h2
            id="how-it-works-heading"
            className="mt-2 font-display text-3xl font-semibold leading-tight sm:text-4xl"
          >
            Four steps to a better home.
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-cream/60">
            From browsing to completion, Tidy keeps the booking clear and manageable in your account.
          </p>
          <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {HOW_IT_WORKS.map((step, index) => (
              <div key={step.title} className="rounded-2xl border border-cream/10 bg-cream/[0.04] p-5">
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-brand-500/15 text-sm font-bold text-brand-300">
                  0{index + 1}
                </span>
                <h3 className="mt-4 text-sm font-bold">{step.title}</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-cream/55">{step.body}</p>
              </div>
            ))}
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              to="/services"
              className="inline-flex h-11 items-center gap-2 rounded-full bg-brand-500 px-6 text-sm font-semibold text-ink-950 transition hover:bg-brand-400"
            >
              Find a service <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/contact"
              className="inline-flex h-11 items-center gap-2 rounded-full border border-cream/20 px-6 text-sm font-semibold text-cream transition hover:bg-cream/10"
            >
              Booking help
            </Link>
          </div>
        </div>
      </section>

      {/* Service imagery gallery (honestly labelled, no fabricated project photos) */}
      <section className="container-page mt-16" aria-labelledby="gallery-heading">
        <SectionHeading
          id="gallery-heading"
          eyebrow="Our work"
          title="A closer look at the spaces we support."
          description="Tidy does not publish customer project photographs or before-and-after photos in this demo. The imagery below illustrates the service categories we offer."
        />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {ILLUSTRATIVE_GALLERY.map((item) => (
            <Link
              key={item.label}
              to={item.to}
              className="group overflow-hidden rounded-2xl border border-white/70 bg-white/75 shadow-card"
            >
              <img
                src={item.src}
                alt={item.alt}
                width={900}
                height={675}
                loading="lazy"
                className="aspect-[4/3] w-full object-cover transition duration-300 group-hover:scale-105"
              />
              <div className="flex items-center justify-between px-4 py-3">
                <span className="text-sm font-semibold text-ink-900">{item.label}</span>
                <ArrowRight className="h-4 w-4 text-brand-700" aria-hidden="true" />
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Real Tidy Company before & after photos and cleaning reels */}
      <RealWorkShowcase id="our-work" className="mt-16" />

      {/* Where Tidy operates */}
      <section className="container-page mt-16" aria-labelledby="areas-heading">
        <div className="rounded-[2rem] border border-white/70 bg-white/60 p-7 backdrop-blur-xl sm:p-10">
          <SectionHeading
            id="areas-heading"
            eyebrow="Where we operate"
            title="Choose your city, then book your service."
            description="Tidy’s location selector supports 10 cities, including Coimbatore, Tamil Nadu. Exact service availability is confirmed for your address and chosen slot."
            action={
              <Link to="/locations" className="inline-flex items-center gap-1 text-sm font-semibold text-brand-700 hover:text-brand-800">
                All service areas <ArrowRight className="h-4 w-4" />
              </Link>
            }
          />
          <div className="flex flex-wrap gap-2">
            {cityEntries.map((entry) => (
              <Link
                key={entry.slug}
                to={`/locations/${entry.slug}`}
                className="inline-flex items-center gap-1.5 rounded-full border border-ink-900/10 bg-white/80 px-4 py-2 text-xs font-semibold text-ink-800 transition hover:border-brand-300 hover:bg-brand-50"
              >
                <MapPin className="h-3.5 w-3.5 text-coral" /> {entry.city}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Guides */}
      <section className="container-page mt-16" aria-labelledby="guides-heading">
        <SectionHeading
          id="guides-heading"
          eyebrow="From the Tidy blog"
          title="Practical home care guides."
          action={
            <Link to="/blog" className="inline-flex items-center gap-1 text-sm font-semibold text-brand-700 hover:text-brand-800">
              Read all guides <ArrowRight className="h-4 w-4" />
            </Link>
          }
        />
        <div className="grid gap-4 md:grid-cols-3">
          {BLOG_POSTS.slice(0, 3).map((post) => (
            <Link
              key={post.slug}
              to={`/blog/${post.slug}`}
              className="group rounded-2xl border border-white/70 bg-white/75 p-5 shadow-card transition hover:-translate-y-0.5"
            >
              <p className="text-[11px] font-semibold text-brand-700">
                Guide · {new Date(post.datePublished).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
              </p>
              <h3 className="mt-2 font-display text-lg font-semibold leading-snug text-ink-900 group-hover:text-brand-800">
                {post.title}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-ink-900/60">{post.excerpt}</p>
              <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-brand-700">
                Read guide <ArrowRight className="h-3.5 w-3.5" />
              </span>
            </Link>
          ))}
        </div>
      </section>

      <FaqSection faqs={HOME_FAQS} className="mt-16" />

      {/* Demo transparency */}
      <section className="container-page mt-12">
        <div className="flex items-start gap-3 rounded-2xl border border-ink-900/10 bg-white/70 p-4 text-xs leading-relaxed text-ink-900/60">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-brand-700" aria-hidden="true" />
          <p>
            <strong className="text-ink-800">Demo transparency:</strong> Tidy is a portfolio
            application. Catalogue prices, ratings and bookings are seeded sample data; no real
            professionals, customer testimonials, reviews or payment processing are represented.
          </p>
        </div>
      </section>

      {/* Final CTA */}
      <section className="container-page mt-16" aria-labelledby="final-cta-heading">
        <div className="rounded-[2rem] border border-brand-200 bg-brand-50 p-8 text-center sm:p-14">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-xs font-semibold text-brand-800 shadow-sm">
            <Clock3 className="h-3.5 w-3.5" /> {BOOKING_FACTS.slotsPerDay} two-hour slots daily
          </span>
          <h2
            id="final-cta-heading"
            className="mt-4 font-display text-3xl font-semibold tracking-tight text-ink-900 sm:text-4xl"
          >
            A Better Home Starts With Tidy.
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-ink-900/65">
            Browse real service checklists, compare demo package pricing and choose a slot that works
            for you.
          </p>
          <Link
            to="/services"
            className="mt-6 inline-flex h-12 items-center gap-2 rounded-full bg-ink-900 px-7 text-sm font-semibold text-cream shadow-soft transition hover:bg-ink-800"
          >
            Book Your Service <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
