import express from 'express';
import cors from 'cors';
import { env } from './config/env';
import { errorHandler, notFoundHandler } from './middleware/error';
import { securityHeaders } from './middleware/security';
import { rateLimit } from './middleware/rateLimit';
import authRoutes from './routes/auth';
import categoryRoutes from './routes/categories';
import serviceRoutes from './routes/services';
import addressRoutes from './routes/addresses';
import bookingRoutes from './routes/bookings';
import adminRoutes from './routes/admin';
import healthRoutes from './routes/health';
import locationRoutes from './routes/location';

export function createApp() {
  const app = express();
  app.disable('x-powered-by');
  app.use(securityHeaders);

  app.use(
    cors({
      origin(origin, callback) {
        const isAllowed =
          !origin ||
          env.clientOrigins.includes(origin) ||
          (!env.isProduction && /^https:\/\/[a-z0-9-]+\.ngrok(-free)?\.(app|dev)$/.test(origin));
        if (isAllowed) {
          callback(null, true);
          return;
        }
        callback(new Error(`Origin ${origin} is not allowed by CORS`));
      },
      credentials: true,
      methods: ['GET', 'POST', 'PATCH', 'DELETE', 'OPTIONS'],
      allowedHeaders: ['Content-Type', 'Authorization'],
    }),
  );
  app.use(express.json({ limit: '100kb' }));
  app.use('/api/', rateLimit({ windowMs: 15 * 60 * 1000, max: 300, keyPrefix: 'api' }));

  if (env.nodeEnv !== 'test') {
    app.use((req, res, next) => {
      const started = Date.now();
      res.on('finish', () => {
        if (req.originalUrl.startsWith('/api/health')) return;
        console.log(
          `[api] ${req.method} ${req.originalUrl} ${res.statusCode} ${Date.now() - started}ms`,
        );
      });
      next();
    });
  }

  app.get('/', (_req, res) => {
    res.json({
      name: 'Tidy API',
      version: '1.0.0',
      health: '/api/health',
      docs: 'See README.md for the full endpoint list.',
    });
  });

  app.use('/api/health', healthRoutes);
  app.use('/api/auth', authRoutes);
  app.use('/api/categories', categoryRoutes);
  app.use('/api/services', serviceRoutes);
  app.use('/api/addresses', addressRoutes);
  app.use('/api/bookings', bookingRoutes);
  app.use('/api/admin', adminRoutes);
  app.use('/api/location', locationRoutes);

  app.use(notFoundHandler);
  app.use(errorHandler);

  return app;
}
