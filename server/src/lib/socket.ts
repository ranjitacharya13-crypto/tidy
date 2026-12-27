import { Server as HttpServer } from 'http';
import { Server, Socket } from 'socket.io';
import jwt from 'jsonwebtoken';
import { env } from '../config/env';
import { Booking } from '../models/Booking';

interface LocationUpdate {
  bookingId: string;
  latitude: number;
  longitude: number;
  accuracy?: number;
  heading?: number;
  speed?: number;
  timestamp: number;
}

interface ServerToClientEvents {
  error: (data: { message: string }) => void;
  joinedBooking: (data: { bookingId: string }) => void;
  professionalLocation: (data: LocationUpdate & { bookingId: string }) => void;
  professionalStoppedSharing: (data: { bookingId: string }) => void;
  requestLocation: (data: { bookingId: string }) => void;
}

interface ClientToServerEvents {
  joinBooking: (bookingId: string) => void;
  shareLocation: (data: LocationUpdate) => void;
  stopSharing: (bookingId: string) => void;
  requestLocation: (bookingId: string) => void;
  leaveBooking: (bookingId: string) => void;
}

interface InterServerEvents {
  ping: () => void;
}

interface SocketData {
  userId?: string;
  userRole?: string;
}

export type AuthenticatedSocket = Socket<ClientToServerEvents, ServerToClientEvents, InterServerEvents, SocketData>;

const bookingRooms = new Map<string, Set<string>>(); // bookingId -> Set of socketIds
const professionalSockets = new Map<string, string>(); // bookingId -> professional socketId

export function initializeSocket(server: HttpServer): Server<ClientToServerEvents, ServerToClientEvents, InterServerEvents, SocketData> {
  const io = new Server<ClientToServerEvents, ServerToClientEvents, InterServerEvents, SocketData>(server, {
    cors: {
      origin: env.clientOrigins,
      credentials: true,
      methods: ['GET', 'POST'],
    },
    pingTimeout: 60000,
    pingInterval: 25000,
  });

  // Authentication middleware for Socket.IO
  io.use(async (socket: AuthenticatedSocket, next) => {
    const token = socket.handshake.auth.token || socket.handshake.headers.authorization?.split(' ')[1];

    if (!token) {
      return next(new Error('Authentication required'));
    }

    try {
      const payload = jwt.verify(token, env.jwtSecret) as { sub: string; role: string };
      socket.data.userId = payload.sub;
      socket.data.userRole = payload.role;
      next();
    } catch {
      return next(new Error('Invalid or expired token'));
    }
  });

  io.on('connection', (socket: AuthenticatedSocket) => {
    const userId = socket.data.userId;
    const userRole = socket.data.userRole;
    console.log(`[socket] Client connected: ${socket.id} (user: ${userId}, role: ${userRole})`);

    // Join booking room
    socket.on('joinBooking', async (bookingId: string) => {
      try {
        const booking = await Booking.findById(bookingId);
        if (!booking) {
          socket.emit('error', { message: 'Booking not found' });
          return;
        }

        const isCustomer = String(booking.user) === userId;
        const isAdmin = userRole === 'admin';
        const isProfessional = userRole === 'professional';

        // For now, allow customers and admins to join
        // In a real app, you'd have a professional role and check assignment
        if (!isCustomer && !isAdmin) {
          socket.emit('error', { message: 'Not authorized to track this booking' });
          return;
        }

        socket.join(`booking:${bookingId}`);
        
        if (!bookingRooms.has(bookingId)) {
          bookingRooms.set(bookingId, new Set());
        }
        bookingRooms.get(bookingId)!.add(socket.id);

        console.log(`[socket] User ${userId} joined booking room: ${bookingId}`);

        // Send current professional location if available
        const professionalSocketId = professionalSockets.get(bookingId);
        if (professionalSocketId) {
          const professionalSocket = io.sockets.sockets.get(professionalSocketId);
          if (professionalSocket) {
            // Request current location from professional
            professionalSocket.emit('requestLocation', { bookingId });
          }
        }

        socket.emit('joinedBooking', { bookingId });
      } catch (error) {
        console.error('[socket] Error joining booking:', error);
        socket.emit('error', { message: 'Failed to join booking' });
      }
    });

    // Professional shares location
    socket.on('shareLocation', (data: LocationUpdate) => {
      const { bookingId, latitude, longitude, accuracy, heading, speed, timestamp } = data;

      // Validate coordinates
      if (latitude < -90 || latitude > 90 || longitude < -180 || longitude > 180) {
        socket.emit('error', { message: 'Invalid coordinates' });
        return;
      }

      // Store professional socket for this booking
      professionalSockets.set(bookingId, socket.id);

      // Broadcast to all clients in the booking room (except sender)
      socket.to(`booking:${bookingId}`).emit('professionalLocation', {
        bookingId,
        latitude,
        longitude,
        accuracy,
        heading,
        speed,
        timestamp,
      });

      console.log(`[socket] Professional location update for booking ${bookingId}: ${latitude}, ${longitude}`);
    });

    // Professional stops sharing location
    socket.on('stopSharing', (bookingId: string) => {
      professionalSockets.delete(bookingId);
      socket.to(`booking:${bookingId}`).emit('professionalStoppedSharing', { bookingId });
      console.log(`[socket] Professional stopped sharing for booking ${bookingId}`);
    });

    // Customer requests current location
    socket.on('requestLocation', (bookingId: string) => {
      const professionalSocketId = professionalSockets.get(bookingId);
      if (professionalSocketId) {
        const professionalSocket = io.sockets.sockets.get(professionalSocketId);
        if (professionalSocket) {
          professionalSocket.emit('requestLocation', { bookingId });
        }
      }
    });

    socket.on('leaveBooking', (bookingId: string) => {
      socket.leave(`booking:${bookingId}`);
      const room = bookingRooms.get(bookingId);
      if (room) {
        room.delete(socket.id);
        if (room.size === 0) {
          bookingRooms.delete(bookingId);
        }
      }
      console.log(`[socket] User ${userId} left booking room: ${bookingId}`);
    });

    socket.on('disconnect', () => {
      // Clean up booking rooms
      for (const [bookingId, room] of bookingRooms.entries()) {
        room.delete(socket.id);
        if (room.size === 0) {
          bookingRooms.delete(bookingId);
        }
      }
      // Clean up professional sockets
      for (const [bookingId, profSocketId] of professionalSockets.entries()) {
        if (profSocketId === socket.id) {
          professionalSockets.delete(bookingId);
          // Notify customers that professional went offline
          io.to(`booking:${bookingId}`).emit('professionalStoppedSharing', { bookingId });
        }
      }
      console.log(`[socket] Client disconnected: ${socket.id}`);
    });
  });

  return io;
}

export function getIO(): Server<ClientToServerEvents, ServerToClientEvents, InterServerEvents, SocketData> | null {
  return (global as any).__io ?? null;
}

export function setIO(io: Server<ClientToServerEvents, ServerToClientEvents, InterServerEvents, SocketData>): void {
  (global as any).__io = io;
}