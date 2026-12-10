/**
 * AutoArchives Shared Utilities
 * Pure functions for canonical JSON, hashing, crypto helpers - no side effects.
 * Works in both Node.js and browser environments.
 */

import type { VehicleEvent, EventPayload } from '../schemas';

/**
 * Compute SHA-256 hash of a string
 * In Node.js: synchronous, in Browser: async
 */
export async function sha256(input: string): Promise<string> {
  // Check if we're in a browser environment
  const isBrowser = typeof globalThis !== 'undefined' &&
    typeof (globalThis as any).window !== 'undefined' &&
    typeof (globalThis as any).window.crypto?.subtle !== 'undefined';

  if (!isBrowser) {
    // Node.js - synchronous
    const { createHash } = await import('node:crypto');
    return createHash('sha256').update(input).digest('hex');
  } else {
    // Browser - async using Web Crypto API
    const data = new TextEncoder().encode(input);
    const hashBuffer = await (globalThis as any).crypto.subtle.digest('SHA-256', data);
    const hashArray = Array.from(new Uint8Array(hashBuffer));
    return hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
  }
}

/**
 * Canonical JSON serialization for deterministic hashing.
 * - Sorts keys alphabetically
 * - Removes undefined values
 * - Normalizes whitespace
 * - Ensures consistent number formatting
 */
export function canonicalJson(obj: unknown): string {
  const seen = new WeakSet<object>();

  function serialize(value: unknown): string {
    if (value === null) return 'null';
    if (value === undefined) return '';
    if (typeof value === 'string') return JSON.stringify(value);
    if (typeof value === 'number') {
      if (!Number.isFinite(value)) return 'null';
      return String(value);
    }
    if (typeof value === 'boolean') return String(value);
    if (Array.isArray(value)) {
      return `[${value.map(serialize).filter(s => s !== '').join(',')}]`;
    }
    if (typeof value === 'object') {
      if (seen.has(value)) return '"[Circular]"';
      seen.add(value);
      const entries = Object.entries(value as Record<string, unknown>)
        .filter(([, v]) => v !== undefined)
        .sort(([a], [b]) => a.localeCompare(b))
        .map(([k, v]) => `${JSON.stringify(k)}:${serialize(v)}`)
        .filter(s => s !== '');
      seen.delete(value);
      return `{${entries.join(',')}}`;
    }
    return '""';
  }

  return serialize(obj);
}

/**
 * Compute the current hash for a vehicle event
 * currentHash = SHA256(prevHash + canonicalJson(payload) + timestamp + actorId)
 */
export async function computeEventHash(
  prevHash: string,
  payload: EventPayload,
  timestamp: string,
  actorId: string
): Promise<string> {
  const canonical = canonicalJson(payload);
  const input = `${prevHash}${canonical}${timestamp}${actorId}`;
  return sha256(input);
}

/**
 * Verify a single event's hash integrity
 */
export async function verifyEventHash(event: VehicleEvent): Promise<boolean> {
  const expectedHash = await computeEventHash(
    event.prevHash,
    event.payload,
    event.createdAt,
    getActorIdentifier(event.actor)
  );
  return expectedHash === event.currentHash;
}

/**
 * Verify entire hash chain from genesis
 * Returns { valid: boolean, tamperedIndex?: number }
 */
export async function verifyHashChain(events: VehicleEvent[]): Promise<{ valid: boolean; tamperedIndex?: number }> {
  if (events.length === 0) return { valid: true };

  // Check genesis event
  const genesis = events[0];
  if (genesis.prevHash !== '0'.repeat(64)) {
    return { valid: false, tamperedIndex: 0 };
  }
  if (!(await verifyEventHash(genesis))) {
    return { valid: false, tamperedIndex: 0 };
  }

  // Check each subsequent event
  for (let i = 1; i < events.length; i++) {
    const current = events[i];
    const previous = events[i - 1];

    // Chain linkage
    if (current.prevHash !== previous.currentHash) {
      return { valid: false, tamperedIndex: i };
    }

    // Hash integrity
    if (!(await verifyEventHash(current))) {
      return { valid: false, tamperedIndex: i };
    }
  }

  return { valid: true };
}

/**
 * Find the exact tamper point in a chain
 */
export async function findTamperPoint(events: VehicleEvent[]): Promise<number | null> {
  const result = await verifyHashChain(events);
  return result.tamperedIndex ?? null;
}

/**
 * Get unique actor identifier for hashing
 */
function getActorIdentifier(actor: VehicleEvent['actor']): string {
  if (actor.userId) return `user:${actor.userId}`;
  if (actor.partnerId) return `partner:${actor.partnerId}`;
  return `role:${actor.role}`;
}

/**
 * Generate a deterministic UUID v4 (for testing) or use crypto.randomUUID
 */
export function generateId(): string {
  // In production, use crypto.randomUUID()
  // This is a placeholder for deterministic test IDs
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, c => {
    const r = (Math.random() * 16) | 0;
    const v = c === 'x' ? r : (r & 0x3) | 0x8;
    return v.toString(16);
  });
}

/**
 * Convert BWP to thebe (1 BWP = 100 thebe)
 */
export function bwpToThebe(bwp: number): number {
  return Math.round(bwp * 100);
}

/**
 * Convert thebe to BWP string
 */
export function thebeToBwp(thebe: number): string {
  return (thebe / 100).toFixed(2);
}

/**
 * Format thebe as BWP currency string
 */
export function formatBwp(thebe: number): string {
  return `P${thebeToBwp(thebe)}`;
}

/**
 * Validate VIN format (basic 17-char alphanumeric, no I/O/Q)
 */
export function isValidVin(vin: string): boolean {
  return /^[A-HJ-NPR-Z0-9]{17}$/i.test(vin);
}

/**
 * Extract VIN from various input formats
 */
export function extractVin(input: string): string | null {
  const cleaned = input.trim().toUpperCase().replace(/\s+/g, '');
  if (isValidVin(cleaned)) return cleaned;
  return null;
}

/**
 * Sleep utility for testing/retries
 */
export function sleep(ms: number): Promise<void> {
  return new Promise(resolve => setTimeout(resolve, ms));
}

/**
 * Retry with exponential backoff
 */
export async function retry<T>(
  fn: () => Promise<T>,
  options: { maxAttempts?: number; baseDelay?: number; maxDelay?: number } = {}
): Promise<T> {
  const { maxAttempts = 3, baseDelay = 1000, maxDelay = 10000 } = options;
  let lastError: Error;

  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    try {
      return await fn();
    } catch (error) {
      lastError = error as Error;
      if (attempt === maxAttempts) break;
      const delay = Math.min(baseDelay * Math.pow(2, attempt - 1), maxDelay);
      await sleep(delay);
    }
  }

  throw lastError!;
}

/**
 * Deep clone (structured clone for serializable objects)
 */
export function deepClone<T>(obj: T): T {
  return JSON.parse(JSON.stringify(obj));
}

/**
 * Omit keys from object
 */
export function omit<T extends Record<string, unknown>, K extends keyof T>(
  obj: T,
  keys: K[]
): Omit<T, K> {
  const result = { ...obj };
  for (const key of keys) {
    delete result[key];
  }
  return result;
}

/**
 * Pick keys from object
 */
export function pick<T extends Record<string, unknown>, K extends keyof T>(
  obj: T,
  keys: K[]
): Pick<T, K> {
  const result = {} as Pick<T, K>;
  for (const key of keys) {
    if (key in obj) result[key] = obj[key];
  }
  return result;
}