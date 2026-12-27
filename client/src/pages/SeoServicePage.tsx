import { Link, useParams } from 'react-router-dom';
import { ArrowRight, CalendarDays, Check, Clock3, MapPin, Phone, X } from 'lucide-react';
import { CATEGORIES, SERVICES, categoryBySlug, minPrice, serviceBySlug } from '../data/catalog';
import { BOOKING_FACTS, LOCATION_SEO, SERVICE_SEO } from '../data/seo-content';
import { formatCurrency, formatDuration } from '../lib/format';
import { imageForService } from '../lib/images';
import { serviceJsonLd } from '../lib/seo';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { FaqSection } from '../components/FaqSection';
import { JsonLd } from '../components/JsonLd';
import { SectionHeading } from '../components/ui';

export function SeoServicePage() {
  const { slug = '' } = useParams();
  const service = serviceBySlug(slug);
  const content = SERVICE_SEO[slug];
  const category = service ? categoryBySlug(service.categorySlug) : undefined;

  if (!service || !content || !category) {
    return (
      <div className="container-page py-16 text-center">
        <h1 className="font-display text-3xl font-semibold text-ink-900">Service not found</h1>
        <p className="mt-3 text-sm text-ink-900/60">
          This service is not in Tidy’s catalogue. Browse the services we actually offer.
        </p>
        <Link
          to="/services"
          className="mt-6 inline-flex h-11 items-center gap-2 rounded-full bg-ink-900 px-6 text-sm font-semibold text-cream"
        >
          Browse all services <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    );
  }

  const related = [
    ...SERVICES.filter((item) => item.categorySlug === service.categorySlug && item.slug !== service.slug),
    ...SERVICES.filter((item) => item.categorySlug !== service.categorySlug),
  ].slice(0, 4);
  const cities = Object.values(LOCATION_SEO);
  const coimbatore = LOCATION_SEO.coimbatore;
  const relatedGuides = [
    { slug: 'home-cleaning-checklist-for-coimbatore-homes', label: 'Home cleaning checklist for Coimbatore homes', match: ['cleaning'] },
    { slug: 'how-often-should-you-deep-clean-your-home', label: 'How often should you deep clean your home?', match: ['deep-home-cleaning', 'bathroom-deep-cleaning', 'kitchen-deep-cleaning'] },
    { slug: 'bathroom-cleaning-tips-for-hard-water-stains', label: 'Bathroom cleaning tips for hard water stains', match: ['bathroom-deep-cleaning'] },
    { slug: 'kitchen-deep-cleaning-complete-guide', label: 'Kitchen deep cleaning complete guide', match: ['kitchen-deep-cleaning'] },
    { slug: 'how-to-prepare-your-home-before-a-deep-cleaning-service', label: 'How to prepare before a deep cleaning service', match: ['deep-home-cleaning', 'move-in-cleaning', 'kitchen-deep-cleaning', 'bathroom-deep-cleaning'] },
  ].filter((g) => g.match.includes(service.slug) || g.match.includes(service.categorySlug)).slice(0, 3);

  return (
    <div className="container-page py-6">
      <JsonLd
        data={serviceJsonLd({
          name: `${service.name} in Coimbatore`,
          description: service.description,
          path: `/services/${service.slug}`,
          minPrice: minPrice(service),
          image: imageForService(service.slug, service.categorySlug),
          areaServed: cities.map((c) => c.city),
        })}
      />
      <Breadcrumbs
        items={[
          { label: 'Services', to: '/services' },
          { label: category.name, to: `/services?category=${category.slug}` },
          { label: service.name },
        ]}
      />

      {/* H1 + intro */}
      <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
        <div>
          <span className="chip border-brand-200/80 bg-white/70 text-brand-800">
            {category.name} · Coimbatore focus · supported cities available
          </span>
          <h1 className="mt-4 font-display text-3xl font-semibold leading-tight tracking-tight text-ink-900 sm:text-4xl lg:text-5xl">
            {service.name} in Coimbatore
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-ink-900/70">
            {content.intro}
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <Link
              to={`/service/${service.slug}`}
              className="inline-flex h-12 items-center gap-2 rounded-full bg-ink-900 px-6 text-sm font-semibold text-cream shadow-soft transition hover:bg-ink-800"
            >
              Book {service.name} <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/contact"
              className="inline-flex h-12 items-center gap-2 rounded-full border border-ink-900/15 bg-white/75 px-6 text-sm font-semibold text-ink-900 transition hover:border-brand-300"
            >
              <Phone className="h-4 w-4" /> Booking information
            </Link>
          </div>
          <p className="mt-4 text-xs text-ink-900/55">
            Indicative demo packages from <strong>{formatCurrency(minPrice(service))}</strong> ·{' '}
            {BOOKING_FACTS.slotsPerDay} two-hour slots daily · up to {BOOKING_FACTS.windowDays} days ahead
          </p>
        </div>
        <img
          src={imageForService(service.slug, service.categorySlug)}
          alt={`${service.name} service in Coimbatore (illustrative image)`}
          width={1200}
          height={800}
          fetchPriority="high"
          className="aspect-[4/3] w-full rounded-[1.75rem] border border-white/70 object-cover shadow-card"
        />
      </div>

      {/* AEO answer-first block */}
      <section className="mt-10 rounded-[2rem] border border-brand-200/70 bg-brand-50/60 p-6 sm:p-8" aria-labelledby="quick-answer-heading">
        <h2 id="quick-answer-heading" className="font-display text-2xl font-semibold text-ink-900">
          Quick answer: {service.name} in Coimbatore
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-ink-900/75">
          <strong>{service.name}</strong> is a {category.name.toLowerCase()} service you can book online through Tidy.
          In Coimbatore, you can select a package, choose one of {BOOKING_FACTS.slotsPerDay} two-hour slots, book up to {BOOKING_FACTS.windowDays} days in advance,
          and enter your exact service address during booking. Demo package pricing starts from {formatCurrency(minPrice(service))} (catalogue sample; confirm final scope before booking).
        </p>
        <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-2xl bg-white/80 p-4">
            <p className="text-[11px] font-bold uppercase tracking-wide text-brand-700">Best for</p>
            <p className="mt-1 text-sm text-ink-900/75">{service.summary}</p>
          </div>
          <div className="rounded-2xl bg-white/80 p-4">
            <p className="text-[11px] font-bold uppercase tracking-wide text-brand-700">Price &amp; duration</p>
            <p className="mt-1 text-sm text-ink-900/75">Demo from {formatCurrency(minPrice(service))}. Packages range {formatDuration(Math.min(...service.packages.map(p => p.durationMins)))}–{formatDuration(Math.max(...service.packages.map(p => p.durationMins)))}.</p>
          </div>
          <div className="rounded-2xl bg-white/80 p-4">
            <p className="text-[11px] font-bold uppercase tracking-wide text-brand-700">Availability</p>
            <p className="mt-1 text-sm text-ink-900/75">Choose an available date/slot in the 14-day booking window. No same-day guarantee is claimed.</p>
          </div>
          <div className="rounded-2xl bg-white/80 p-4">
            <p className="text-[11px] font-bold uppercase tracking-wide text-brand-700">Service area</p>
            <p className="mt-1 text-sm text-ink-900/75">Coimbatore is a selectable city. Other supported cities are listed below; confirm by entering your address.</p>
          </div>
        </div>
      </section>

      {/* Detailed description */}
      <section className="mt-14" aria-labelledby="service-about-heading">
        <h2 id="service-about-heading" className="font-display text-2xl font-semibold text-ink-900 sm:text-3xl">
          About this service
        </h2>
        <p className="mt-3 max-w-3xl text-sm leading-relaxed text-ink-900/70">{service.description}</p>
        <div className="mt-4 grid gap-3 md:grid-cols-2">
          {content.details.map((paragraph) => (
            <p key={paragraph} className="rounded-2xl border border-ink-900/10 bg-white/70 p-5 text-sm leading-relaxed text-ink-900/65">
              {paragraph}
            </p>
          ))}
        </div>
      </section>

      {/* Inclusions / exclusions */}
      <section className="mt-14 grid gap-4 md:grid-cols-2" aria-labelledby="service-scope-heading">
        <h2 id="service-scope-heading" className="sr-only">
          What is included and what is not included
        </h2>
        <div className="rounded-2xl border border-emerald-200/80 bg-emerald-50/70 p-6">
          <h3 className="font-display text-xl font-semibold text-ink-900">What&apos;s included</h3>
          <ul className="mt-4 space-y-2.5">
            {service.includes.map((item) => (
              <li key={item} className="flex items-start gap-2.5 text-sm text-ink-900/75">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700" aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>
        </div>
        <div className="rounded-2xl border border-ink-900/10 bg-white/75 p-6">
          <h3 className="font-display text-xl font-semibold text-ink-900">What&apos;s not included</h3>
          <ul className="mt-4 space-y-2.5">
            {service.excludes.map((item) => (
              <li key={item} className="flex items-start gap-2.5 text-sm text-ink-900/70">
                <X className="mt-0.5 h-4 w-4 shrink-0 text-rose-600" aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Process */}
      <section className="mt-14" aria-labelledby="service-process-heading">
        <h2 id="service-process-heading" className="font-display text-2xl font-semibold text-ink-900 sm:text-3xl">
          How {service.name.toLowerCase()} works
        </h2>
        <ol className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {content.process.map((step, index) => (
            <li key={step} className="rounded-2xl border border-ink-900/10 bg-white/75 p-5">
              <span className="grid h-8 w-8 place-items-center rounded-xl bg-brand-100 text-xs font-bold text-brand-800">
                0{index + 1}
              </span>
              <p className="mt-3 text-sm leading-relaxed text-ink-900/70">{step}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* Packages and pricing */}
      <section className="mt-14" aria-labelledby="service-pricing-heading">
        <h2 id="service-pricing-heading" className="font-display text-2xl font-semibold text-ink-900 sm:text-3xl">
          Demo packages and pricing
        </h2>
        <p className="mt-2 max-w-3xl text-sm text-ink-900/60">
          Prices below are seeded sample values from the Tidy demo catalogue, shown so you can compare
          scope and duration before booking. Confirm current pricing and final scope before any real service.
        </p>
        <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {service.packages.map((pkg) => (
            <div
              key={pkg.id}
              className="rounded-2xl border border-ink-900/10 bg-white/80 p-5 shadow-soft"
            >
              <div className="flex items-center justify-between gap-2">
                <h3 className="font-display text-lg font-semibold text-ink-900">{pkg.name}</h3>
                {pkg.popular && (
                  <span className="rounded-full bg-brand-100 px-2.5 py-0.5 text-[10px] font-bold text-brand-800">
                    Popular
                  </span>
                )}
              </div>
              <p className="mt-2 text-xs leading-relaxed text-ink-900/60">{pkg.description}</p>
              <div className="mt-4 flex items-end justify-between border-t border-ink-900/10 pt-4">
                <div>
                  <p className="font-display text-2xl font-semibold text-ink-900">
                    {formatCurrency(pkg.price)}
                  </p>
                  <p className="mt-0.5 inline-flex items-center gap-1 text-[11px] text-ink-900/50">
                    <Clock3 className="h-3.5 w-3.5" /> {formatDuration(pkg.durationMins)}
                  </p>
                </div>
                <Link
                  to={`/service/${service.slug}`}
                  className="inline-flex h-9 items-center gap-1.5 rounded-full bg-ink-900 px-4 text-xs font-semibold text-cream transition hover:bg-ink-800"
                >
                  Select <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Benefits */}
      <section className="mt-14" aria-labelledby="service-benefits-heading">
        <h2 id="service-benefits-heading" className="font-display text-2xl font-semibold text-ink-900 sm:text-3xl">
          Benefits of booking with Tidy
        </h2>
        <ul className="mt-5 grid gap-3 md:grid-cols-3">
          {content.benefits.map((benefit) => (
            <li key={benefit} className="flex items-start gap-3 rounded-2xl border border-ink-900/10 bg-brand-50/60 p-5">
              <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand-700" aria-hidden="true" />
              <span className="text-sm text-ink-900/75">{benefit}</span>
            </li>
          ))}
        </ul>
      </section>

      <FaqSection faqs={content.faqs} className="mt-16" />

      {/* Related services */}
      <section className="mt-16" aria-labelledby="related-services-heading">
        <SectionHeading
          id="related-services-heading"
          eyebrow="Keep your home in shape"
          title="Related services"
          action={
            <Link to="/services" className="inline-flex items-center gap-1 text-sm font-semibold text-brand-700">
              All services <ArrowRight className="h-4 w-4" />
            </Link>
          }
        />
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {related.map((item) => (
            <Link
              key={item.slug}
              to={`/services/${item.slug}`}
              className="rounded-2xl border border-ink-900/10 bg-white/75 p-5 transition hover:border-brand-300 hover:shadow-card"
            >
              <p className="text-[11px] font-semibold uppercase tracking-wide text-brand-700">
                {CATEGORIES.find((cat) => cat.slug === item.categorySlug)?.name}
              </p>
              <h3 className="mt-2 font-display text-base font-semibold text-ink-900">{item.name}</h3>
              <p className="mt-1.5 line-clamp-2 text-xs text-ink-900/60">{item.summary}</p>
              <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-brand-700">
                Explore <ArrowRight className="h-3.5 w-3.5" />
              </span>
            </Link>
          ))}
        </div>
        {relatedGuides.length > 0 && (
          <div className="mt-6 rounded-2xl border border-brand-200/70 bg-brand-50/50 p-5">
            <h3 className="text-sm font-bold text-ink-900">Helpful guides before you book</h3>
            <div className="mt-3 flex flex-wrap gap-2">
              {relatedGuides.map((guide) => (
                <Link key={guide.slug} to={`/blog/${guide.slug}`} className="inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2 text-xs font-semibold text-brand-800 shadow-sm transition hover:bg-brand-100">
                  {guide.label} <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              ))}
              <Link to="/locations/coimbatore" className="inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2 text-xs font-semibold text-brand-800 shadow-sm transition hover:bg-brand-100">
                Coimbatore service area <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        )}
      </section>

      {/* Location availability */}
      <section className="mt-16 rounded-[2rem] border border-white/70 bg-white/60 p-7 backdrop-blur-xl sm:p-10" aria-labelledby="service-locations-heading">
        <SectionHeading
          id="service-locations-heading"
          eyebrow="Location availability"
          title="Where you can request this service"
          description="Select your city, then book this service with your exact service address. Availability is confirmed for your chosen date and two-hour slot. Coimbatore, Tamil Nadu is the primary local focus."
          action={
            <Link to="/locations" className="inline-flex items-center gap-1 text-sm font-semibold text-brand-700">
              All locations <ArrowRight className="h-4 w-4" />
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
      </section>

      {/* Final booking CTA */}
      <section className="mt-14 rounded-[2rem] bg-ink-950 p-8 text-cream sm:p-12" aria-labelledby="service-cta-heading">
        <div className="flex flex-wrap items-center justify-between gap-6">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-300">Ready when you are</p>
            <h2 id="service-cta-heading" className="mt-2 font-display text-3xl font-semibold">
              Book {service.name} in Coimbatore.
            </h2>
            <p className="mt-2 inline-flex items-center gap-2 text-sm text-cream/60">
              <CalendarDays className="h-4 w-4" /> Pick a date and two-hour slot online
            </p>
            {coimbatore && (
              <p className="mt-2 text-xs text-cream/50">
                Serving Coimbatore and other supported cities. <Link to="/locations/coimbatore" className="underline decoration-cream/30">See Coimbatore service area</Link>.
              </p>
            )}
          </div>
          <Link
            to={`/service/${service.slug}`}
            className="inline-flex h-12 items-center gap-2 rounded-full bg-brand-500 px-7 text-sm font-semibold text-ink-950 transition hover:bg-brand-400"
          >
            Book Your Service <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
