import { MapPin, Truck, Shield, AlertCircle, Clock3 } from 'lucide-react';
import { useCustomerTracking } from '../hooks/useSocket';
import { TrackingMap } from './TrackingMap';
import { Card } from './ui';
import type { GPSPosition } from '../types';

interface CustomerTrackingProps {
  bookingId: string;
  serviceName: string;
  professionalName?: string;
  customerLocation?: GPSPosition | null;
  destinationAddress: string;
}

export function CustomerTracking({
  bookingId,
  serviceName,
  professionalName,
  customerLocation,
  destinationAddress,
}: CustomerTrackingProps) {
  const { connected, professionalLocation, error } = useCustomerTracking(bookingId);

  const formatTimeAgo = (timestamp: number) => {
    const diff = Date.now() - timestamp;
    const minutes = Math.floor(diff / 60000);
    const seconds = Math.floor((diff % 60000) / 1000);
    if (minutes > 0) return `${minutes}m ago`;
    return `${seconds}s ago`;
  };

  return (
    <Card className="p-6">
      <div className="flex items-start justify-between gap-4 mb-6">
        <div>
          <h2 className="font-display text-xl font-semibold">Track Your Professional</h2>
          <p className="mt-1 text-sm text-ink-900/55">
            {professionalName ? `${professionalName} is on the way for ` : ''}{serviceName}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold ${connected ? 'bg-emerald-50 text-emerald-700' : 'bg-amber-50 text-amber-700'}`}>
            <span className={`h-1.5 w-1.5 rounded-full ${connected ? 'bg-emerald-500' : 'bg-amber-500'}`} />
            {professionalLocation ? 'Live' : connected ? 'Waiting for location' : 'Connecting...'}
          </span>
        </div>
      </div>

      {error && (
        <div className="mb-4 flex items-start gap-3 rounded-xl bg-rose-50 p-3 text-sm text-rose-700">
          <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {!professionalLocation ? (
        <div className="text-center py-8">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-brand-50 text-brand-600">
            <Truck className="h-8 w-8" />
          </div>
          <h3 className="font-display text-lg font-semibold">Waiting for Professional</h3>
          <p className="mt-1 text-sm text-ink-900/55">
            {professionalName ? `${professionalName} will start sharing their location shortly.` : 'Your professional will start sharing their location when they\'re on the way.'}
          </p>
          {connected && (
            <div className="mt-4 flex items-center gap-2 text-xs text-ink-900/50 bg-ink-900/[0.03] rounded-xl px-3 py-2">
              <Clock3 className="h-3.5 w-3.5 text-brand-600" />
              <span>Professional has not started sharing location yet</span>
            </div>
          )}
        </div>
      ) : (
        <div className="space-y-4">
          <TrackingMap
            customerLocation={customerLocation}
            professionalLocation={professionalLocation}
            destinationAddress={destinationAddress}
            height="350px"
            interactive={true}
            showAccuracy={true}
          />

          <div className="grid grid-cols-3 gap-3 text-center">
            <div className="rounded-xl bg-brand-50 p-3">
              <MapPin className="mx-auto h-5 w-5 text-brand-600" />
              <p className="mt-1 text-xs font-semibold text-brand-800">Your Location</p>
              <p className="text-[10px] text-brand-700/70">Destination</p>
            </div>
            <div className="rounded-xl bg-blue-50 p-3">
              <Truck className="mx-auto h-5 w-5 text-blue-600" />
              <p className="mt-1 text-xs font-semibold text-blue-800">Professional</p>
              <p className="text-[10px] text-blue-700/70">Live tracking</p>
            </div>
            <div className="rounded-xl bg-emerald-50 p-3">
              <Clock3 className="mx-auto h-5 w-5 text-emerald-600" />
              <p className="mt-1 text-xs font-semibold text-emerald-800">Last Update</p>
              <p className="text-[10px] text-emerald-700/70">{formatTimeAgo(professionalLocation.timestamp)}</p>
            </div>
          </div>

          <div className="flex items-center gap-2 text-xs text-ink-900/50 bg-ink-900/[0.03] rounded-xl px-3 py-2">
            <Shield className="h-3.5 w-3.5 text-brand-600" />
            Location sharing stops automatically when the job is completed or cancelled.
          </div>
        </div>
      )}
    </Card>
  );
}