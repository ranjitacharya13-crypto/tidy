export type BookingStatus = 'pending' | 'confirmed' | 'in_progress' | 'completed' | 'cancelled';

export interface User {
  id: string;
  name: string;
  email: string;
  phone?: string;
  role: 'customer' | 'admin';
  addressCount?: number;
  bookingCount?: number;
  createdAt: string;
}

export interface Category {
  id: string;
  slug: string;
  name: string;
  tagline: string;
  description: string;
  icon: string;
  accent: string;
  order: number;
  serviceCount: number;
  startingPrice: number;
}

export interface ServicePackage {
  id: string;
  name: string;
  description: string;
  price: number;
  durationMins: number;
  popular?: boolean;
}

export interface Service {
  id: string;
  slug: string;
  name: string;
  categorySlug: string;
  summary: string;
  description: string;
  basePrice: number;
  durationMins: number;
  rating: number;
  reviewCount: number;
  badge?: string;
  highlights: string[];
  includes: string[];
  excludes: string[];
  packages: ServicePackage[];
  popular: boolean;
}

export interface Address {
  id: string;
  label: string;
  contactName: string;
  phone: string;
  line1: string;
  line2?: string;
  city: string;
  state: string;
  pincode: string;
  isDefault: boolean;
  latitude?: number;
  longitude?: number;
  locationConfirmed?: boolean;
}

export interface GPSPosition {
  latitude: number;
  longitude: number;
  accuracy: number;
  altitude: number | null;
  altitudeAccuracy: number | null;
  heading: number | null;
  speed: number | null;
  timestamp: number;
}

export interface GeocodedAddress {
  formattedAddress: string;
  street: string | null;
  locality: string | null;
  city: string | null;
  district: string | null;
  state: string | null;
  postalCode: string | null;
  country: string | null;
  latitude: number;
  longitude: number;
}

export interface IPLocation {
  ip: string;
  city: string | null;
  region: string | null;
  regionCode: string | null;
  country: string | null;
  countryCode: string | null;
  latitude: number | null;
  longitude: number | null;
  zip: string | null;
  continent: string | null;
  continentCode: string | null;
  error?: string;
}

export interface LocationDetectionResult {
  position: GPSPosition;
  address?: GeocodedAddress;
  source: 'gps' | 'ip';
}

export interface BookingAddress {
  label: string;
  contactName: string;
  phone: string;
  line1: string;
  line2?: string;
  city: string;
  state: string;
  pincode: string;
}

export interface StatusChange {
  status: BookingStatus;
  at: string;
  note?: string;
  by?: string;
}

export interface Booking {
  id: string;
  reference: string;
  serviceSlug: string;
  serviceName: string;
  categorySlug: string;
  packageId: string;
  packageName: string;
  packagePrice: number;
  durationMins: number;
  date: string;
  slot: string;
  slotLabel: string;
  address: BookingAddress;
  notes?: string;
  status: BookingStatus;
  statusHistory: StatusChange[];
  total: number;
  createdAt: string;
  updatedAt: string;
  user?: { name: string; email: string; phone?: string };
}

export interface SlotAvailability {
  id: string;
  label: string;
  remaining: number;
  available: boolean;
}

export interface AdminStats {
  totalBookings: number;
  byStatus: Record<string, number>;
  customers: number;
  activeServices: number;
  revenue: number;
  upcoming: number;
}
