import { useState, type ChangeEvent } from 'react';
import {
  MapPin,
  Navigation,
  Wifi,
  CheckCircle,
  AlertCircle,
  Loader2,
  RefreshCw,
  Shield,
} from 'lucide-react';
import { useLocationDetection } from '../hooks/useLocationDetection';
import { Button, Card, Input, Modal, Badge } from './ui';
import type { GeocodedAddress, IPLocation } from '../types';

type UnifiedAddress = GeocodedAddress | IPLocation;

function hasStreet(addr: UnifiedAddress): addr is UnifiedAddress & { street: string } {
  return 'street' in addr && !!addr.street;
}

function hasFormattedAddress(addr: UnifiedAddress): addr is UnifiedAddress & { formattedAddress: string } {
  return 'formattedAddress' in addr && !!addr.formattedAddress;
}

function hasPostalCode(addr: UnifiedAddress): addr is UnifiedAddress & { postalCode: string } {
  return 'postalCode' in addr && !!addr.postalCode;
}

function hasZip(addr: UnifiedAddress): addr is UnifiedAddress & { zip: string } {
  return 'zip' in addr && !!addr.zip;
}

function hasLocality(addr: UnifiedAddress): addr is UnifiedAddress & { locality: string } {
  return 'locality' in addr && !!addr.locality;
}

function getState(addr: UnifiedAddress): string | null {
  return 'state' in addr ? addr.state : 'region' in addr ? addr.region : null;
}

interface LocationDetectorProps {
  onAddressConfirmed?: (address: any) => void;
  onClose?: () => void;
  initialLabel?: string;
  initialContactName?: string;
  initialPhone?: string;
  title?: string;
  description?: string;
}

export function LocationDetector({
  onAddressConfirmed,
  onClose,
  initialLabel = 'Home',
  initialContactName = '',
  initialPhone = '',
  title = 'Detect Your Location',
  description = 'Use GPS for precise location or IP for approximate location.',
}: LocationDetectorProps) {
  const {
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
    isSecureContext,
  } = useLocationDetection();

  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [confirmForm, setConfirmForm] = useState({
    label: initialLabel,
    contactName: initialContactName,
    phone: initialPhone,
    street: '',
    city: '',
    state: '',
    postalCode: '',
    latitude: 0,
    longitude: 0,
  });

  const hasLocation = gpsPosition || ipLocation;
  const displayAddress: UnifiedAddress | null = detectedAddress ?? ipLocation;

  const handleConfirm = async () => {
    try {
      const savedAddress = await confirmAddress(confirmForm);
      onAddressConfirmed?.(savedAddress);
      onClose?.();
      setShowConfirmModal(false);
    } catch (err) {
      console.error('Failed to confirm address:', err);
    }
  };

  const openConfirmModal = () => {
    if (displayAddress) {
      const street = hasStreet(displayAddress) ? displayAddress.street : hasFormattedAddress(displayAddress) ? displayAddress.formattedAddress?.split(',')[0] ?? '' : '';
      const postalCode = hasPostalCode(displayAddress) ? displayAddress.postalCode : hasZip(displayAddress) ? displayAddress.zip : '';
      setConfirmForm({
        label: initialLabel,
        contactName: initialContactName,
        phone: initialPhone,
        street,
        city: displayAddress.city ?? '',
        state: getState(displayAddress) ?? '',
        postalCode,
        latitude: gpsPosition?.latitude ?? displayAddress.latitude ?? 0,
        longitude: gpsPosition?.longitude ?? displayAddress.longitude ?? 0,
      });
      setShowConfirmModal(true);
    }
  };

  const formatAccuracy = (accuracy: number) => {
    if (accuracy >= 1000) return `${(accuracy / 1000).toFixed(1)} km`;
    return `${Math.round(accuracy)} m`;
  };

  const handleInputChange = (e: ChangeEvent<HTMLInputElement>, field: string) => {
    setConfirmForm({ ...confirmForm, [field]: e.target.value });
  };

  if (!hasLocation && !detecting && !error) {
    return (
      <Card className="p-6">
        <div className="text-center">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-brand-50 text-brand-600">
            <Navigation className="h-8 w-8" />
          </div>
          <h3 className="font-display text-lg font-semibold">{title}</h3>
          <p className="mt-1 text-sm text-ink-900/55">{description}</p>

          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            <Button
              fullWidth
              onClick={detectGPS}
              disabled={detecting || !isSecureContext}
              className="gap-2"
            >
              <Navigation className="h-4 w-4" /> Detect via GPS
            </Button>
            <Button
              fullWidth
              variant="secondary"
              onClick={detectIP}
              disabled={detecting}
              className="gap-2"
            >
              <Wifi className="h-4 w-4" /> Detect via IP
            </Button>
          </div>

          <Button fullWidth variant="primary" onClick={detectAuto} disabled={detecting} className="mt-3">
            <Loader2 className="h-4 w-4 animate-spin" /> Auto Detect
          </Button>

          {!isSecureContext && (
            <p className="mt-3 text-xs text-amber-700 bg-amber-50 rounded-lg px-3 py-2">
              <Shield className="inline h-3.5 w-3.5 mr-1" /> GPS requires HTTPS. Using IP detection as fallback.
            </p>
          )}

          {onClose && (
            <Button variant="ghost" fullWidth className="mt-4" onClick={onClose}>
              Skip for now
            </Button>
          )}
        </div>
      </Card>
    );
  }

  if (detecting) {
    return (
      <Card className="p-6">
        <div className="text-center">
          <Loader2 className="mx-auto h-10 w-10 animate-spin text-brand-600" />
          <p className="mt-3 text-sm font-medium">Detecting your location...</p>
          <p className="mt-1 text-xs text-ink-900/50">Please wait while we find your position</p>
        </div>
      </Card>
    );
  }

  if (error && !hasLocation) {
    return (
      <Card className="p-6 border-rose-200 bg-rose-50">
        <div className="text-center">
          <AlertCircle className="mx-auto h-10 w-10 text-rose-500" />
          <h3 className="mt-3 font-display text-lg font-semibold text-rose-700">Unable to Detect Location</h3>
          <p className="mt-1 text-sm text-rose-600">{error}</p>
          <div className="mt-4 grid gap-2 sm:grid-cols-2">
            <Button variant="secondary" onClick={detectGPS} disabled={detecting || !isSecureContext}>
              <RefreshCw className="h-4 w-4" /> Retry GPS
            </Button>
            <Button variant="secondary" onClick={detectIP} disabled={detecting}>
              <RefreshCw className="h-4 w-4" /> Retry IP
            </Button>
          </div>
          {onClose && (
            <Button variant="ghost" fullWidth className="mt-3" onClick={onClose}>
              Enter address manually
            </Button>
          )}
        </div>
      </Card>
    );
  }

  return (
    <div className="space-y-4">
      <Card className="p-4">
        <div className="flex items-start gap-3">
          <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
            source === 'gps' ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'
          }`}>
            {source === 'gps' ? <Navigation className="h-5 w-5" /> : <Wifi className="h-5 w-5" />}
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="font-semibold text-ink-900">Location Detected</span>
              <Badge variant={source === 'gps' ? 'success' : 'warning'}>
                {source === 'gps' ? 'GPS Precise' : 'IP Approximate'}
              </Badge>
              {gpsPosition && (
                <Badge variant="outline" className="text-[10px]">
                  ±{formatAccuracy(gpsPosition.accuracy)}
                </Badge>
              )}
            </div>
            <p className="mt-1 text-sm text-ink-900/60">
              {displayAddress ? (hasFormattedAddress(displayAddress) ? displayAddress.formattedAddress : displayAddress.city ?? 'Coordinates only') : 'Coordinates only'}
            </p>
            {gpsPosition && (
              <p className="mt-1 text-[11px] font-mono text-ink-900/45">
                {gpsPosition.latitude.toFixed(6)}, {gpsPosition.longitude.toFixed(6)}
              </p>
            )}
          </div>
        </div>
      </Card>

      {displayAddress && (
        <Card className="p-4 bg-cream/50">
          <h4 className="font-semibold text-ink-900 flex items-center gap-2">
            <MapPin className="h-4 w-4 text-coral" /> Detected Address
          </h4>
          <div className="mt-3 space-y-2 text-sm">
            {hasStreet(displayAddress) && (
              <div className="flex justify-between">
                <span className="text-ink-900/50">Street</span>
                <span className="font-medium">{displayAddress.street}</span>
              </div>
            )}
            {hasLocality(displayAddress) && (
              <div className="flex justify-between">
                <span className="text-ink-900/50">Locality</span>
                <span className="font-medium">{displayAddress.locality}</span>
              </div>
            )}
            <div className="flex justify-between">
              <span className="text-ink-900/50">City</span>
              <span className="font-medium">{displayAddress.city ?? 'Unknown'}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-ink-900/50">State</span>
              <span className="font-medium">{getState(displayAddress) ?? 'Unknown'}</span>
            </div>
            {hasPostalCode(displayAddress) && (
              <div className="flex justify-between">
                <span className="text-ink-900/50">Postal Code</span>
                <span className="font-medium">{displayAddress.postalCode}</span>
              </div>
            )}
            {hasZip(displayAddress) && !hasPostalCode(displayAddress) && (
              <div className="flex justify-between">
                <span className="text-ink-900/50">Postal Code</span>
                <span className="font-medium">{displayAddress.zip}</span>
              </div>
            )}
            <div className="flex justify-between">
              <span className="text-ink-900/50">Country</span>
              <span className="font-medium">{displayAddress.country ?? 'Unknown'}</span>
            </div>
          </div>
        </Card>
      )}

      <div className="flex gap-2">
        <Button fullWidth onClick={openConfirmModal} disabled={!displayAddress}>
          <CheckCircle className="h-4 w-4" /> Confirm & Save Address
        </Button>
        <Button variant="secondary" fullWidth onClick={() => { reset(); setShowConfirmModal(false); }}>
          <RefreshCw className="h-4 w-4" /> Detect Again
        </Button>
      </div>

      {onClose && (
        <Button variant="ghost" fullWidth className="mt-2" onClick={onClose}>
          Enter address manually
        </Button>
      )}

      <Modal
        open={showConfirmModal}
        onClose={() => setShowConfirmModal(false)}
        title="Confirm & Save Address"
        description="Review and edit the detected address before saving."
        width="max-w-xl"
      >
        <div className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="label-base" htmlFor="confirm-label">
                Label
              </label>
              <Input
                id="confirm-label"
                value={confirmForm.label}
                onChange={(e) => handleInputChange(e, 'label')}
                placeholder="Home, Work…"
              />
            </div>
            <div>
              <label className="label-base" htmlFor="confirm-contact">
                Contact Name
              </label>
              <Input
                id="confirm-contact"
                value={confirmForm.contactName}
                onChange={(e) => handleInputChange(e, 'contactName')}
              />
            </div>
            <div className="sm:col-span-2">
              <label className="label-base" htmlFor="confirm-street">
                Street Address
              </label>
              <Input
                id="confirm-street"
                value={confirmForm.street}
                onChange={(e) => handleInputChange(e, 'street')}
              />
            </div>
            <div>
              <label className="label-base" htmlFor="confirm-city">
                City
              </label>
              <Input
                id="confirm-city"
                value={confirmForm.city}
                onChange={(e) => handleInputChange(e, 'city')}
              />
            </div>
            <div>
              <label className="label-base" htmlFor="confirm-state">
                State
              </label>
              <Input
                id="confirm-state"
                value={confirmForm.state}
                onChange={(e) => handleInputChange(e, 'state')}
              />
            </div>
            <div>
              <label className="label-base" htmlFor="confirm-postal">
                Postal Code
              </label>
              <Input
                id="confirm-postal"
                inputMode="numeric"
                value={confirmForm.postalCode}
                onChange={(e) => handleInputChange(e, 'postalCode')}
              />
            </div>
            <div>
              <label className="label-base" htmlFor="confirm-phone">
                Phone
              </label>
              <Input
                id="confirm-phone"
                inputMode="tel"
                value={confirmForm.phone}
                onChange={(e) => handleInputChange(e, 'phone')}
              />
            </div>
          </div>

          <div className="flex items-center gap-2 text-xs text-ink-900/50 bg-ink-900/[0.03] rounded-xl px-3 py-2">
            <Shield className="h-3.5 w-3.5 text-brand-600" />
            This address will be saved with confirmed GPS coordinates for accurate service delivery.
          </div>

          <div className="flex gap-2 pt-2">
            <Button variant="secondary" onClick={() => setShowConfirmModal(false)}>
              Cancel
            </Button>
            <Button fullWidth onClick={handleConfirm}>
              <CheckCircle className="h-4 w-4" /> Save Address
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}