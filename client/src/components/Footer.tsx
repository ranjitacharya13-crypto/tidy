import { Link } from 'react-router-dom';
import { ArrowUpRight, Heart, Instagram, Linkedin, Twitter } from 'lucide-react';
import { TidyLogo } from './TidyLogo';

const serviceLinks = [
  { label: 'All services', to: '/services' },
  { label: 'Home cleaning', to: '/category/cleaning' },
  { label: 'Deep Home Cleaning', to: '/services/deep-home-cleaning' },
  { label: 'Bathroom Cleaning', to: '/services/bathroom-deep-cleaning' },
  { label: 'Kitchen Cleaning', to: '/services/kitchen-deep-cleaning' },
  { label: 'Pest control', to: '/category/pest-control' },
  { label: 'Electrician', to: '/category/electrician' },
  { label: 'Plumbing', to: '/category/plumbing' },
];

const companyLinks = [
  { label: 'About Tidy', to: '/about' },
  { label: 'Service areas', to: '/locations' },
  { label: 'Coimbatore', to: '/locations/coimbatore' },
  { label: 'Blog & guides', to: '/blog' },
  { label: 'Contact Tidy', to: '/contact' },
];

const accountLinks = [
  { label: 'My bookings', to: '/bookings' },
  { label: 'Account & addresses', to: '/account' },
  { label: 'Admin dashboard', to: '/admin' },
];

export function Footer() {
  return (
    <footer className="mt-20 border-t border-ink-900/10 bg-ink-950 text-cream">
      <div className="container-page py-14">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr_0.9fr_1.1fr]">
          <div>
            <TidyLogo tone="onDark" imgClassName="max-h-14 sm:max-h-16 w-auto" />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-cream/60">
              Home services without the hassle. Browse, pick a slot and book home care at your
              doorstep in Coimbatore and supported cities.
            </p>
            <div className="mt-5 flex gap-2">
              {[
                { icon: Instagram, label: 'Instagram' },
                { icon: Twitter, label: 'Twitter' },
                { icon: Linkedin, label: 'LinkedIn' },
              ].map(({ icon: Icon, label }) => (
                <span
                  key={label}
                  aria-label={label}
                  className="grid h-9 w-9 place-items-center rounded-full border border-cream/15 text-cream/70"
                >
                  <Icon className="h-4 w-4" />
                </span>
              ))}
            </div>
          </div>

          <FooterColumn title="Services" links={serviceLinks} />
          <FooterColumn title="Company" links={companyLinks} />
          <FooterColumn title="Account" links={accountLinks} />

          <div>
            <h3 className="text-xs font-bold uppercase tracking-[0.18em] text-cream/40">
              Demo project
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-cream/60">
              Tidy is an original portfolio build. Catalogue, pricing, ratings and bookings are
              seeded sample data. No real professionals, reviews or testimonials are represented.
            </p>
            <Link
              to="/services"
              className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-brand-300 hover:text-brand-200"
            >
              Explore the demo <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-cream/10 pt-6 text-xs text-cream/45 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Tidy Demo. Built for a full-stack portfolio project.</p>
          <p className="inline-flex items-center gap-1.5">
            Made with <Heart className="h-3.5 w-3.5 text-coral" /> React, Express and MongoDB
          </p>
        </div>
      </div>
    </footer>
  );
}

function FooterColumn({
  title,
  links,
}: {
  title: string;
  links: { label: string; to: string }[];
}) {
  return (
    <div>
      <h3 className="text-xs font-bold uppercase tracking-[0.18em] text-cream/40">{title}</h3>
      <ul className="mt-3 space-y-2.5">
        {links.map((link) => (
          <li key={link.label}>
            <Link
              to={link.to}
              className="text-sm text-cream/65 transition hover:text-cream"
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
