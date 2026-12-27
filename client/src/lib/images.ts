const CATEGORY_IMAGES: Record<string, string> = {
  cleaning:
    'https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=1200&q=80',
  electrician:
    'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=1200&q=80',
  plumbing:
    'https://images.unsplash.com/photo-1607472586893-edb57bdc0e39?auto=format&fit=crop&w=1200&q=80',
  'ac-service':
    'https://images.unsplash.com/photo-1621905252507-b35492cc74b4?auto=format&fit=crop&w=1200&q=80',
  'appliance-repair':
    'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1200&q=80',
  'pest-control':
    'https://images.unsplash.com/photo-1632935190501-b2a6b9a63f95?auto=format&fit=crop&w=1200&q=80',
  painting:
    'https://images.unsplash.com/photo-1562259929-b4e1fd3aef09?auto=format&fit=crop&w=1200&q=80',
  'salon-at-home':
    'https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=1200&q=80',
  carpentry:
    'https://images.unsplash.com/photo-1452860606245-08befc0ff44b?auto=format&fit=crop&w=1200&q=80',
  'spa-massage':
    'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&w=1200&q=80',
};

const FALLBACK =
  'https://images.unsplash.com/photo-1527515637462-cff94eecc1ac?auto=format&fit=crop&w=1200&q=80';

const SERVICE_IMAGES: Record<string, string> = {
  'deep-home-cleaning':
    'https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=1200&q=80',
  'bathroom-deep-cleaning':
    'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=1200&q=80',
  'kitchen-deep-cleaning':
    'https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=1200&q=80',
  'sofa-carpet-cleaning':
    'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=1200&q=80',
  'move-in-cleaning':
    'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
};

export const HERO_IMAGE =
  'https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=1600&q=85';

/** Illustrative category imagery — not customer project photographs. */
export const ILLUSTRATIVE_GALLERY = [
  {
    src: 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=900&q=80',
    alt: 'Illustrative photograph of a clean, bright living room being tidied',
    label: 'Home cleaning',
    to: '/services/deep-home-cleaning',
  },
  {
    src: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=900&q=80',
    alt: 'Illustrative photograph of a clean bathroom with polished fittings',
    label: 'Bathroom cleaning',
    to: '/services/bathroom-deep-cleaning',
  },
  {
    src: 'https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=900&q=80',
    alt: 'Illustrative photograph of an organized kitchen counter and sink',
    label: 'Kitchen cleaning',
    to: '/services/kitchen-deep-cleaning',
  },
  {
    src: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=900&q=80',
    alt: 'Illustrative photograph of a clean upholstered sofa in a living room',
    label: 'Sofa & carpet care',
    to: '/services/sofa-carpet-cleaning',
  },
];

export function imageForCategory(slug: string): string {
  return CATEGORY_IMAGES[slug] ?? FALLBACK;
}

export function imageForService(slug: string, categorySlug: string): string {
  return SERVICE_IMAGES[slug] ?? imageForCategory(categorySlug);
}
