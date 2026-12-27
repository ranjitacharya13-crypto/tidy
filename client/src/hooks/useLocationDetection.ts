import { useCallback, useState } from 'react';
import { useToast } from '../context/ToastContext';
import { api } from '../lib/api';
import type { GPSPosition, GeocodedAddress, IPLocation } from '../types';
import {
  getCurrentPosition,
  reverseGeocode as clientReverseGeocode,
  detectLocationViaIP,
  detectLocation,
  isSecureContext,
} from '../lib/geolocation';

export function useLocationDetection() {
  const { push } = useToast();
  const [detecting, setDetecting] = useState(false);
  const [gpsPosition, setGpsPosition] = useState<GPSPosition | null>(null);
  const [detectedAddress, setDetectedAddress] = useState<GeocodedAddress | null>(null);
  const [ipLocation, setIpLocation] = useState<IPLocation | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [source, setSource] = useState<'gps' | 'ip' | null>(null);

  const detectGPS = useCallback(async () => {
    if (!isSecureContext()) {
      setError('GPS detection requires HTTPS or localhost. Please use a secure connection.');
      push('GPS requires secure context', 'error');
      return;
    }

    setDetecting(true);
    setError(null);

    try {
      const position = await getCurrentPosition();
      setGpsPosition(position);

      // Try reverse geocoding
      try {
        const address = await clientReverseGeocode(position.latitude, position.longitude);
        setDetectedAddress(address);
      } catch (geocodeError) {
        console.warn('Reverse geocoding failed:', geocodeError);
      }

      setSource('gps');
      push('Location detected via GPS', 'success');
    } catch (err) {
      const message = err instanceof Error ? err.message : 'GPS detection failed';
      setError(message);
      push(message, 'error');
    } finally {
      setDetecting(false);
    }
  }, [push]);

  const detectIP = useCallback(async () => {
    setDetecting(true);
    setError(null);

    try {
      const result = await detectLocationViaIP();
      setIpLocation({
        ip: result.position.latitude ? 'detected' : 'unknown',
        city: result.address?.city ?? null,
        region: result.address?.state ?? null,
        regionCode: null,
        country: result.address?.country ?? null,
        countryCode: null,
        latitude: result.position.latitude,
        longitude: result.position.longitude,
        zip: result.address?.postalCode ?? null,
        continent: null,
        continentCode: null,
      });
      setGpsPosition(result.position);
      if (result.address) {
        setDetectedAddress(result.address);
      }
      setSource('ip');
      push('Approximate location detected via IP', 'success');
    } catch (err) {
      const message = err instanceof Error ? err.message : 'IP detection failed';
      setError(message);
      push(message, 'error');
    } finally {
      setDetecting(false);
    }
  }, [push]);

  const detectAuto = useCallback(async () => {
    if (!isSecureContext()) {
      return detectIP();
    }
    setDetecting(true);
    setError(null);

    try {
      const result = await detectLocation();
      setGpsPosition(result.position);
      if (result.address) {
        setDetectedAddress(result.address);
      }
      setSource(result.source);
      push(`Location detected via ${result.source.toUpperCase()}`, 'success');
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Location detection failed';
      setError(message);
      push(message, 'error');
    } finally {
      setDetecting(false);
    }
  }, [detectIP, push]);

  const confirmAddress = useCallback(
    async (addressData: Partial<GeocodedAddress> & { label: string; contactName: string; phone: string }) => {
      const addressToSave = {
        ...addressData,
        line1: addressData.street ?? '',
        city: addressData.city ?? '',
        state: addressData.state ?? '',
        pincode: addressData.postalCode ?? '',
        latitude: addressData.latitude,
        longitude: addressData.longitude,
        locationConfirmed: true,
      };

      const response = await api.post<{ address: any }>('/addresses', addressToSave);
      push('Address saved and confirmed', 'success');
      return response.data.address;
    },
    [push],
  );

  const reset = useCallback(() => {
    setGpsPosition(null);
    setDetectedAddress(null);
    setIpLocation(null);
    setError(null);
    setSource(null);
  }, []);

  return {
    detecting,
    gpsPosition,
    detectedAddress,
    ipLocation,
    error,
    source,
    detectGPS,
    detectIP,
    detectAuto,
    confirmAddress,
    reset,
    isSecureContext: isSecureContext(),
  };
}