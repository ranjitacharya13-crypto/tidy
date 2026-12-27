import axios, { AxiosError } from 'axios';
import { Request } from 'express';
import { env } from '../config/env';

export interface IPStackLocation {
  ip: string;
  type: string;
  continent_code: string | null;
  continent_name: string | null;
  country_code: string | null;
  country_name: string | null;
  region_code: string | null;
  region_name: string | null;
  city: string | null;
  zip: string | null;
  latitude: number | null;
  longitude: number | null;
  location: {
    geoname_id: number | null;
    capital: string | null;
    languages: Array<{ code: string; name: string; native: string }> | null;
    country_flag: string | null;
    country_flag_emoji: string | null;
    country_flag_emoji_unicode: string | null;
    calling_code: string | null;
    is_eu: boolean | null;
  };
}

export interface IPStackError {
  success: false;
  error: {
    code: number;
    type: string;
    info: string;
  };
}

function isIPStackError(data: unknown): data is IPStackError {
  return (
    typeof data === 'object' &&
    data !== null &&
    'success' in data &&
    (data as Record<string, unknown>).success === false &&
    'error' in data
  );
}

const CACHE_TTL_MS = 60 * 60 * 1000; // 1 hour
const cache = new Map<string, { data: IPStackLocation; expires: number }>();

function getClientIP(req: Request): string {
  const forwarded = req.headers['x-forwarded-for'];
  if (forwarded) {
    return (Array.isArray(forwarded) ? forwarded[0] : forwarded.split(',')[0]).trim();
  }
  return req.socket?.remoteAddress ?? req.ip ?? '127.0.0.1';
}

function getCachedLocation(ip: string): IPStackLocation | null {
  const cached = cache.get(ip);
  if (cached && cached.expires > Date.now()) {
    return cached.data;
  }
  if (cached) {
    cache.delete(ip);
  }
  return null;
}

function setCachedLocation(ip: string, data: IPStackLocation): void {
  cache.set(ip, { data, expires: Date.now() + CACHE_TTL_MS });
}

export async function detectLocationFromIP(req: Request): Promise<IPStackLocation> {
  const clientIP = getClientIP(req);

  // Skip IPstack for localhost/private IPs in development
  if (!env.isProduction && (clientIP === '127.0.0.1' || clientIP === '::1' || clientIP.startsWith('192.168.') || clientIP.startsWith('10.'))) {
    // Return mock data for local development
    return {
      ip: clientIP,
      type: 'ipv4',
      continent_code: 'AS',
      continent_name: 'Asia',
      country_code: 'IN',
      country_name: 'India',
      region_code: 'KA',
      region_name: 'Karnataka',
      city: 'Bengaluru',
      zip: '560038',
      latitude: 12.9716,
      longitude: 77.5946,
      location: {
        geoname_id: 1277333,
        capital: 'New Delhi',
        languages: [{ code: 'en', name: 'English', native: 'English' }],
        country_flag: 'https://assets.ipstack.com/flags/in.svg',
        country_flag_emoji: '🇮🇳',
        country_flag_emoji_unicode: 'U+1F1EE U+1F1F3',
        calling_code: '91',
        is_eu: false,
      },
    };
  }

  // Check cache first
  const cached = getCachedLocation(clientIP);
  if (cached) {
    return cached;
  }

  const apiKey = env.ipstackAccessKey;
  if (!apiKey) {
    throw new Error('IPSTACK_ACCESS_KEY not configured');
  }

  try {
    const response = await axios.get<IPStackLocation | IPStackError>(`http://api.ipstack.com/${clientIP}`, {
      params: {
        access_key: apiKey,
        fields: 'city,region_name,region_code,country_name,country_code,latitude,longitude,zip,continent_code,continent_name',
      },
      timeout: 5000,
    });

    if (isIPStackError(response.data)) {
      const error = response.data.error;
      if (error.code === 104) {
        throw new Error('IPstack monthly quota exhausted');
      }
      if (error.code === 101) {
        throw new Error('Invalid IPstack API key');
      }
      throw new Error(`IPstack error: ${error.info}`);
    }

    const location = response.data;
    setCachedLocation(clientIP, location);
    return location;
  } catch (error) {
    if (axios.isAxiosError(error)) {
      const axiosError = error as AxiosError;
      if (axiosError.code === 'ECONNABORTED' || axiosError.code === 'ETIMEDOUT') {
        throw new Error('IPstack API timeout');
      }
      if (axiosError.response?.status === 429) {
        throw new Error('IPstack rate limit exceeded');
      }
    }
    throw error;
  }
}

export function clearIPStackCache(): void {
  cache.clear();
}