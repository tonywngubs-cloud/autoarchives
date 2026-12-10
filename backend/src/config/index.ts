/**
 * AutoArchives Backend Configuration
 * Centralized env validation with Zod - lazy initialized
 */

import { z } from 'zod';
import { API_VERSION } from '@autoarchives/shared';

// Test-friendly schema - accepts shorter keys in test mode
const isTest = process.env.NODE_ENV === 'test';

const EnvSchema = z.object({
  // Server
  NODE_ENV: z.enum(['development', 'production', 'test']).default('development'),
  PORT: z.coerce.number().default(3000),
  API_VERSION: z.string().default(API_VERSION),

  // Database
  DATABASE_URL: z.string().url(),

  // Auth
  JWT_SECRET: z.string().min(32),
  JWT_EXPIRES_IN: z.string().default('7d'),
  JWT_REFRESH_SECRET: z.string().min(32),
  JWT_REFRESH_EXPIRES_IN: z.string().default('30d'),

  // Encryption (for PII) - 64 chars in prod, shorter allowed in test
  ENCRYPTION_KEY: isTest ? z.string().min(1) : z.string().length(64),

  // CORS
  CORS_ORIGIN: z.string().url().default('http://localhost:5173'),

  // Payments
  ORANGE_MONEY_API_URL: z.string().url().optional(),
  ORANGE_MONEY_CLIENT_ID: z.string().optional(),
  ORANGE_MONEY_CLIENT_SECRET: z.string().optional(),
  ORANGE_MONEY_WEBHOOK_SECRET: z.string().optional(),

  MYZAKA_API_URL: z.string().url().optional(),
  MYZAKA_API_KEY: z.string().optional(),
  MYZAKA_WEBHOOK_SECRET: z.string().optional(),

  STRIPE_SECRET_KEY: z.string().optional(),
  STRIPE_WEBHOOK_SECRET: z.string().optional(),
  STRIPE_PUBLISHABLE_KEY: z.string().optional(),

  // AI Service
  AI_SERVICE_URL: z.string().url().default('http://localhost:8000'),
  AI_SERVICE_KEY: z.string().optional(),

  // File Storage (S3-compatible)
  S3_ENDPOINT: z.string().url().optional(),
  S3_BUCKET: z.string().optional(),
  S3_ACCESS_KEY: z.string().optional(),
  S3_SECRET_KEY: z.string().optional(),
  S3_REGION: z.string().default('auto'),

  // Logging
  LOG_LEVEL: z.enum(['debug', 'info', 'warn', 'error']).default('info'),
});

// Lazy-initialized config - parsed on first access
let configCache: Config | null = null;

function getConfig(): Config {
  if (configCache) return configCache;

  const isTest = process.env.NODE_ENV === 'test';

  // ALWAYS provide test defaults for required fields - this runs at first access
  // which happens after globalSetup has set the env vars
  const env = EnvSchema.parse({
    ...process.env,
    // Provide test defaults for required fields when in test mode
    ...(isTest ? {
      DATABASE_URL: process.env.DATABASE_URL || 'postgresql://autoarchives:autoarchives_test@localhost:5432/autoarchives_test',
      JWT_SECRET: process.env.JWT_SECRET || 'test-secret-key-for-testing-only-32chars!!',
      JWT_REFRESH_SECRET: process.env.JWT_REFRESH_SECRET || 'test-refresh-secret-key-for-testing-only-32chars!!',
      ENCRYPTION_KEY: process.env.ENCRYPTION_KEY || 'testencryptionkeyfordevelopmentonly32chars12345678901234',
    } : {}),
  });

  configCache = {
    nodeEnv: env.NODE_ENV,
    port: env.PORT,
    apiVersion: env.API_VERSION,
    databaseUrl: env.DATABASE_URL,
    jwt: {
      secret: env.JWT_SECRET,
      expiresIn: env.JWT_EXPIRES_IN,
      refreshSecret: env.JWT_REFRESH_SECRET,
      refreshExpiresIn: env.JWT_REFRESH_EXPIRES_IN,
    },
    encryptionKey: env.ENCRYPTION_KEY,
    corsOrigin: env.CORS_ORIGIN,
    payments: {
      orangeMoney: {
        apiUrl: env.ORANGE_MONEY_API_URL,
        clientId: env.ORANGE_MONEY_CLIENT_ID,
        clientSecret: env.ORANGE_MONEY_CLIENT_SECRET,
        webhookSecret: env.ORANGE_MONEY_WEBHOOK_SECRET,
      },
      myzaka: {
        apiUrl: env.MYZAKA_API_URL,
        apiKey: env.MYZAKA_API_KEY,
        webhookSecret: env.MYZAKA_WEBHOOK_SECRET,
      },
      stripe: {
        secretKey: env.STRIPE_SECRET_KEY,
        webhookSecret: env.STRIPE_WEBHOOK_SECRET,
        publishableKey: env.STRIPE_PUBLISHABLE_KEY,
      },
    },
    aiService: {
      url: env.AI_SERVICE_URL,
      key: env.AI_SERVICE_KEY,
    },
    storage: {
      endpoint: env.S3_ENDPOINT,
      bucket: env.S3_BUCKET,
      accessKey: env.S3_ACCESS_KEY,
      secretKey: env.S3_SECRET_KEY,
      region: env.S3_REGION,
    },
    logLevel: env.LOG_LEVEL,
  } as const;

  return configCache;
}

// Export a getter function for lazy initialization
export function getConfigLazy() {
  return getConfig();
}

// For backward compatibility, also export config as a getter
export const config = new Proxy({} as Config, {
  get(_target, prop) {
    return getConfig()[prop as keyof Config];
  },
});

export type Config = {
  nodeEnv: string;
  port: number;
  apiVersion: string;
  databaseUrl: string;
  jwt: {
    secret: string;
    expiresIn: string;
    refreshSecret: string;
    refreshExpiresIn: string;
  };
  encryptionKey: string;
  corsOrigin: string;
  payments: {
    orangeMoney: {
      apiUrl: string | undefined;
      clientId: string | undefined;
      clientSecret: string | undefined;
      webhookSecret: string | undefined;
    };
    myzaka: {
      apiUrl: string | undefined;
      apiKey: string | undefined;
      webhookSecret: string | undefined;
    };
    stripe: {
      secretKey: string | undefined;
      webhookSecret: string | undefined;
      publishableKey: string | undefined;
    };
  };
  aiService: {
    url: string;
    key: string | undefined;
  };
  storage: {
    endpoint: string | undefined;
    bucket: string | undefined;
    accessKey: string | undefined;
    secretKey: string | undefined;
    region: string;
  };
  logLevel: string;
};