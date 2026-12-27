import dotenv from 'dotenv';
import { z } from 'zod';

dotenv.config();

const schema = z.object({
  PORT: z.coerce.number().int().positive().default(5000),
  NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),
  MONGODB_URI: z
    .string()
    .min(1)
    .default('mongodb://127.0.1:27017/tidy'),
  JWT_SECRET: z.string().min(16).default('tidy-local-development-secret-change-me'),
  JWT_EXPIRES_IN: z.string().min(1).default('7d'),
  CLIENT_ORIGIN: z.string().default('http://localhost:5173'),
  IPSTACK_ACCESS_KEY: z.string().optional(),
  POSITIONSTACK_ACCESS_KEY: z.string().optional(),
});

const parsed = schema.safeParse(process.env);

if (!parsed.success) {
  console.error('Invalid environment configuration');
  console.error(parsed.error.flatten().fieldErrors);
  process.exit(1);
}

const raw = parsed.data;

export const env = {
  port: raw.PORT,
  nodeEnv: raw.NODE_ENV,
  mongoUri: raw.MONGODB_URI,
  jwtSecret: raw.JWT_SECRET,
  jwtExpiresIn: raw.JWT_EXPIRES_IN,
  clientOrigins: raw.CLIENT_ORIGIN.split(',')
    .map((origin) => origin.trim())
    .filter(Boolean),
  isProduction: raw.NODE_ENV === 'production',
  ipstackAccessKey: raw.IPSTACK_ACCESS_KEY,
  positionstackAccessKey: raw.POSITIONSTACK_ACCESS_KEY,
};
