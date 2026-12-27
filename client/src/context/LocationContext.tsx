import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import { api } from '../lib/api';
import type { GeocodedAddress } from '../types';

export interface City {
  name: string;
  state: string;
}

export const CITIES: City[] = [
  { name: 'Bengaluru', state: 'Karnataka' },
  { name: 'Mumbai', state: 'Maharashtra' },
  { name: 'Delhi NCR', state: 'Delhi' },
  { name: 'Hyderabad', state: 'Telangana' },
  { name: 'Pune', state: 'Maharashtra' },
  { name: 'Chennai', state: 'Tamil Nadu' },
  { name: 'Kolkata', state: 'West Bengal' },
  { name: 'Ahmedabad', state: 'Gujarat' },
  { name: 'Jaipur', state: 'Rajasthan' },
  { name: 'Coimbatore', state: 'Tamil Nadu' },
];

const STORAGE_KEY = 'tidy_city';

interface LocationContextValue {
  city: City;
  setCity: (city: City) => void;
  pickerOpen: boolean;
  openPicker: () => void;
  closePicker: () => void;
  // GPS detection
  detectingLocation: boolean;
  detectionError: string | null;
  detectionSource: 'gps' | 'ip' | null;
  detectedCity: City | null;
  detectLocation: () => Promise<void>;
  confirmDetectedCity: () => void;
  dismissDetection: () => void;
  clearError: () => void;
}

const LocationContext = createContext<LocationContextValue | undefined>(undefined);

// Normalize city name for matching (case-insensitive, trim)
function normalizeCityName(name: string): string {
  return name.trim().toLowerCase().replace(/\s+/g, ' ');
}

// Match detected city/state with supported cities
function matchSupportedCity(city: string | null, state: string | null): City | null {
  if (!city) return null;
  
  const normalizedDetected = normalizeCityName(city);
  const normalizedState = state ? normalizeCityName(state) : '';
  
  // First try exact city match
  const exactMatch = CITIES.find((c) => 
    normalizeCityName(c.name) === normalizedDetected
  );
  if (exactMatch) return exactMatch;
  
  // Try city + state match for ambiguous names
  if (normalizedState) {
    const stateMatch = CITIES.find((c) => 
      normalizeCityName(c.name) === normalizedDetected && 
      normalizeCityName(c.state) === normalizedState
    );
    if (stateMatch) return stateMatch;
  }
  
  // Try partial match (e.g., "Delhi" matches "Delhi NCR")
  const partialMatch = CITIES.find((c) => 
    normalizeCityName(c.name).includes(normalizedDetected) ||
    normalizedDetected.includes(normalizeCityName(c.name))
  );
  if (partialMatch) return partialMatch;
  
  return null;
}

function readStoredCity(): City {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return CITIES[0];
    const parsed = JSON.parse(raw) as City;
    const match = CITIES.find((city) => city.name === parsed.name);
    return match ?? CITIES[0];
  } catch {
    return CITIES[0];
  }
}

// Geolocation API functions
async function getCurrentPosition(): Promise<{ latitude: number; longitude: number; accuracy: number }> {
  return new Promise((resolve, reject) => {
    if (!navigator.geolocation) {
      reject(new Error('Geolocation is not supported by this browser'));
      return;
    }
    
    if (!window.isSecureContext && location.hostname !== 'localhost' && location.hostname !== '127.0.0.1') {
      reject(new Error('GPS detection requires HTTPS or localhost'));
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        resolve({
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
          accuracy: position.coords.accuracy,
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
        reject(new Error(message));
      },
      {
        enableHighAccuracy: true,
        timeout: 15000,
        maximumAge: 0,
      }
    );
  });
}

async function reverseGeocode(latitude: number, longitude: number): Promise<GeocodedAddress | null> {
  try {
    const response = await api.get<{ address: GeocodedAddress }>('/location/reverse-geocode', {
      params: { lat: latitude, lng: longitude },
    });
    return response.data.address;
  } catch (error) {
    console.warn('Reverse geocoding failed:', error);
    return null;
  }
}

async function detectLocationViaIP(): Promise<{ city: string | null; state: string | null }> {
  try {
    const response = await api.get<{ location: { city: string | null; region: string | null } }>('/location/ip-detect');
    return {
      city: response.data.location?.city ?? null,
      state: response.data.location?.region ?? null,
    };
  } catch (error) {
    console.warn('IP detection failed:', error);
    return { city: null, state: null };
  }
}

export function LocationProvider({ children }: { children: ReactNode }) {
  const [city, setCityState] = useState<City>(readStoredCity);
  const [pickerOpen, setPickerOpen] = useState(false);
  const [detectingLocation, setDetectingLocation] = useState(false);
  const [detectionError, setDetectionError] = useState<string | null>(null);
  const [detectionSource, setDetectionSource] = useState<'gps' | 'ip' | null>(null);
  const [detectedCity, setDetectedCity] = useState<City | null>(null);

  const setCity = useCallback((next: City) => {
    setCityState(next);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    setPickerOpen(false);
    // Clear detection state when user manually selects a city
    setDetectedCity(null);
    setDetectionSource(null);
    setDetectionError(null);
  }, []);

  const detectLocation = useCallback(async () => {
    setDetectingLocation(true);
    setDetectionError(null);
    setDetectionSource(null);
    setDetectedCity(null);

    try {
      // Try GPS first
      let position: { latitude: number; longitude: number; accuracy: number } | null = null;
      let address: GeocodedAddress | null = null;
      let source: 'gps' | 'ip' = 'gps';

      try {
        position = await getCurrentPosition();
        address = await reverseGeocode(position.latitude, position.longitude);
      } catch (gpsError) {
        // GPS failed, try IP detection
        source = 'ip';
        const ipResult = await detectLocationViaIP();
        if (ipResult.city) {
          const matched = matchSupportedCity(ipResult.city, ipResult.state);
          if (matched) {
            setDetectedCity(matched);
            setDetectionSource('ip');
            setDetectingLocation(false);
            return;
          }
        }
        throw gpsError; // Re-throw GPS error if IP also fails to match
      }

      if (!position) {
        throw new Error('Could not determine location');
      }

      // Try to match with supported cities
      let matched: City | null = null;
      
      // First try reverse geocoded address
      if (address?.city || address?.state) {
        matched = matchSupportedCity(address.city, address.state);
      }
      
      // If no match, try IP detection as fallback for city matching
      if (!matched) {
        const ipResult = await detectLocationViaIP();
        if (ipResult.city) {
          matched = matchSupportedCity(ipResult.city, ipResult.state);
        }
      }

      if (matched) {
        setDetectedCity(matched);
        setDetectionSource(source);
      } else {
        // Location detected but not in supported cities
        setDetectionError(
          `We detected your location (${address?.city ?? 'unknown city'}), but we don't currently offer services there. Please choose a city manually.`
        );
        setDetectionSource(source);
      }
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Location detection failed';
      setDetectionError(message);
    } finally {
      setDetectingLocation(false);
    }
  }, []);

  const confirmDetectedCity = useCallback(() => {
    if (detectedCity) {
      setCityState(detectedCity);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(detectedCity));
      setDetectedCity(null);
      setDetectionSource(null);
      setDetectionError(null);
      setPickerOpen(false);
    }
  }, [detectedCity]);

  const dismissDetection = useCallback(() => {
    setDetectedCity(null);
    setDetectionSource(null);
    setDetectionError(null);
  }, []);

  const clearError = useCallback(() => {
    setDetectionError(null);
  }, []);

  const value = useMemo(
    () => ({
      city,
      setCity,
      pickerOpen,
      openPicker: () => {
        setPickerOpen(true);
        // Clear detection state when opening picker
        setDetectedCity(null);
        setDetectionSource(null);
        setDetectionError(null);
      },
      closePicker: () => setPickerOpen(false),
      detectingLocation,
      detectionError,
      detectionSource,
      detectedCity,
      detectLocation,
      confirmDetectedCity,
      dismissDetection,
      clearError,
    }),
    [
      city,
      setCity,
      pickerOpen,
      detectingLocation,
      detectionError,
      detectionSource,
      detectedCity,
      detectLocation,
      confirmDetectedCity,
      dismissDetection,
      clearError,
    ],
  );

  return <LocationContext.Provider value={value}>{children}</LocationContext.Provider>;
}

export function useLocation(): LocationContextValue {
  const context = useContext(LocationContext);
  if (!context) throw new Error('useLocation must be used inside LocationProvider');
  return context;
}
