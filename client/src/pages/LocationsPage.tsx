import { Link } from 'react-router-dom';
import { ArrowRight, MapPin } from 'lucide-react';
import { CATEGORIES, SERVICES } from '../data/catalog';
import { LOCATION_SEO } from '../data/seo-content';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { SectionHeading } from '../components/ui';

export function LocationsPage() {
  const cities = Object.values(LOCATION_SEO);

  return (
    <div className="container-page py-6">
      <Breadcrumbs items={[{ label: 'Locations' }]} />

      <span className="chip border-brand-200/80 bg-white/70 text-brand-800">
        <MapPin className="h-3.5 w-3.5 text-coral" /> 10 selectable cities
      </span>
      <h1 className="mt-4 font-display text-3xl font-semibold tracking-tight text-ink-900 sm:text-4xl lg:text-5xl">
        Service Areas Covered by Tidy
      </h1>
      <p className="mt-4 max-w-3xl text-base leading-relaxed text-ink-900/70">
        Tidy’s location selector supports 10 cities across India, including Coimbatore, Tamil Nadu.
        Choose your city to see local booking information and the {SERVICES.length} services in our
        catalogue, then enter your exact service address when booking.
      </p>

      <section className="mt-12" aria-labelledby="coimbatore-focus-heading">
        <div className="grid gap-8 rounded-[2rem] border border-brand-200 bg-brand-50/80 p-7 sm:p-10 lg:grid-cols-[1fr_1fr] lg:items-center">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-700">
              Featured local area
            </p>
            <h2 id="coimbatore-focus-heading" className="mt-2 font-display text-3xl font-semibold text-ink-900">
              Home Cleaning &amp; Maintenance Services in Coimbatore
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-ink-900/70">
              {LOCATION_SEO.coimbatore.intro}
            </p>
            <Link
              to="/locations/coimbatore"
              className="mt-5 inline-flex h-11 items-center gap-2 rounded-full bg-ink-900 px-6 text-sm font-semibold text-cream transition hover:bg-ink-800"
            >
              Explore Coimbatore services <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="grid gap-2 sm:grid-cols-2">
            {CATEGORIES.map((category) => (
              <Link
                key={category.slug}
                to={`/services?category=${category.slug}`}
                className="rounded-2xl border border-ink-900/10 bg-white/80 p-4 text-sm font-semibold text-ink-900 transition hover:border-brand-300"
              >
                {category.name} <ArrowRight className="ml-1 inline h-3.5 w-3.5 text-brand-700" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="mt-14" aria-labelledby="all-cities-heading">
        <SectionHeading
          id="all-cities-heading"
          eyebrow="Browse by city"
          title="All supported locations"
          description="Each city page lists the services available, booking information and answers to common scheduling questions."
        />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {cities.map((entry) => (
            <Link
              key={entry.slug}
              to={`/locations/${entry.slug}`}
              className="group rounded-2xl border border-ink-900/10 bg-white/75 p-5 shadow-soft transition hover:-translate-y-0.5 hover:border-brand-300"
            >
              <div className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-coral" aria-hidden="true" />
                <h3 className="font-display text-lg font-semibold text-ink-900">{entry.city}</h3>
              </div>
              <p className="mt-1 text-xs font-medium text-ink-900/50">{entry.state}</p>
              <p className="mt-3 line-clamp-3 text-xs leading-relaxed text-ink-900/65">
                {entry.intro}
              </p>
              <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-brand-700">
                View services in {entry.city} <ArrowRight className="h-3.5 w-3.5" />
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section className="mt-14 rounded-[2rem] bg-ink-950 p-8 text-cream sm:p-12" aria-labelledby="locations-cta-heading">
        <h2 id="locations-cta-heading" className="font-display text-3xl font-semibold">
          Don&apos;t see your locality listed?
        </h2>
        <p className="mt-2 max-w-xl text-sm leading-relaxed text-cream/60">
          Select your city in the Tidy app and enter your full service address during booking. For
          questions about scheduling in your area, reach out through our booking information page.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            to="/services"
            className="inline-flex h-11 items-center gap-2 rounded-full bg-brand-500 px-6 text-sm font-semibold text-ink-950 transition hover:bg-brand-400"
          >
            Explore services <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            to="/contact"
            className="inline-flex h-11 items-center gap-2 rounded-full border border-cream/20 px-6 text-sm font-semibold text-cream transition hover:bg-cream/10"
          >
            Booking information
          </Link>
        </div>
      </section>
    </div>
  );
}
