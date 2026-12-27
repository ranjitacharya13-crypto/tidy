import { Router, Request, Response } from 'express';
import { z } from 'zod';
import { asyncHandler, ApiError } from '../middleware/error';
import { detectLocationFromIP, IPStackLocation } from '../lib/ipstack';
import { reverseGeocode, isReverseGeocodingConfigured } from '../lib/geocoding';
import { optionalAuth, requireAuth } from '../middleware/auth';

const router = Router();

// Apply optional auth so we can get user context if available
router.use(optionalAuth);

const ipDetectResponseSchema = z.object({
  ip: z.string(),
  city: z.string().nullable(),
  region: z.string().nullable(),
  regionCode: z.string().nullable(),
  country: z.string().nullable(),
  countryCode: z.string().nullable(),
  latitude: z.number().nullable(),
  longitude: z.number().nullable(),
  zip: z.string().nullable(),
  continent: z.string().nullable(),
  continentCode: z.string().nullable(),
  cached: z.boolean().optional(),
});

function transformIPStackResponse(data: IPStackLocation, cached = false) {
  return {
    ip: data.ip,
    city: data.city,
    region: data.region_name,
    regionCode: data.region_code,
    country: data.country_name,
    countryCode: data.country_code,
    latitude: data.latitude,
    longitude: data.longitude,
    zip: data.zip,
    continent: data.continent_name,
    continentCode: data.continent_code,
    cached,
  };
}

/**
 * GET /api/location/ip-detect
 * Detect approximate location using client's public IP via IPstack
 * Cached for 1 hour to minimize API usage
 */
router.get(
  '/ip-detect',
  asyncHandler(async (req: Request, res: Response) => {
    const clientIP = req.headers['x-forwarded-for']
      ? (Array.isArray(req.headers['x-forwarded-for'])
          ? req.headers['x-forwarded-for'][0]
          : req.headers['x-forwarded-for'].split(',')[0]
        ).trim()
      : req.socket?.remoteAddress ?? req.ip ?? '127.0.0.1';

    try {
      const location = await detectLocationFromIP(req);
      const response = transformIPStackResponse(location);
      res.json({ location: response });
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Location detection failed';

      // Handle specific error cases
      if (message.includes('quota exhausted') || message.includes('rate limit')) {
        // Return a fallback response instead of erroring
        res.json({
          location: {
            ip: clientIP,
            city: null,
            region: null,
            regionCode: null,
            country: null,
            countryCode: null,
            latitude: null,
            longitude: null,
            zip: null,
            continent: null,
            continentCode: null,
            error: 'IPstack quota exhausted',
          },
          fallback: true,
        });
        return;
      }

      if (message.includes('Invalid IPstack API key')) {
        res.status(500).json({ error: 'Location service misconfigured' });
        return;
      }

      if (message.includes('timeout')) {
        res.status(504).json({ error: 'Location service timeout' });
        return;
      }

      throw error;
    }
  }),
);

/**
 * GET /api/location/reverse-geocode
 * Reverse geocode latitude/longitude to address
 * Query params: lat, lng (required)
 * Public endpoint for location detection (no auth required)
 * Uses Positionstack if configured, otherwise falls back to Nominatim (OpenStreetMap)
 */
router.get(
  '/reverse-geocode',
  optionalAuth,
  asyncHandler(async (req: Request, res: Response) => {
    const lat = parseFloat(req.query.lat as string);
    const lng = parseFloat(req.query.lng as string);

    if (isNaN(lat) || isNaN(lng) || lat < -90 || lat > 90 || lng < -180 || lng > 180) {
      throw ApiError.badRequest('Invalid latitude or longitude');
    }

    try {
      const address = await reverseGeocode(lat, lng);
      res.json({ address });
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Reverse geocoding failed';
      if (message.includes('rate limit')) {
        res.status(429).json({ error: 'Geocoding rate limit exceeded. Please try again later.' });
        return;
      }
      if (message.includes('timeout')) {
        res.status(504).json({ error: 'Geocoding service timeout' });
        return;
      }
      throw error;
    }
  }),
);

/**
 * GET /api/location/geocoding-status
 * Check if reverse geocoding is configured
 */
router.get(
  '/geocoding-status',
  requireAuth,
  asyncHandler(async (_req: Request, res: Response) => {
    res.json({ configured: isReverseGeocodingConfigured() });
  }),
);

export default router;