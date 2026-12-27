import axios, { AxiosError } from 'axios';
import { env } from '../config/env';

export interface ReverseGeocodeResult {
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

export interface GeocodingProvider {
  name: string;
  reverseGeocode(latitude: number, longitude: number): Promise<ReverseGeocodeResult>;
}

class PositionstackProvider implements GeocodingProvider {
  name = 'positionstack';
  private apiKey: string;
  private baseUrl = 'http://api.positionstack.com/v1/reverse';

  constructor() {
    this.apiKey = env.positionstackAccessKey ?? '';
  }

  isConfigured(): boolean {
    return !!this.apiKey;
  }

  async reverseGeocode(latitude: number, longitude: number): Promise<ReverseGeocodeResult> {
    if (!this.isConfigured()) {
      throw new Error('Positionstack API key not configured');
    }

    try {
      const response = await axios.get(this.baseUrl, {
        params: {
          access_key: this.apiKey,
          query: `${latitude},${longitude}`,
          limit: 1,
        },
        timeout: 5000,
      });

      const data = response.data;
      if (data.error) {
        throw new Error(data.error.message ?? 'Positionstack API error');
      }

      const result = data.data?.[0];
      if (!result) {
        throw new Error('No results from Positionstack');
      }

      return {
        formattedAddress: result.label ?? '',
        street: result.street ?? null,
        locality: result.neighbourhood ?? null,
        city: result.city ?? result.region ?? null,
        district: result.county ?? result.region ?? null,
        state: result.region ?? null,
        postalCode: result.postal_code ?? null,
        country: result.country ?? null,
        latitude: result.latitude,
        longitude: result.longitude,
      };
    } catch (error) {
      if (axios.isAxiosError(error)) {
        const axiosError = error as AxiosError;
        if (axiosError.code === 'ECONNABORTED') {
          throw new Error('Positionstack API timeout');
        }
        if (axiosError.response?.status === 429) {
          throw new Error('Positionstack rate limit exceeded');
        }
        if (axiosError.response?.status === 401) {
          throw new Error('Invalid Positionstack API key');
        }
      }
      throw error;
    }
  }
}

// Fallback provider using OpenStreetMap Nominatim (free, no API key required, but rate limited)
class NominatimProvider implements GeocodingProvider {
  name = 'nominatim';
  private baseUrl = 'https://nominatim.openstreetmap.org/reverse';
  private lastRequest = 0;
  private minInterval = 1100; // Nominatim requires max 1 request/second

  async reverseGeocode(latitude: number, longitude: number): Promise<ReverseGeocodeResult> {
    // Rate limiting
    const now = Date.now();
    const timeSinceLastRequest = now - this.lastRequest;
    if (timeSinceLastRequest < this.minInterval) {
      await new Promise((resolve) => setTimeout(resolve, this.minInterval - timeSinceLastRequest));
    }
    this.lastRequest = Date.now();

    try {
      const response = await axios.get(this.baseUrl, {
        params: {
          lat: latitude,
          lon: longitude,
          format: 'json',
          addressdetails: 1,
          accept_language: 'en',
        },
        timeout: 10000,
        headers: {
          'User-Agent': 'Tidy/1.0 (tidy-home-services@example.com)',
        },
      });

      const result = response.data;
      if (!result || result.error) {
        throw new Error(result.error?.message ?? 'No results from Nominatim');
      }

      const address = result.address ?? {};

      return {
        formattedAddress: result.display_name ?? '',
        street: address.road ?? address.street ?? address.pedestrian ?? null,
        locality: address.suburb ?? address.neighbourhood ?? address.quarter ?? null,
        city: address.city ?? address.town ?? address.village ?? address.municipality ?? address.county ?? null,
        district: address.county ?? address.state_district ?? null,
        state: address.state ?? null,
        postalCode: address.postcode ?? null,
        country: address.country ?? null,
        latitude: parseFloat(result.lat),
        longitude: parseFloat(result.lon),
      };
    } catch (error) {
      if (axios.isAxiosError(error)) {
        const axiosError = error as AxiosError;
        if (axiosError.code === 'ECONNABORTED') {
          throw new Error('Nominatim API timeout');
        }
        if (axiosError.response?.status === 429) {
          throw new Error('Nominatim rate limit exceeded');
        }
      }
      throw error;
    }
  }
}

// Provider factory
const providers: GeocodingProvider[] = [];

function initializeProviders(): GeocodingProvider[] {
  if (providers.length > 0) return providers;

  // Add Positionstack if configured
  const positionstack = new PositionstackProvider();
  if (positionstack.isConfigured()) {
    providers.push(positionstack);
  }

  // Always add Nominatim as fallback
  providers.push(new NominatimProvider());

  return providers;
}

export async function reverseGeocode(latitude: number, longitude: number): Promise<ReverseGeocodeResult> {
  const activeProviders = initializeProviders();
  let lastError: Error | null = null;

  for (const provider of activeProviders) {
    try {
      const result = await provider.reverseGeocode(latitude, longitude);
      return result;
    } catch (error) {
      lastError = error instanceof Error ? error : new Error(String(error));
      console.warn(`Geocoding provider ${provider.name} failed:`, lastError.message);
      continue;
    }
  }

  // Development fallback: return a mock address based on known coordinates
  // This allows the frontend to work during development when external APIs are unavailable
  if (process.env.NODE_ENV !== 'production') {
    console.warn('All geocoding providers failed, using development fallback');
    return getDevelopmentFallbackAddress(latitude, longitude);
  }

  throw lastError ?? new Error('All geocoding providers failed');
}

function getDevelopmentFallbackAddress(latitude: number, longitude: number): ReverseGeocodeResult {
  // Known coordinates for supported cities
  const cityCoords: Record<string, { city: string; state: string; lat: number; lng: number }> = {
    bengaluru: { city: 'Bengaluru', state: 'Karnataka', lat: 12.9716, lng: 77.5946 },
    mumbai: { city: 'Mumbai', state: 'Maharashtra', lat: 19.0760, lng: 72.8777 },
    'delhi ncr': { city: 'Delhi NCR', state: 'Delhi', lat: 28.7041, lng: 77.1025 },
    hyderabad: { city: 'Hyderabad', state: 'Telangana', lat: 17.3850, lng: 78.4867 },
    pune: { city: 'Pune', state: 'Maharashtra', lat: 18.5204, lng: 73.8567 },
    chennai: { city: 'Chennai', state: 'Tamil Nadu', lat: 13.0827, lng: 80.2707 },
    kolkata: { city: 'Kolkata', state: 'West Bengal', lat: 22.5726, lng: 88.3639 },
    ahmedabad: { city: 'Ahmedabad', state: 'Gujarat', lat: 23.0225, lng: 72.5714 },
    jaipur: { city: 'Jaipur', state: 'Rajasthan', lat: 26.9124, lng: 75.7873 },
    coimbatore: { city: 'Coimbatore', state: 'Tamil Nadu', lat: 11.0168, lng: 76.9558 },
  };

  // Find closest city
  let closest = cityCoords.bengaluru;
  let minDist = Infinity;
  
  for (const [, coords] of Object.entries(cityCoords)) {
    const dist = Math.sqrt(
      Math.pow(latitude - coords.lat, 2) + Math.pow(longitude - coords.lng, 2)
    );
    if (dist < minDist) {
      minDist = dist;
      closest = coords;
    }
  }

  return {
    formattedAddress: `${closest.city}, ${closest.state}, India`,
    street: null,
    locality: null,
    city: closest.city,
    district: closest.state,
    state: closest.state,
    postalCode: null,
    country: 'India',
    latitude,
    longitude,
  };
}

export function isReverseGeocodingConfigured(): boolean {
  const activeProviders = initializeProviders();
  // Check if we have at least Positionstack configured (Nominatim is always available but rate limited)
  return activeProviders.some((p) => p.name === 'positionstack' && (p as PositionstackProvider).isConfigured());
}