import { Link } from 'react-router-dom';
import { ArrowRight, CalendarDays, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { BUSINESS, HOME_FAQS } from '../data/seo-content';
import { trackEvent } from '../components/Analytics';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { FaqSection } from '../components/FaqSection';
import { SectionHeading } from '../components/ui';

export function ContactPage() {
  const whatsappHref = BUSINESS.whatsapp
    ? `https://wa.me/${BUSINESS.whatsapp}?text=${encodeURIComponent('Hi Tidy, I would like to enquire about a service.')}`
    : '';
  const hasContactDetails = Boolean(BUSINESS.phone || BUSINESS.email || BUSINESS.address || whatsappHref);

  return (
    <div className="container-page py-6">
      <Breadcrumbs items={[{ label: 'Contact' }]} />

      <span className="chip border-brand-200/80 bg-white/70 text-brand-800">
        Booking &amp; service information
      </span>
      <h1 className="mt-4 font-display text-3xl font-semibold leading-tight tracking-tight text-ink-900 sm:text-4xl lg:text-5xl">
        Contact Tidy
      </h1>
      <p className="mt-4 max-w-3xl text-base leading-relaxed text-ink-900/70">
        The quickest way to book a home service is through our online catalogue. Compare service
        checklists, choose a package and pick an available two-hour slot for your address.
      </p>

      <div className="mt-8 flex flex-wrap gap-3">
        <Link
          to="/services"
          className="inline-flex h-12 items-center gap-2 rounded-full bg-ink-900 px-6 text-sm font-semibold text-cream shadow-soft transition hover:bg-ink-800"
        >
          Browse services <ArrowRight className="h-4 w-4" />
        </Link>
        <Link
          to="/locations"
          className="inline-flex h-12 items-center gap-2 rounded-full border border-ink-900/15 bg-white/75 px-6 text-sm font-semibold text-ink-900 transition hover:border-brand-300"
        >
          View service areas
        </Link>
      </div>

      <section className="mt-14" aria-labelledby="contact-channels-heading">
        <SectionHeading
          id="contact-channels-heading"
          eyebrow="Get in touch"
          title="Business contact details"
          description="Verified contact details are displayed here only when configured by the Tidy team."
        />
        {hasContactDetails ? (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {BUSINESS.phone && (
              <a
                href={`tel:${BUSINESS.phone.replace(/[^\d+]/g, '')}`}
                onClick={() => trackEvent('phone_click', { location: 'contact_page' })}
                className="rounded-2xl border border-ink-900/10 bg-white/80 p-5 transition hover:border-brand-300"
              >
                <Phone className="h-5 w-5 text-brand-700" aria-hidden="true" />
                <h3 className="mt-3 text-sm font-bold text-ink-900">Call Tidy</h3>
                <p className="mt-1 text-sm text-ink-900/70">{BUSINESS.phone}</p>
              </a>
            )}
            {BUSINESS.email && (
              <a
                href={`mailto:${BUSINESS.email}`}
                onClick={() => trackEvent('email_click', { location: 'contact_page' })}
                className="rounded-2xl border border-ink-900/10 bg-white/80 p-5 transition hover:border-brand-300"
              >
                <Mail className="h-5 w-5 text-brand-700" aria-hidden="true" />
                <h3 className="mt-3 text-sm font-bold text-ink-900">Email</h3>
                <p className="mt-1 break-all text-sm text-ink-900/70">{BUSINESS.email}</p>
              </a>
            )}
            {whatsappHref && (
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent('whatsapp_click', { location: 'contact_page' })}
                className="rounded-2xl border border-ink-900/10 bg-white/80 p-5 transition hover:border-brand-300"
              >
                <MessageCircle className="h-5 w-5 text-brand-700" aria-hidden="true" />
                <h3 className="mt-3 text-sm font-bold text-ink-900">WhatsApp enquiry</h3>
                <p className="mt-1 text-sm text-ink-900/70">Message us on WhatsApp</p>
              </a>
            )}
            {BUSINESS.address && (
              <div className="rounded-2xl border border-ink-900/10 bg-white/80 p-5">
                <MapPin className="h-5 w-5 text-brand-700" aria-hidden="true" />
                <h3 className="mt-3 text-sm font-bold text-ink-900">Business address</h3>
                <p className="mt-1 text-sm text-ink-900/70">{BUSINESS.address}</p>
              </div>
            )}
          </div>
        ) : (
          <div className="rounded-2xl border border-dashed border-ink-900/20 bg-white/70 p-6 text-sm leading-relaxed text-ink-900/65">
            <p className="font-semibold text-ink-900">No business phone or address is published yet.</p>
            <p className="mt-2">
              Tidy does not invent contact details. Once verified business information is configured
              through environment variables, click-to-call, WhatsApp enquiry and LocalBusiness
              structured data become available automatically. Until then, use the online booking flow
              to explore and schedule services.
            </p>
          </div>
        )}
      </section>

      <section className="mt-14 rounded-[2rem] border border-white/70 bg-white/60 p-7 backdrop-blur-xl sm:p-10" aria-labelledby="contact-booking-heading">
        <h2 id="contact-booking-heading" className="font-display text-2xl font-semibold text-ink-900 sm:text-3xl">
          How booking works online
        </h2>
        <div className="mt-5 grid gap-4 md:grid-cols-3">
          {[
            { title: 'Choose a service', body: 'Browse 19 services across home cleaning, pest control, electrician and plumbing.' },
            { title: 'Select a schedule', body: 'Pick a date and an available two-hour slot, then save or select your address.' },
            { title: 'Manage your booking', body: 'Track status from pending to completed and cancel an upcoming visit if needed.' },
          ].map((item, index) => (
            <div key={item.title} className="rounded-2xl border border-ink-900/10 bg-white/80 p-5">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-brand-100 text-xs font-bold text-brand-800">
                0{index + 1}
              </span>
              <h3 className="mt-3 text-sm font-bold text-ink-900">{item.title}</h3>
              <p className="mt-1.5 text-xs leading-relaxed text-ink-900/60">{item.body}</p>
            </div>
          ))}
        </div>
        <p className="mt-5 inline-flex items-center gap-1.5 text-xs font-medium text-ink-900/55">
          <CalendarDays className="h-4 w-4 text-brand-700" /> Six two-hour slots daily, up to 14 days ahead.
        </p>
      </section>

      <FaqSection faqs={HOME_FAQS} className="mt-16" />
    </div>
  );
}
