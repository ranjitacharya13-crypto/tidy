import { useEffect, useRef, useState } from 'react';
import * as L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { MapPin } from 'lucide-react';
import type { GPSPosition } from '../types';

// Fix Leaflet default icon issue
const DefaultIcon = L.icon({
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41],
});

L.Marker.prototype.options.icon = DefaultIcon;

interface TrackingMapProps {
  customerLocation?: GPSPosition | null;
  professionalLocation?: { latitude: number; longitude: number; accuracy?: number } | null;
  destinationAddress?: string;
  center?: { lat: number; lng: number };
  zoom?: number;
  height?: string;
  interactive?: boolean;
  showAccuracy?: boolean;
}

export function TrackingMap({
  customerLocation,
  professionalLocation,
  destinationAddress,
  center,
  zoom = 15,
  height = '300px',
  interactive = false,
  showAccuracy = true,
}: TrackingMapProps) {
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);
  const customerMarkerRef = useRef<L.Marker | null>(null);
  const professionalMarkerRef = useRef<L.Marker | null>(null);
  const accuracyCircleRef = useRef<L.Circle | null>(null);
  const [mapLoaded, setMapLoaded] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Initialize map
  useEffect(() => {
    if (!mapRef.current || mapInstanceRef.current) return;

    try {
      const map = L.map(mapRef.current, {
        zoomControl: true,
        scrollWheelZoom: interactive,
        dragging: interactive,
        touchZoom: interactive,
        doubleClickZoom: interactive,
        boxZoom: interactive,
        keyboard: interactive,
      }).setView(
        center ?? (customerLocation ? [customerLocation.latitude, customerLocation.longitude] : [12.9716, 77.5946]),
        zoom,
      );

      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        maxZoom: 19,
        attribution: '© OpenStreetMap contributors',
      }).addTo(map);

      mapInstanceRef.current = map;
      setMapLoaded(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load map');
    }

    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }
    };
  }, []);

  // Update customer marker
  useEffect(() => {
    if (!mapInstanceRef.current || !customerLocation) return;

    const { latitude, longitude } = customerLocation;

    if (customerMarkerRef.current) {
      customerMarkerRef.current.setLatLng([latitude, longitude]);
    } else {
      const homeIcon = L.divIcon({
        className: 'custom-marker',
        html: `
          <div style="
            background: #059669;
            width: 36px;
            height: 36px;
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            border: 3px solid white;
            box-shadow: 0 2px 8px rgba(0,0,0,0.2);
          ">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
              <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
              <circle cx="12" cy="10" r="3"></circle>
            </svg>
          </div>
        `,
        iconSize: [36, 36],
        iconAnchor: [18, 36],
      });

      customerMarkerRef.current = L.marker([latitude, longitude], { icon: homeIcon })
        .addTo(mapInstanceRef.current)
        .bindPopup(`<strong>Your Location</strong><br/>${destinationAddress ?? ''}`);
    }

    // Auto-fit bounds if both locations exist
    if (professionalLocation && mapInstanceRef.current) {
      const bounds = L.latLngBounds([
        [latitude, longitude],
        [professionalLocation.latitude, professionalLocation.longitude],
      ]);
      mapInstanceRef.current.fitBounds(bounds, { padding: [50, 50], maxZoom: 16 });
    }
  }, [customerLocation, destinationAddress, professionalLocation]);

  // Update professional marker
  useEffect(() => {
    if (!mapInstanceRef.current || !professionalLocation) {
      if (professionalMarkerRef.current) {
        professionalMarkerRef.current.remove();
        professionalMarkerRef.current = null;
      }
      if (accuracyCircleRef.current) {
        accuracyCircleRef.current.remove();
        accuracyCircleRef.current = null;
      }
      return;
    }

    const { latitude, longitude, accuracy } = professionalLocation;

    if (professionalMarkerRef.current) {
      professionalMarkerRef.current.setLatLng([latitude, longitude]);
      if (accuracy && showAccuracy && accuracyCircleRef.current) {
        accuracyCircleRef.current.setLatLng([latitude, longitude]).setRadius(accuracy);
      }
    } else {
      const truckIcon = L.divIcon({
        className: 'custom-marker',
        html: `
          <div style="
            background: #2563eb;
            width: 36px;
            height: 36px;
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            border: 3px solid white;
            box-shadow: 0 2px 8px rgba(0,0,0,0.2);
            animation: pulse 2s infinite;
          ">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
              <path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-.1-2.5.5C11.8 10.3 11 11.1 11 12s.2 1.7.5 2.5c0 .6.4 1 1 1h10c.6 0 1-.4 1-1v-3c0-.6-.4-1-1-1z"></path>
              <path d="M5 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C3.7 10.6 1 10 1 10"></path>
            </svg>
          </div>
          <style>
            @keyframes pulse {
              0% { box-shadow: 0 0 0 0 rgba(37, 99, 235, 0.7); }
              70% { box-shadow: 0 0 0 10px rgba(37, 99, 235, 0); }
              100% { box-shadow: 0 0 0 0 rgba(37, 99, 235, 0); }
            }
          </style>
        `,
        iconSize: [36, 36],
        iconAnchor: [18, 36],
      });

      professionalMarkerRef.current = L.marker([latitude, longitude], { icon: truckIcon })
        .addTo(mapInstanceRef.current)
        .bindPopup(`<strong>Professional</strong><br/>${accuracy ? `Accuracy: ±${Math.round(accuracy)}m` : ''}`);

      if (accuracy && showAccuracy) {
        accuracyCircleRef.current = L.circle([latitude, longitude], {
          radius: accuracy,
          color: '#2563eb',
          fillColor: '#2563eb',
          fillOpacity: 0.1,
          weight: 1,
          dashArray: '5, 5',
        }).addTo(mapInstanceRef.current);
      }
    }

    // Auto-fit bounds
    if (customerLocation && mapInstanceRef.current) {
      const bounds = L.latLngBounds([
        [customerLocation.latitude, customerLocation.longitude],
        [latitude, longitude],
      ]);
      mapInstanceRef.current.fitBounds(bounds, { padding: [50, 50], maxZoom: 16 });
    }
  }, [professionalLocation, customerLocation, showAccuracy]);

  // Update destination marker
  useEffect(() => {
    if (!mapInstanceRef.current || !destinationAddress) return;

    // We don't have coordinates for destination address, but we could add a marker
    // if we had them. For now, we'll just use the customer location as destination.
  }, [destinationAddress]);

  if (error) {
    return (
      <div style={{ height, width: '100%' }} className="rounded-2xl border border-rose-200 bg-rose-50 flex items-center justify-center">
        <div className="text-center p-4">
          <MapPin className="mx-auto h-8 w-8 text-rose-500" />
          <p className="mt-2 text-sm font-medium text-rose-700">Unable to load map</p>
          <p className="text-xs text-rose-600">{error}</p>
        </div>
      </div>
    );
  }

  if (!mapLoaded) {
    return (
      <div style={{ height, width: '100%' }} className="rounded-2xl border border-ink-900/10 bg-ink-900/5 animate-pulse" />
    );
  }

  return (
    <div
      ref={mapRef}
      style={{ height, width: '100%' }}
      className="rounded-2xl overflow-hidden border border-ink-900/10"
    />
  );
}

// Simple static map for display purposes
interface StaticMapProps {
  latitude: number;
  longitude: number;
  zoom?: number;
  width?: string;
  height?: string;
  markers?: Array<{ lat: number; lng: number; label: string; color: string }>;
}

export function StaticMap({
  latitude,
  longitude,
  zoom = 15,
  width = '100%',
  height = '200px',
  markers = [],
}: StaticMapProps) {
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);

  useEffect(() => {
    if (!mapRef.current || mapInstanceRef.current) return;

    try {
      const map = L.map(mapRef.current, {
        zoomControl: false,
        scrollWheelZoom: false,
        dragging: false,
        touchZoom: false,
        doubleClickZoom: false,
        boxZoom: false,
        keyboard: false,
        attributionControl: false,
      }).setView([latitude, longitude], zoom);

      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        maxZoom: 19,
        attribution: '',
      }).addTo(map);

      markers.forEach((marker) => {
        const icon = L.divIcon({
          className: 'custom-marker',
          html: `
            <div style="
              background: ${marker.color};
              width: 30px;
              height: 30px;
              border-radius: 50%;
              display: flex;
              align-items: center;
              justify-content: center;
              border: 2px solid white;
              box-shadow: 0 2px 6px rgba(0,0,0,0.2);
            ">
              <MapPin className="h-5 w-5 text-white" />
            </div>
          `,
          iconSize: [30, 30],
          iconAnchor: [15, 30],
        });

        L.marker([marker.lat, marker.lng], { icon }).addTo(map);
      });

      mapInstanceRef.current = map;
    } catch (err) {
      console.error('Static map error:', err);
    }

    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }
    };
  }, [latitude, longitude, zoom, markers]);

  return <div ref={mapRef} style={{ width, height }} className="rounded-xl overflow-hidden border border-ink-900/10" />;
}