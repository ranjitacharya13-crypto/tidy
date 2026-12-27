import { Link, useParams } from 'react-router-dom';
import { ArrowRight, CalendarDays, MapPin } from 'lucide-react';
import { CATEGORIES, SERVICES, servicesByCategory } from '../data/catalog';
import { BOOKING_FACTS, LOCATION_SEO } from '../data/seo-content';
import { formatCurrency } from '../lib/format';
import { minPrice } from '../data/catalog';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { FaqSection } from '../components/FaqSection';
import { SectionHeading } from '../components/ui';

export function LocationPage() {
  const { slug = '' } = useParams();
  const content = LOCATION_SEO[slug];

  if (!content) {
    return (
      <div className="container-page py-16 text-center">
        <h1 className="font-display text-3xl font-semibold text-ink-900">Location not found</h1>
        <p className="mt-3 text-sm text-ink-900/60">
          This city is not one of Tidy’s supported locations.
        </p>
        <Link
          to="/locations"
          className="mt-6 inline-flex h-11 items-center gap-2 rounded-full bg-ink-900 px-6 text-sm font-semibold text-cream"
        >
          View all locations <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    );
  }

  const otherCities = Object.values(LOCATION_SEO)
    .filter((item) => item.slug !== content.slug)
    .slice(0, 5);
  const isCoimbatore = content.slug === 'coimbatore';

  return (
    <div className="container-page py-6">
      <Breadcrumbs
        items={[{ label: 'Locations', to: '/locations' }, { label: content.city }]}
      />

      <span className="chip border-brand-200/80 bg-white/70 text-brand-800">
        <MapPin className="h-3.5 w-3.5 text-coral" /> {content.city}, {content.state}
      </span>
      <h1 className="mt-4 font-display text-3xl font-semibold leading-tight tracking-tight text-ink-900 sm:text-4xl lg:text-5xl">
        {content.keyword} | Tidy
      </h1>
      <p className="mt-4 max-w-3xl text-base leading-relaxed text-ink-900/70">{content.intro}</p>
      <div className="mt-6 flex flex-wrap gap-3">
        <Link
          to="/services"
          className="inline-flex h-12 items-center gap-2 rounded-full bg-ink-900 px-6 text-sm font-semibold text-cream shadow-soft transition hover:bg-ink-800"
        >
          Book a Service in {content.city} <ArrowRight className="h-4 w-4" />
        </Link>
        <Link
          to="/contact"
          className="inline-flex h-12 items-center gap-2 rounded-full border border-ink-900/15 bg-white/75 px-6 text-sm font-semibold text-ink-900 transition hover:border-brand-300"
        >
          Booking information
        </Link>
      </div>

      <section className="mt-10 rounded-[2rem] border border-brand-200/70 bg-brand-50/60 p-6 sm:p-8" aria-labelledby="quick-answer-heading">
        <h2 id="quick-answer-heading" className="font-display text-2xl font-semibold text-ink-900">
          Quick answer: home services in {content.city}
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-ink-900/75">
          Tidy lists {SERVICES.length} bookable home services for {content.city}, {content.state} across cleaning, pest control, electrician and plumbing.
          You can compare inclusions, exclusions and indicative demo package pricing, then book an available two-hour slot up to {BOOKING_FACTS.windowDays} days in advance.
          Exact availability is confirmed when you enter your service address and choose a slot.
        </p>
        <div className="mt-4 grid gap-3 sm:grid-cols-3">
          <div className="rounded-2xl bg-white/80 p-4 text-sm text-ink-900/75"><strong className="block text-ink-900">Services</strong>{CATEGORIES.map((c) => c.name).join(', ')}</div>
          <div className="rounded-2xl bg-white/80 p-4 text-sm text-ink-900/75"><strong className="block text-ink-900">Booking</strong>{BOOKING_FACTS.slotsPerDay} two-hour slots/day, {BOOKING_FACTS.windowDays}-day window</div>
          <div className="rounded-2xl bg-white/80 p-4 text-sm text-ink-900/75"><strong className="block text-ink-900">Coverage note</strong>{isCoimbatore ? 'Coimbatore is selectable in Tidy. No unverified neighbourhood list is claimed.' : 'This city is selectable in Tidy. Enter your exact address to confirm service availability.'}</div>
        </div>
      </section>

      <section className="mt-12" aria-labelledby="local-context-heading">
        <h2 id="local-context-heading" className="font-display text-2xl font-semibold text-ink-900 sm:text-3xl">
          Home care in {content.city}
        </h2>
        <p className="mt-3 max-w-3xl text-sm leading-relaxed text-ink-900/70">
          {content.localContext}
        </p>
      </section>
      <section className="mt-12" aria-labelledby="local-services-heading">
        <SectionHeading
          id="local-services-heading"
          eyebrow="Services available"
          title={`Book home services in ${content.city}`}
          description={`All ${SERVICES.length} catalogue services can be requested with a ${content.city}, ${content.state} service address. Choose a category to review detailed checklists, exclusions and demo package pricing.`}
        />
        <div className="grid gap-6 lg:grid-cols-2">
          {CATEGORIES.map((category) => (
            <div key={category.slug} className="rounded-2xl border border-ink-900/10 bg-white/75 p-6">
              <div className="flex items-center justify-between gap-3">
                <h3 className="font-display text-xl font-semibold text-ink-900">{category.name}</h3>
                <Link
                  to={`/services?category=${category.slug}`}
                  className="text-xs font-semibold text-brand-700 hover:text-brand-800"
                >
                  View category <ArrowRight className="inline h-3.5 w-3.5" />
                </Link>
              </div>
              <ul className="mt-4 grid gap-2">
                {servicesByCategory(category.slug).map((service) => (
                  <li key={service.slug}>
                    <Link
                      to={`/services/${service.slug}`}
                      className="flex items-center justify-between gap-3 rounded-xl border border-ink-900/5 bg-cream/60 px-4 py-3 text-sm font-medium text-ink-900 transition hover:border-brand-300 hover:bg-white"
                    >
                      <span>{service.name}</span>
                      <span className="shrink-0 text-xs font-semibold text-brand-700">
                        {formatCurrency(minPrice(service))}+
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-14 rounded-[2rem] border border-white/70 bg-white/60 p-7 backdrop-blur-xl sm:p-10" aria-labelledby="local-booking-heading">
        <h2 id="local-booking-heading" className="font-display text-2xl font-semibold text-ink-900 sm:text-3xl">
          Booking information for {content.city}
        </h2>
        <div className="mt-5 grid gap-4 md:grid-cols-3">
          {[
            {
              icon: CalendarDays,
              title: 'Choose a slot',
              body: `${BOOKING_FACTS.slotsPerDay} two-hour slots per day, up to ${BOOKING_FACTS.windowDays} days in advance, checked live against existing bookings.`,
            },
            {
              icon: MapPin,
              title: 'Add your address',
              body: `Select ${content.city} in the city picker and enter your full service address as part of the booking flow.`,
            },
            {
              icon: ArrowRight,
              title: 'Track your booking',
              body: 'Sign in to confirm your booking, see your reference and follow status through to completion.',
            },
          ].map((item) => (
            <div key={item.title} className="rounded-2xl border border-ink-900/10 bg-white/80 p-5">
              <item.icon className="h-5 w-5 text-brand-700" aria-hidden="true" />
              <h3 className="mt-3 text-sm font-bold text-ink-900">{item.title}</h3>
              <p className="mt-1.5 text-xs leading-relaxed text-ink-900/60">{item.body}</p>
            </div>
          ))}
        </div>
        <p className="mt-5 text-xs text-ink-900/55">
          Demo notice: catalogue prices and ratings are seeded sample values; no real professionals
          or payment processing are represented.
        </p>
      </section>

      <FaqSection faqs={content.faqs} className="mt-16" title={`${content.city} service FAQs`} contained={false} />

      <section className="mt-14" aria-labelledby="other-cities-heading">
        <SectionHeading
          id="other-cities-heading"
          eyebrow="More service areas"
          title="Other cities supported by Tidy"
          action={
            <Link to="/locations" className="inline-flex items-center gap-1 text-sm font-semibold text-brand-700">
              All locations <ArrowRight className="h-4 w-4" />
            </Link>
          }
        />
        <div className="flex flex-wrap gap-2">
          {otherCities.map((entry) => (
            <Link
              key={entry.slug}
              to={`/locations/${entry.slug}`}
              className="inline-flex items-center gap-1.5 rounded-full border border-ink-900/10 bg-white/80 px-4 py-2 text-xs font-semibold text-ink-800 transition hover:border-brand-300"
            >
              <MapPin className="h-3.5 w-3.5 text-coral" /> {entry.city}
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
