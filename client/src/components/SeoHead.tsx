import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { getSeoMeta, canonicalUrl, coreJsonLd, defaultOgImage } from '../lib/seo';
import { SITE_NAME } from '../data/seo-content';

const PRIVATE_ROUTE = /^\/(login|register|account|bookings|admin|landing)(\/|$)/;

export function isIndexableRoute(pathname: string): boolean {
  if (PRIVATE_ROUTE.test(pathname)) return false;
  if (/^\/service\/[^/]+\/book\/?$/.test(pathname)) return false;
  return Boolean(getSeoMeta(pathname));
}

function upsertMeta(selector: string, attr: 'name' | 'property', key: string, content: string) {
  let element = document.head.querySelector<HTMLMetaElement>(selector);
  if (!element) {
    element = document.createElement('meta');
    element.setAttribute(attr, key);
    element.setAttribute('data-tidy-seo', 'true');
    document.head.appendChild(element);
  }
  element.setAttribute('content', content);
}

function upsertLink(rel: string, href: string) {
  let element = document.head.querySelector<HTMLLinkElement>(`link[rel="${rel}"]`);
  if (!element) {
    element = document.createElement('link');
    element.setAttribute('rel', rel);
    element.setAttribute('data-tidy-seo', 'true');
    document.head.appendChild(element);
  }
  element.setAttribute('href', href);
}

function upsertJsonLd(id: string, data: unknown) {
  let element = document.getElementById(id) as HTMLScriptElement | null;
  if (!element) {
    element = document.createElement('script');
    element.type = 'application/ld+json';
    element.id = id;
    element.setAttribute('data-tidy-seo', 'true');
    document.head.appendChild(element);
  }
  element.textContent = JSON.stringify(data);
}

/**
 * Single source of page metadata. Mounted once inside BrowserRouter so every
 * route change updates title, description, canonical, robots, Open Graph and
 * core Organization / WebSite (and eligible LocalBusiness) structured data.
 */
export function SeoHead() {
  const { pathname } = useLocation();

  useEffect(() => {
    const meta = getSeoMeta(pathname);
    const indexable = isIndexableRoute(pathname);
    const title = meta?.title ?? `${SITE_NAME} | Home Services`;
    const description =
      meta?.description ??
      'Explore home cleaning and maintenance services with Tidy and book a convenient slot online.';
    const canonical = canonicalUrl(pathname);
    const image = meta?.image ?? defaultOgImage();
    const type = pathname.startsWith('/blog/') ? 'article' : 'website';
    const robots = indexable ? 'index, follow, max-image-preview:large' : 'noindex, nofollow';

    document.documentElement.lang = 'en';
    document.title = title;

    upsertMeta('meta[name="description"]', 'name', 'description', description);
    upsertMeta('meta[name="robots"]', 'name', 'robots', robots);
    upsertMeta('meta[property="og:type"]', 'property', 'og:type', type);
    upsertMeta('meta[property="og:title"]', 'property', 'og:title', title);
    upsertMeta('meta[property="og:description"]', 'property', 'og:description', description);
    upsertMeta('meta[property="og:image"]', 'property', 'og:image', image);
    upsertMeta('meta[property="og:url"]', 'property', 'og:url', canonical);
    upsertMeta('meta[property="og:site_name"]', 'property', 'og:site_name', SITE_NAME);
    upsertMeta('meta[name="twitter:card"]', 'name', 'twitter:card', 'summary_large_image');
    upsertMeta('meta[name="twitter:title"]', 'name', 'twitter:title', title);
    upsertMeta('meta[name="twitter:description"]', 'name', 'twitter:description', description);
    upsertMeta('meta[name="twitter:image"]', 'name', 'twitter:image', image);

    const verification = (import.meta.env.VITE_GSC_VERIFICATION || '').trim();
    if (verification) {
      upsertMeta('meta[name="google-site-verification"]', 'name', 'google-site-verification', verification);
    }

    upsertLink('canonical', canonical);
    upsertJsonLd('tidy-core-jsonld', coreJsonLd());
  }, [pathname]);

  return null;
}
