import routeData from '../data/seo-routes.json';
import { BUSINESS, DEFAULT_OG_IMAGE, SITE_NAME, SITE_URL, type Faq } from '../data/seo-content';

export interface SeoRouteMeta {
  path: string;
  title: string;
  description: string;
  priority: number;
  changefreq: string;
  image?: string;
}

export const SEO_ROUTES = routeData.routes as SeoRouteMeta[];
const ROUTE_MAP = new Map(SEO_ROUTES.map((route) => [route.path, route]));

export function normalizePath(pathname: string): string {
  if (!pathname || pathname === '/') return '/';
  return pathname.replace(/\/+$/, '') || '/';
}

export function getSeoMeta(pathname: string): SeoRouteMeta | undefined {
  return ROUTE_MAP.get(normalizePath(pathname));
}

export function canonicalUrl(pathname: string): string {
  return `${SITE_URL}${normalizePath(pathname)}`;
}

export interface BreadcrumbItem {
  label: string;
  to?: string;
}

export function breadcrumbJsonLd(items: BreadcrumbItem[], pathname: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.label,
      item: item.to ? canonicalUrl(item.to) : canonicalUrl(pathname),
    })),
  };
}

export function faqJsonLd(faqs: Faq[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: { '@type': 'Answer', text: faq.answer },
    })),
  };
}

export function serviceJsonLd(input: {
  name: string;
  description: string;
  path: string;
  minPrice?: number;
  image?: string;
  areaServed?: string[];
}) {
  const service: Record<string, unknown> = {
    '@type': 'Service',
    name: input.name,
    description: input.description,
    serviceType: input.name,
    provider: { '@id': `${SITE_URL}/#organization` },
    url: canonicalUrl(input.path),
    areaServed: (input.areaServed?.length ? input.areaServed : ['Coimbatore', 'Tamil Nadu']).map((name) => ({
      '@type': 'City',
      name,
    })),
  };
  if (input.image) service.image = input.image;
  // Demo catalogue pricing is shown for transparency; never represented as a live guaranteed offer.
  if (typeof input.minPrice === 'number') {
    service.offers = {
      '@type': 'Offer',
      priceCurrency: 'INR',
      price: input.minPrice,
      description: 'Indicative demo package price from the seeded Tidy catalogue. Confirm current scope and pricing before booking.',
      url: canonicalUrl(input.path),
    };
  }
  return { '@context': 'https://schema.org', ...service };
}

export function articleJsonLd(input: {
  headline: string;
  description: string;
  path: string;
  image: string;
  datePublished: string;
  dateModified: string;
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: input.headline,
    description: input.description,
    image: input.image,
    datePublished: input.datePublished,
    dateModified: input.dateModified,
    author: { '@type': 'Organization', name: BUSINESS.name || SITE_NAME, '@id': `${SITE_URL}/#organization` },
    publisher: {
      '@type': 'Organization',
      '@id': `${SITE_URL}/#organization`,
      name: BUSINESS.name || SITE_NAME,
      url: SITE_URL,
      logo: { '@type': 'ImageObject', url: `${SITE_URL}/assets/brand/tidy-company-logo.png` },
    },
    mainEntityOfPage: { '@type': 'WebPage', '@id': canonicalUrl(input.path) },
  };
}

/**
 * Emits Organization + WebSite on every page. LocalBusiness is emitted only when
 * verified address and phone are supplied via environment configuration.
 */
export function coreJsonLd() {
  const org: Record<string, unknown> = {
    '@type': 'Organization',
    '@id': `${SITE_URL}/#organization`,
    name: BUSINESS.name || SITE_NAME,
    url: SITE_URL,
    logo: `${SITE_URL}/assets/brand/tidy-company-logo.png`,
  };
  if (BUSINESS.email) org.email = BUSINESS.email;
  if (BUSINESS.phone) org.telephone = BUSINESS.phone;
  // Only publish a physical address when it has been verified for public listing.
  if (BUSINESS.address) {
    org.address = { '@type': 'PostalAddress', streetAddress: BUSINESS.address };
  }

  const graph: Record<string, unknown>[] = [
    org,
    {
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      name: SITE_NAME,
      url: SITE_URL,
      publisher: { '@id': `${SITE_URL}/#organization` },
      potentialAction: {
        '@type': 'SearchAction',
        target: `${SITE_URL}/services?q={search_term_string}`,
        'query-input': 'required name=search_term_string',
      },
    },
  ];

  // Never publish LocalBusiness structured data without verified business details.
  if (BUSINESS.address && BUSINESS.phone) {
    graph.push({
      '@type': ['LocalBusiness', 'HomeAndConstructionBusiness'],
      '@id': `${SITE_URL}/#business`,
      name: BUSINESS.name || SITE_NAME,
      url: SITE_URL,
      telephone: BUSINESS.phone,
      address: { '@type': 'PostalAddress', streetAddress: BUSINESS.address },
      areaServed: { '@type': 'City', name: 'Coimbatore' },
      ...(BUSINESS.email ? { email: BUSINESS.email } : {}),
    });
  }

  return { '@context': 'https://schema.org', '@graph': graph };
}

export function defaultOgImage(): string {
  return DEFAULT_OG_IMAGE;
}
