import { api } from './api';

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

export interface GeolocationError {
  code: number;
  message: string;
  name: 'GeolocationPositionError';
}

export interface LocationDetectionResult {
  position: GPSPosition;
  address?: GeocodedAddress;
  source: 'gps' | 'ip';
}

// Check if we're in a secure context (required for geolocation in production)
export function isSecureContext(): boolean {
  if (typeof window === 'undefined') return false;
  return window.isSecureContext || location.hostname === 'localhost' || location.hostname === '127.0.0.1';
}

// Request GPS position with options
export function getCurrentPosition(options?: PositionOptions): Promise<GPSPosition> {
  return new Promise((resolve, reject) => {
    if (!navigator.geolocation) {
      reject({
        code: 0,
        message: 'Geolocation is not supported by this browser',
        name: 'GeolocationPositionError',
      } as GeolocationError);
      return;
    }

    if (!isSecureContext()) {
      reject({
        code: 0,
        message: 'Geolocation requires a secure context (HTTPS or localhost)',
        name: 'GeolocationPositionError',
      } as GeolocationError);
      return;
    }

    const defaultOptions: PositionOptions = {
      enableHighAccuracy: true,
      timeout: 15000,
      maximumAge: 0,
      ...options,
    };

    navigator.geolocation.getCurrentPosition(
      (position) => {
        resolve({
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
          accuracy: position.coords.accuracy,
          altitude: position.coords.altitude,
          altitudeAccuracy: position.coords.altitudeAccuracy,
          heading: position.coords.heading,
          speed: position.coords.speed,
          timestamp: position.timestamp,
        });
      },
      (error) => {
        let message = 'Unable to retrieve your location';
        switch (error.code) {
          case error.PERMISSION_DENIED:
            message = 'Location permission was denied. Please enable location access in your browser settings.';
            break;
          case error.POSITION_UNAVAILABLE:
            message = 'Location information is unavailable. Please try again.';
            break;
          case error.TIMEOUT:
            message = 'Location request timed out. Please try again.';
            break;
        }
        reject({
          code: error.code,
          message,
          name: 'GeolocationPositionError',
        } as GeolocationError);
      },
      defaultOptions,
    );
  });
}

// Watch position for live tracking
export function watchPosition(
  onPosition: (position: GPSPosition) => void,
  onError: (error: GeolocationError) => void,
  options?: PositionOptions,
): number {
  if (!navigator.geolocation) {
    throw new Error('Geolocation is not supported');
  }

  const defaultOptions: PositionOptions = {
    enableHighAccuracy: true,
    timeout: 10000,
    maximumAge: 5000,
    ...options,
  };

  return navigator.geolocation.watchPosition(
    (position) => {
      onPosition({
        latitude: position.coords.latitude,
        longitude: position.coords.longitude,
        accuracy: position.coords.accuracy,
        altitude: position.coords.altitude,
        altitudeAccuracy: position.coords.altitudeAccuracy,
        heading: position.coords.heading,
        speed: position.coords.speed,
        timestamp: position.timestamp,
      });
    },
    (error) => {
      let message = 'Unable to track location';
      switch (error.code) {
        case error.PERMISSION_DENIED:
          message = 'Location permission was denied';
          break;
        case error.POSITION_UNAVAILABLE:
          message = 'Location information is unavailable';
          break;
        case error.TIMEOUT:
          message = 'Location request timed out';
          break;
      }
      onError({
        code: error.code,
        message,
        name: 'GeolocationPositionError',
      } as GeolocationError);
    },
    defaultOptions,
  );
}

export function clearWatch(watchId: number): void {
  navigator.geolocation.clearWatch(watchId);
}

// Reverse geocode using backend API (which uses Positionstack or other provider)
export async function reverseGeocode(latitude: number, longitude: number): Promise<GeocodedAddress> {
  const response = await api.get<{ address: GeocodedAddress }>('/location/reverse-geocode', {
    params: { lat: latitude, lng: longitude },
  });
  return response.data.address;
}

// Detect location via IP (fallback)
export async function detectLocationViaIP(): Promise<LocationDetectionResult> {
  const response = await api.get<{ location: any }>('/location/ip-detect');
  const loc = response.data.location;

  if (!loc.latitude || !loc.longitude) {
    throw new Error('IP-based location detection returned no coordinates');
  }

  return {
    position: {
      latitude: loc.latitude,
      longitude: loc.longitude,
      accuracy: 50000, // IP-based accuracy is approximate (~50km)
      altitude: null,
      altitudeAccuracy: null,
      heading: null,
      speed: null,
      timestamp: Date.now(),
    },
    address: loc.city
      ? {
          formattedAddress: [loc.city, loc.region, loc.country].filter(Boolean).join(', '),
          street: null,
          locality: null,
          city: loc.city,
          district: loc.region,
          state: loc.region,
          postalCode: loc.zip,
          country: loc.country,
          latitude: loc.latitude,
          longitude: loc.longitude,
        }
      : undefined,
    source: 'ip',
  };
}

// Detect location with GPS first, fallback to IP
export async function detectLocation(): Promise<LocationDetectionResult> {
  try {
    const position = await getCurrentPosition();
    let address: GeocodedAddress | undefined;

    try {
      address = await reverseGeocode(position.latitude, position.longitude);
    } catch (geocodeError) {
      console.warn('Reverse geocoding failed:', geocodeError);
    }

    return { position, address, source: 'gps' };
  } catch (gpsError) {
    console.warn('GPS detection failed, falling back to IP:', gpsError);
    return detectLocationViaIP();
  }
}

// Validate coordinates
export function isValidCoordinate(lat: number, lng: number): boolean {
  return (
    typeof lat === 'number' &&
    typeof lng === 'number' &&
    !isNaN(lat) &&
    !isNaN(lng) &&
    lat >= -90 &&
    lat <= 90 &&
    lng >= -180 &&
    lng <= 180
  );
}

// Calculate distance between two coordinates (Haversine formula) - returns km
export function calculateDistance(lat1: number, lng1: number, lat2: number, lng2: number): number {
  const R = 6371; // Earth's radius in km
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLng = ((lng2 - lng1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((lat1 * Math.PI) / 180) * Math.cos((lat2 * Math.PI) / 180) *
    Math.sin(dLng / 2) * Math.sin(dLng / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}