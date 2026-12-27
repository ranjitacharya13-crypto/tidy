import snapshot from './catalog-snapshot.json';

export interface SnapshotCategory {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  icon: string;
  accent: string;
  order: number;
}

export interface SnapshotPackage {
  id: string;
  name: string;
  description: string;
  price: number;
  durationMins: number;
  popular?: boolean;
}

export interface SnapshotService {
  slug: string;
  name: string;
  categorySlug: string;
  summary: string;
  description: string;
  badge: string | null;
  highlights: string[];
  includes: string[];
  excludes: string[];
  packages: SnapshotPackage[];
  popular: boolean;
  rating: number;
  reviewCount: number;
}

export const CATEGORIES = snapshot.categories as SnapshotCategory[];
export const SERVICES = snapshot.services as SnapshotService[];

export function categoryBySlug(slug: string): SnapshotCategory | undefined {
  return CATEGORIES.find((category) => category.slug === slug);
}

export function serviceBySlug(slug: string): SnapshotService | undefined {
  return SERVICES.find((service) => service.slug === slug);
}

export function servicesByCategory(slug: string): SnapshotService[] {
  return SERVICES.filter((service) => service.categorySlug === slug);
}

export function minPrice(service: SnapshotService): number {
  return Math.min(...service.packages.map((pkg) => pkg.price));
}
