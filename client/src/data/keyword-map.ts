import { BLOG_POSTS, LOCATION_SEO, SERVICE_SEO } from './seo-content';
import { SEO_ROUTES, type SeoRouteMeta } from '../lib/seo';

export interface KeywordTarget {
  path: string;
  primary: string;
  secondary: string[];
  relatedPhrases: string[];
  intent: 'informational' | 'commercial' | 'transactional' | 'navigational';
  audience?: string;
  conversionPath?: string;
}

/** Coimbatore-focused targets mapped ONLY to real Tidy services/categories. No volume/difficulty claims. */
export const LOCAL_KEYWORD_TARGETS: Omit<KeywordTarget, 'path'>[] = [
  {
    primary: 'cleaning services in Coimbatore',
    secondary: ['home cleaning services in Coimbatore', 'professional home cleaning Coimbatore'],
    relatedPhrases: ['book home cleaning Coimbatore', 'deep cleaning services in Coimbatore'],
    intent: 'commercial',
    audience: 'Coimbatore households comparing cleaning options',
    conversionPath: '/services?category=cleaning -> /services/:slug -> booking flow',
  },
  {
    primary: 'deep cleaning services in Coimbatore',
    secondary: ['home deep cleaning Coimbatore', 'full home cleaning Coimbatore'],
    relatedPhrases: ['1 BHK deep cleaning', '2 BHK deep cleaning', 'move in deep cleaning'],
    intent: 'transactional',
    audience: 'Residents planning periodic/festival/move-in deep clean',
    conversionPath: '/services/deep-home-cleaning -> /service/deep-home-cleaning',
  },
  {
    primary: 'bathroom cleaning in Coimbatore',
    secondary: ['bathroom deep cleaning Coimbatore', 'bathroom stain removal Coimbatore'],
    relatedPhrases: ['tile and grout cleaning', 'bathroom descaling'],
    intent: 'transactional',
    audience: 'Homes with bathroom scale/stains',
    conversionPath: '/services/bathroom-deep-cleaning -> booking',
  },
  {
    primary: 'kitchen cleaning in Coimbatore',
    secondary: ['kitchen deep cleaning Coimbatore', 'kitchen degreasing service Coimbatore'],
    relatedPhrases: ['chimney exterior cleaning', 'kitchen sink and tile cleaning'],
    intent: 'transactional',
    audience: 'Homes with kitchen grease/oil buildup',
    conversionPath: '/services/kitchen-deep-cleaning -> booking',
  },
  {
    primary: 'pest control services in Coimbatore',
    secondary: ['cockroach control Coimbatore', 'termite treatment Coimbatore', 'bed bug treatment Coimbatore'],
    relatedPhrases: ['general pest control', 'home pest treatment'],
    intent: 'transactional',
    audience: 'Households with active pest issues',
    conversionPath: '/services?category=pest-control -> service page -> booking',
  },
  {
    primary: 'electrician in Coimbatore',
    secondary: ['fan installation Coimbatore', 'switch socket repair Coimbatore', 'wiring inspection Coimbatore'],
    relatedPhrases: ['light installation', 'inverter installation'],
    intent: 'transactional',
    audience: 'Homes needing electrical repairs/installations',
    conversionPath: '/services?category=electrician -> service page -> booking',
  },
  {
    primary: 'plumber in Coimbatore',
    secondary: ['tap repair Coimbatore', 'leak repair Coimbatore', 'drain cleaning Coimbatore'],
    relatedPhrases: ['toilet flush repair', 'water tank cleaning Coimbatore'],
    intent: 'transactional',
    audience: 'Homes needing plumbing repairs/maintenance',
    conversionPath: '/services?category=plumbing -> service page -> booking',
  },
];

export const KEYWORD_MAP: Record<string, KeywordTarget> = {};

export function buildKeywordMap(routes: SeoRouteMeta[]) {
  for (const route of routes) {
    const slug = route.path.split('/').filter(Boolean).pop() ?? '';
    if (route.path === '/') {
      KEYWORD_MAP[route.path] = {
        path: route.path,
        primary: 'home cleaning and maintenance services in Coimbatore',
        secondary: ['cleaning services in Coimbatore', 'electrician in Coimbatore', 'plumber in Coimbatore', 'pest control in Coimbatore'],
        relatedPhrases: ['book home services online', 'Tidy home services'],
        intent: 'commercial',
        audience: 'Coimbatore homeowners/renters looking to book home care',
        conversionPath: '/ -> /services or /services/:slug -> booking',
      };
    } else if (route.path.startsWith('/services/') && SERVICE_SEO[slug]) {
      KEYWORD_MAP[route.path] = {
        path: route.path,
        primary: `${SERVICE_SEO[slug].keyword.toLowerCase()} in Coimbatore`,
        secondary: SERVICE_SEO[slug].secondaryKeywords,
        relatedPhrases: ['book online', 'service inclusions and pricing', 'Coimbatore home service'],
        intent: 'transactional',
        audience: 'Users ready to compare scope and book a specific service',
        conversionPath: `${route.path} -> /service/${slug} -> booking`,
      };
    } else if (route.path.startsWith('/locations/') && LOCATION_SEO[slug]) {
      KEYWORD_MAP[route.path] = {
        path: route.path,
        primary: LOCATION_SEO[slug].keyword.toLowerCase(),
        secondary: ['home cleaning services', 'pest control', 'electrician', 'plumber'],
        relatedPhrases: [LOCATION_SEO[slug].city, LOCATION_SEO[slug].state, 'book home services'],
        intent: 'commercial',
        audience: `Residents in ${LOCATION_SEO[slug].city} looking for home services`,
        conversionPath: `${route.path} -> /services/:slug -> booking`,
      };
    } else if (route.path.startsWith('/blog/')) {
      const post = BLOG_POSTS.find((item) => item.slug === slug);
      if (post) {
        KEYWORD_MAP[route.path] = {
          path: route.path,
          primary: post.keywords[0],
          secondary: post.keywords.slice(1),
          relatedPhrases: ['home care guide', 'cleaning tips Coimbatore'],
          intent: 'informational',
          audience: 'Users researching before booking',
          conversionPath: `${route.path} -> related /services/:slug`,
        };
      }
    } else {
      KEYWORD_MAP[route.path] = {
        path: route.path,
        primary: route.title.split('|')[0].trim(),
        secondary: [],
        relatedPhrases: [],
        intent: route.path === '/services' ? 'commercial' : 'navigational',
        audience: 'Users navigating Tidy',
        conversionPath: route.path,
      };
    }
  }
  return KEYWORD_MAP;
}

buildKeywordMap(SEO_ROUTES);
