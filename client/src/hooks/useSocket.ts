import { useEffect, useRef, useState, useCallback } from 'react';
import { io, Socket } from 'socket.io-client';
import { useAuth } from '../context/AuthContext';

interface ProfessionalLocation {
  bookingId: string;
  latitude: number;
  longitude: number;
  accuracy?: number;
  heading?: number;
  speed?: number;
  timestamp: number;
}

interface UseSocketReturn {
  socket: Socket | null;
  connected: boolean;
  professionalLocation: ProfessionalLocation | null;
  joinBooking: (bookingId: string) => void;
  leaveBooking: (bookingId: string) => void;
  shareLocation: (data: ProfessionalLocation) => void;
  stopSharing: (bookingId: string) => void;
  requestLocation: (bookingId: string) => void;
}

export function useSocket(): UseSocketReturn {
  const { token } = useAuth();
  const socketRef = useRef<Socket | null>(null);
  const [connected, setConnected] = useState(false);
  const [professionalLocation, setProfessionalLocation] = useState<ProfessionalLocation | null>(null);

  useEffect(() => {
    if (!token) return;

    const socket = io(import.meta.env.VITE_API_URL || '', {
      auth: { token },
      transports: ['websocket', 'polling'],
      reconnection: true,
      reconnectionAttempts: 5,
      reconnectionDelay: 1000,
    });

    socketRef.current = socket;

    socket.on('connect', () => {
      console.log('[socket] Connected:', socket.id);
      setConnected(true);
    });

    socket.on('disconnect', (reason) => {
      console.log('[socket] Disconnected:', reason);
      setConnected(false);
    });

    socket.on('connect_error', (error) => {
      console.error('[socket] Connection error:', error.message);
    });

    socket.on('professionalLocation', (data: ProfessionalLocation) => {
      console.log('[socket] Professional location update:', data);
      setProfessionalLocation(data);
    });

    socket.on('professionalStoppedSharing', (data: { bookingId: string }) => {
      console.log('[socket] Professional stopped sharing:', data);
      setProfessionalLocation(null);
    });

    socket.on('error', (data: { message: string }) => {
      console.error('[socket] Error:', data.message);
    });

    return () => {
      socket.disconnect();
      socketRef.current = null;
    };
  }, [token]);

  const joinBooking = useCallback((bookingId: string) => {
    socketRef.current?.emit('joinBooking', bookingId);
  }, []);

  const leaveBooking = useCallback((bookingId: string) => {
    socketRef.current?.emit('leaveBooking', bookingId);
  }, []);

  const shareLocation = useCallback((data: ProfessionalLocation) => {
    socketRef.current?.emit('shareLocation', data);
  }, []);

  const stopSharing = useCallback((bookingId: string) => {
    socketRef.current?.emit('stopSharing', bookingId);
  }, []);

  const requestLocation = useCallback((bookingId: string) => {
    socketRef.current?.emit('requestLocation', bookingId);
  }, []);

  return {
    socket: socketRef.current,
    connected,
    professionalLocation,
    joinBooking,
    leaveBooking,
    shareLocation,
    stopSharing,
    requestLocation,
  };
}

// Hook for professional to share live location
export function useProfessionalTracking(bookingId: string | null) {
  const { shareLocation, stopSharing, connected } = useSocket();
  const [sharing, setSharing] = useState(false);
  const [watchId, setWatchId] = useState<number | null>(null);
  const [error, setError] = useState<string | null>(null);

  const startSharing = useCallback(async () => {
    if (!bookingId || !navigator.geolocation) {
      setError('Geolocation not supported');
      return;
    }

    try {
      await new Promise<GeolocationPosition>((resolve, reject) => {
        navigator.geolocation.getCurrentPosition(resolve, reject, {
          enableHighAccuracy: true,
          timeout: 10000,
          maximumAge: 0,
        });
      });

      const id = navigator.geolocation.watchPosition(
        (pos) => {
          shareLocation({
            bookingId,
            latitude: pos.coords.latitude,
            longitude: pos.coords.longitude,
            accuracy: pos.coords.accuracy,
            heading: pos.coords.heading ?? undefined,
            speed: pos.coords.speed ?? undefined,
            timestamp: pos.timestamp,
          });
        },
        (err) => {
          console.error('Location watch error:', err);
          setError(err.message);
        },
        {
          enableHighAccuracy: true,
          timeout: 10000,
          maximumAge: 5000,
        }
      );

      setWatchId(id);
      setSharing(true);
      setError(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to start location sharing');
    }
  }, [bookingId, shareLocation]);

  const stopSharingLocation = useCallback(() => {
    if (watchId !== null) {
      navigator.geolocation.clearWatch(watchId);
      setWatchId(null);
    }
    if (bookingId) {
      stopSharing(bookingId);
    }
    setSharing(false);
  }, [bookingId, stopSharing, watchId]);

  useEffect(() => {
    return () => {
      if (watchId !== null) {
        navigator.geolocation.clearWatch(watchId);
      }
      if (bookingId) {
        stopSharing(bookingId);
      }
    };
  }, [bookingId, stopSharing, watchId]);

  return {
    connected,
    sharing,
    error,
    startSharing,
    stopSharing: stopSharingLocation,
  };
}

// Hook for customer to track professional
export function useCustomerTracking(bookingId: string | null) {
  const { joinBooking, leaveBooking, professionalLocation, connected } = useSocket();
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!bookingId) return;

    joinBooking(bookingId);
    setError(null);

    return () => {
      leaveBooking(bookingId);
    };
  }, [bookingId, joinBooking, leaveBooking]);

  return {
    connected,
    professionalLocation,
    error,
  };
}