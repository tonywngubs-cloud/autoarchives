/**
 * Database Connection & Kysely Instance
 * Type-safe SQL query builder for PostgreSQL
 */

import { Kysely, PostgresDialect } from 'kysely';
import { Pool } from 'pg';
import { config } from '../config';
import type {
  Vehicle,
  VehicleEvent,
  User,
  Partner,
  Payment,
  Report,
  AuditLog,
} from '@autoarchives/shared';

// Database schema types for Kysely
export interface Database {
  vehicles: Vehicle;
  vehicle_events: VehicleEvent;
  users: User;
  partners: Partner;
  payments: Payment;
  reports: Report;
  audit_logs: AuditLog;
}

// Create connection pool
const pool = new Pool({
  connectionString: config.databaseUrl,
  max: 20,
  idleTimeoutMillis: 30000,
  connectionTimeoutMillis: 5000,
});

// Create Kysely instance
export const db = new Kysely<Database>({
  dialect: new PostgresDialect({ pool }),
});

// Test connection
export async function testConnection(): Promise<boolean> {
  try {
    await db.selectFrom('vehicles').select('vin').limit(1).execute();
    return true;
  } catch {
    return false;
  }
}

// Graceful shutdown
export async function closeConnection(): Promise<void> {
  await pool.end();
  await db.destroy();
}

// Transaction helper
export async function transaction<T>(
  fn: (trx: Kysely<Database>) => Promise<T>
): Promise<T> {
  return db.transaction().execute(fn);
}