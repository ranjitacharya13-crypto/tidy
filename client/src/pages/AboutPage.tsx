import { Link } from 'react-router-dom';
import { ArrowRight, CalendarDays, Check, MapPin, ShieldCheck, Wallet } from 'lucide-react';
import { CATEGORIES, SERVICES } from '../data/catalog';
import { BOOKING_FACTS, HOME_FAQS, LOCATION_SEO, WHY_TIDY } from '../data/seo-content';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { FaqSection } from '../components/FaqSection';
import { SectionHeading } from '../components/ui';

export function AboutPage() {
  const cities = Object.values(LOCATION_SEO);

  return (
    <div className="container-page py-6">
      <Breadcrumbs items={[{ label: 'About' }]} />

      <span className="chip border-brand-200/80 bg-white/70 text-brand-800">
        About Tidy
      </span>
      <h1 className="mt-4 font-display text-3xl font-semibold leading-tight tracking-tight text-ink-900 sm:text-4xl lg:text-5xl">
        Making Home Care Simpler.
      </h1>
      <p className="mt-4 max-w-3xl text-base leading-relaxed text-ink-900/70">
        Tidy is a home-services marketplace built to make cleaning, maintenance and everyday home
        care simple, convenient and stress-free. We bring structured service information and online
        slot booking together in one place, so you can decide what your home needs and schedule it
        with confidence.
      </p>
      <div className="mt-6 flex flex-wrap gap-3">
        <Link
          to="/services"
          className="inline-flex h-12 items-center gap-2 rounded-full bg-ink-900 px-6 text-sm font-semibold text-cream shadow-soft transition hover:bg-ink-800"
        >
          Explore Our Services <ArrowRight className="h-4 w-4" />
        </Link>
        <Link
          to="/locations"
          className="inline-flex h-12 items-center gap-2 rounded-full border border-ink-900/15 bg-white/75 px-6 text-sm font-semibold text-ink-900 transition hover:border-brand-300"
        >
          Where we operate
        </Link>
      </div>

      <section className="mt-14 grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-center" aria-labelledby="purpose-heading">
        <div className="rounded-[2rem] border border-white/70 bg-white/65 p-8 backdrop-blur-xl">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-700">Our purpose</p>
          <h2 id="purpose-heading" className="mt-2 font-display text-3xl font-semibold text-ink-900">
            Clear scope, convenient booking, no guesswork.
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-ink-900/70">
            Home care should not require a round of phone calls or uncertainty about what a visit
            covers. Each Tidy service page explains what is included, what is not included, the
            estimated duration and demo package pricing before you choose a slot.
          </p>
          <p className="mt-3 text-sm leading-relaxed text-ink-900/70">
            Our professional approach is reflected in the booking workflow itself: live slot
            availability, a saved address, a confirmation reference and a status timeline you can
            check from your account.
          </p>
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          {[
            { icon: Check, title: 'Customer-focused', body: 'Service details and checklists are written to help you choose the right option.' },
            { icon: CalendarDays, title: 'Convenient', body: `${BOOKING_FACTS.slotsPerDay} two-hour slots daily, up to ${BOOKING_FACTS.windowDays} days ahead.` },
            { icon: Wallet, title: 'Transparent pricing', body: 'Demo package prices and durations are shown before you confirm a booking.' },
            { icon: ShieldCheck, title: 'Reliable process', body: 'Cancel an upcoming pending or confirmed booking from your account.' },
          ].map((item) => (
            <div key={item.title} className="rounded-2xl border border-ink-900/10 bg-white/75 p-5">
              <item.icon className="h-5 w-5 text-brand-700" aria-hidden="true" />
              <h3 className="mt-3 text-sm font-bold text-ink-900">{item.title}</h3>
              <p className="mt-1.5 text-xs leading-relaxed text-ink-900/60">{item.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-14" aria-labelledby="about-services-heading">
        <SectionHeading
          id="about-services-heading"
          eyebrow="What Tidy offers"
          title="Four categories, real bookable services."
          description={`${SERVICES.length} services across ${CATEGORIES.length} categories, each with a detailed page explaining scope, pricing and scheduling.`}
        />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {CATEGORIES.map((category) => (
            <Link
              key={category.slug}
              to={`/services?category=${category.slug}`}
              className="rounded-2xl border border-ink-900/10 bg-white/75 p-5 transition hover:border-brand-300 hover:shadow-card"
            >
              <h3 className="font-display text-lg font-semibold text-ink-900">{category.name}</h3>
              <p className="mt-2 text-xs leading-relaxed text-ink-900/60">{category.description}</p>
              <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-brand-700">
                Explore category <ArrowRight className="h-3.5 w-3.5" />
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section className="mt-14" aria-labelledby="about-areas-heading">
        <div className="rounded-[2rem] border border-white/70 bg-white/60 p-7 backdrop-blur-xl sm:p-10">
          <SectionHeading
            id="about-areas-heading"
            eyebrow="Where Tidy operates"
            title="10 selectable cities, including Coimbatore."
            description="Choose a city in the location selector and enter your exact service address during booking. Local pages explain the services available and how scheduling works."
            action={
              <Link to="/locations" className="inline-flex items-center gap-1 text-sm font-semibold text-brand-700">
                View all locations <ArrowRight className="h-4 w-4" />
              </Link>
            }
          />
          <div className="flex flex-wrap gap-2">
            {cities.map((entry) => (
              <Link
                key={entry.slug}
                to={`/locations/${entry.slug}`}
                className="inline-flex items-center gap-1.5 rounded-full border border-ink-900/10 bg-white/80 px-4 py-2 text-xs font-semibold text-ink-800 transition hover:border-brand-300"
              >
                <MapPin className="h-3.5 w-3.5 text-coral" /> {entry.city}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="mt-14" aria-labelledby="about-why-heading">
        <SectionHeading id="about-why-heading" eyebrow="Why choose Tidy" title="How our approach works" />
        <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
          {WHY_TIDY.map((item) => (
            <div key={item.title} className="rounded-2xl border border-ink-900/10 bg-white/75 p-5">
              <h3 className="text-sm font-bold text-ink-900">{item.title}</h3>
              <p className="mt-1.5 text-xs leading-relaxed text-ink-900/60">{item.body}</p>
            </div>
          ))}
        </div>
      </section>

      <FaqSection faqs={HOME_FAQS} className="mt-16" />

      <section className="mt-14 rounded-[2rem] border border-ink-900/10 bg-white/70 p-6 text-xs leading-relaxed text-ink-900/60">
        <strong className="text-ink-800">Transparency:</strong> Tidy is an original portfolio
        application. Service packages, prices and ratings are seeded sample data. We do not publish
        fabricated customer reviews, testimonials, before-and-after photographs or business contact
        details.
      </section>
    </div>
  );
}
