/**
 * Global Test Setup
 * Runs ONCE before all tests - sets up environment variables
 * before any test modules are loaded
 */

export default async function globalSetup() {
  // Set ALL required environment variables BEFORE any module imports
  process.env.NODE_ENV = 'test';
  // Use the actual postgres container credentials
  process.env.DATABASE_URL = 'postgresql://autoarchives:autoarchives_dev@localhost:5432/autoarchives';
  process.env.JWT_SECRET = 'test-secret-key-for-testing-only-32chars!!';
  process.env.JWT_REFRESH_SECRET = 'test-refresh-secret-key-for-testing-only-32chars!!';
  process.env.ENCRYPTION_KEY = 'testencryptionkeyfordevelopmentonly32chars12345678901234';
  process.env.AI_SERVICE_URL = 'http://localhost:8000';
  process.env.AI_SERVICE_KEY = 'test-key';
  process.env.CORS_ORIGIN = 'http://localhost:5173';
  process.env.LOG_LEVEL = 'error';
  process.env.PORT = '3001';
  process.env.API_VERSION = 'v1';

  // Optional payment env vars (not required for tests)
  process.env.ORANGE_MONEY_API_URL = 'https://api.orange.com/orange-money-webpay';
  process.env.ORANGE_MONEY_CLIENT_ID = 'test-client-id';
  process.env.ORANGE_MONEY_CLIENT_SECRET = 'test-client-secret';
  process.env.ORANGE_MONEY_WEBHOOK_SECRET = 'test-webhook-secret';
  process.env.MYZAKA_API_URL = 'https://api.myzaka.com/v1';
  process.env.MYZAKA_API_KEY = 'test-api-key';
  process.env.MYZAKA_WEBHOOK_SECRET = 'test-webhook-secret';
  process.env.STRIPE_SECRET_KEY = 'sk_test_testsecretkey';
  process.env.STRIPE_WEBHOOK_SECRET = 'whsec_testwebhooksecret';
  process.env.STRIPE_PUBLISHABLE_KEY = 'pk_test_testpublishablekey';
  process.env.S3_ENDPOINT = 'http://localhost:9000';
  process.env.S3_BUCKET = 'autoarchives-test';
  process.env.S3_ACCESS_KEY = 'autoarchives';
  process.env.S3_SECRET_KEY = 'autoarchives_dev';
  process.env.S3_REGION = 'auto';
}