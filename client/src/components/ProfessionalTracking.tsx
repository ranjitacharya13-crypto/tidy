import { useState, useCallback } from 'react';
import { Navigation, Shield, AlertCircle, CheckCircle, X } from 'lucide-react';
import { useProfessionalTracking } from '../hooks/useSocket';
import { TrackingMap } from './TrackingMap';
import { Button, Card, Modal } from './ui';

interface ProfessionalTrackingProps {
  bookingId: string;
  serviceName: string;
  customerAddress: string;
  onClose?: () => void;
}

export function ProfessionalTracking({
  bookingId,
  serviceName,
  customerAddress,
  onClose,
}: ProfessionalTrackingProps) {
  const { connected, sharing, error, startSharing, stopSharing } = useProfessionalTracking(bookingId);
  const [showStopConfirm, setShowStopConfirm] = useState(false);

  const handleStopSharing = useCallback(() => {
    stopSharing();
    setShowStopConfirm(false);
  }, [stopSharing]);

  return (
    <Card className="p-6">
      <div className="flex items-start justify-between gap-4 mb-6">
        <div>
          <h2 className="font-display text-xl font-semibold">Live Location Sharing</h2>
          <p className="mt-1 text-sm text-ink-900/55">Share your real-time location with the customer for {serviceName}</p>
        </div>
        <div className="flex items-center gap-2">
          <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold ${connected ? 'bg-emerald-50 text-emerald-700' : 'bg-rose-50 text-rose-700'}`}>
            <span className={`h-1.5 w-1.5 rounded-full ${connected ? 'bg-emerald-500' : 'bg-rose-500'}`} />
            {connected ? 'Connected' : 'Disconnected'}
          </span>
        </div>
      </div>

      {error && (
        <div className="mb-4 flex items-start gap-3 rounded-xl bg-rose-50 p-3 text-sm text-rose-700">
          <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {!sharing ? (
        <div className="text-center py-8">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-brand-50 text-brand-600">
            <Navigation className="h-8 w-8" />
          </div>
          <h3 className="font-display text-lg font-semibold">Share Your Location</h3>
          <p className="mt-1 text-sm text-ink-900/55">
            The customer will see your real-time location on the map until the job is complete.
          </p>
          <div className="mt-4 flex items-center gap-2 text-xs text-ink-900/50 bg-ink-900/[0.03] rounded-xl px-3 py-2">
            <Shield className="h-3.5 w-3.5 text-brand-600" />
            Location sharing stops automatically when the booking is completed or cancelled.
          </div>
          <Button
            fullWidth
            className="mt-6"
            onClick={startSharing}
            disabled={!connected}
            loading={!connected}
          >
            <Navigation className="h-4 w-4" /> Start Sharing Location
          </Button>
        </div>
      ) : (
        <div className="space-y-4">
          <TrackingMap
            professionalLocation={{ latitude: 0, longitude: 0 }} // Will be updated via socket
            customerLocation={null}
            destinationAddress={customerAddress}
            height="300px"
            interactive={false}
            showAccuracy={true}
          />

          <div className="flex items-center gap-3 rounded-xl bg-emerald-50 p-3 text-emerald-800">
            <CheckCircle className="h-5 w-5 shrink-0" />
            <div>
              <p className="font-semibold">Live sharing active</p>
              <p className="text-xs">Customer can see your location on the map</p>
            </div>
          </div>

          <div className="flex gap-2 pt-2">
            <Button variant="secondary" onClick={() => setShowStopConfirm(true)} fullWidth>
              <X className="h-4 w-4" /> Stop Sharing
            </Button>
            {onClose && (
              <Button variant="ghost" onClick={onClose} fullWidth>
                Done
              </Button>
            )}
          </div>

          <Modal
            open={showStopConfirm}
            onClose={() => setShowStopConfirm(false)}
            title="Stop Location Sharing?"
            description="The customer will no longer be able to see your real-time location."
          >
            <div className="flex gap-2 pt-2">
              <Button variant="secondary" onClick={() => setShowStopConfirm(false)} fullWidth>
                Keep Sharing
              </Button>
              <Button variant="danger" onClick={handleStopSharing} fullWidth>
                <X className="h-4 w-4" /> Stop Sharing
              </Button>
            </div>
          </Modal>
        </div>
      )}
    </Card>
  );
}