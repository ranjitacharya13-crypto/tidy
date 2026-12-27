import { useState } from 'react';
import {
  Check,
  MapPin,
  Navigation,
  Loader2,
  AlertCircle,
  CheckCircle,
  X,
  ArrowRight,
} from 'lucide-react';
import { useLocation, CITIES } from '../context/LocationContext';
import { Modal } from './ui';
import { Button } from './ui';

export function LocationModal() {
  const {
    city,
    setCity,
    pickerOpen,
    closePicker,
    detectingLocation,
    detectionError,
    detectionSource,
    detectedCity,
    detectLocation,
    confirmDetectedCity,
    dismissDetection,
    clearError,
  } = useLocation();

  const [showCityList, setShowCityList] = useState(false);

  // Show city list when: no detection in progress, no detected city waiting for confirmation, or user explicitly asks
  const shouldShowCityList = !detectingLocation && !detectedCity && !detectionError;

  return (
    <Modal
      open={pickerOpen}
      onClose={closePicker}
      title={detectingLocation ? 'Detecting your location...' : detectedCity ? 'Confirm your location' : detectionError ? 'Location detection failed' : 'Where are you located?'}
      description={
        detectingLocation
          ? 'Please wait while we find your current location.'
          : detectedCity
            ? `We detected you're in ${detectedCity.name}, ${detectedCity.state}. Is this correct?`
            : detectionError
              ? detectionError
              : 'Detect your current location or choose your city to explore available services.'
      }
      width="max-w-xl"
    >
      {detectingLocation && (
        <div className="text-center py-8">
          <Loader2 className="mx-auto h-10 w-10 animate-spin text-brand-600" />
          <p className="mt-3 text-sm font-medium text-ink-900">Detecting your location...</p>
          <p className="mt-1 text-xs text-ink-900/50">
            {detectionSource === 'gps' ? 'Using GPS' : 'Using IP address'}
          </p>
        </div>
      )}

      {detectedCity && !detectingLocation && (
        <div className="space-y-4">
          <div className="flex items-center gap-3 rounded-xl bg-emerald-50 border border-emerald-200 p-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700">
              <CheckCircle className="h-6 w-6" />
            </div>
            <div className="flex-1">
              <p className="font-semibold text-emerald-900">Detected Location</p>
              <p className="text-sm text-emerald-700">
                {detectedCity.name}, {detectedCity.state}
              </p>
              <p className="mt-1 text-xs text-emerald-600">
                Detected via {detectionSource === 'gps' ? 'GPS' : 'IP address'}
              </p>
            </div>
          </div>
          <div className="flex gap-2">
            <Button fullWidth onClick={confirmDetectedCity}>
              <Check className="h-4 w-4" /> Yes, this is correct
            </Button>
            <Button variant="secondary" fullWidth onClick={dismissDetection}>
              <X className="h-4 w-4" /> No, choose manually
            </Button>
          </div>
        </div>
      )}

      {detectionError && !detectingLocation && !detectedCity && (
        <div className="space-y-4">
          <div className="flex items-start gap-3 rounded-xl bg-rose-50 border border-rose-200 p-4">
            <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-rose-600" />
            <p className="text-sm text-rose-700">{detectionError}</p>
          </div>
          <Button fullWidth onClick={() => { clearError(); setShowCityList(true); }}>
            <ArrowRight className="h-4 w-4" /> Choose city manually
          </Button>
          <Button variant="secondary" fullWidth onClick={detectLocation} disabled={detectingLocation}>
            <Loader2 className="h-4 w-4 animate-spin" /> Try detecting again
          </Button>
        </div>
      )}

      {(shouldShowCityList || showCityList) && (
        <div className="space-y-4">
          <Button
            fullWidth
            className="mb-2"
            onClick={detectLocation}
            disabled={detectingLocation}
          >
            <Navigation className="h-4 w-4" /> Detect My Location
          </Button>
          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full h-px bg-ink-900/10" />
            </div>
            <div className="relative flex justify-center text-xs uppercase tracking-wide text-ink-900/40">
              <span className="bg-white px-2">Or choose a city</span>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 max-h-80 overflow-y-auto">
            {CITIES.map((option) => {
              const active = option.name === city.name;
              return (
                <button
                  key={option.name}
                  onClick={() => setCity(option)}
                  className={`flex items-center justify-between gap-2 rounded-2xl border px-3.5 py-3 text-left text-sm transition ${
                    active
                      ? 'border-brand-500 bg-brand-50 text-brand-900'
                      : 'border-ink-900/10 bg-white hover:border-brand-300 hover:bg-brand-50/40'
                  }`}
                >
                  <span>
                    <span className="block font-semibold">{option.name}</span>
                    <span className="block text-[11px] text-ink-900/50">{option.state}</span>
                  </span>
                  {active ? (
                    <Check className="h-4 w-4 text-brand-600" />
                  ) : (
                    <MapPin className="h-4 w-4 text-ink-900/30" />
                  )}
                </button>
              );
            })}
          </div>
          <p className="mt-4 text-xs text-ink-900/50 text-center">
            Demo notice: city selection updates the storefront label and copy. The seeded catalogue is
            served for every city.
          </p>
        </div>
      )}
    </Modal>
  );
}