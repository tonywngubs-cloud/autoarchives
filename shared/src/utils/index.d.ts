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
export declare function sha256(input: string): Promise<string>;
/**
 * Canonical JSON serialization for deterministic hashing.
 * - Sorts keys alphabetically
 * - Removes undefined values
 * - Normalizes whitespace
 * - Ensures consistent number formatting
 */
export declare function canonicalJson(obj: unknown): string;
/**
 * Compute the current hash for a vehicle event
 * currentHash = SHA256(prevHash + canonicalJson(payload) + timestamp + actorId)
 */
export declare function computeEventHash(prevHash: string, payload: EventPayload, timestamp: string, actorId: string): Promise<string>;
/**
 * Verify a single event's hash integrity
 */
export declare function verifyEventHash(event: VehicleEvent): Promise<boolean>;
/**
 * Verify entire hash chain from genesis
 * Returns { valid: boolean, tamperedIndex?: number }
 */
export declare function verifyHashChain(events: VehicleEvent[]): Promise<{
    valid: boolean;
    tamperedIndex?: number;
}>;
/**
 * Find the exact tamper point in a chain
 */
export declare function findTamperPoint(events: VehicleEvent[]): Promise<number | null>;
/**
 * Generate a deterministic UUID v4 (for testing) or use crypto.randomUUID
 */
export declare function generateId(): string;
/**
 * Convert BWP to thebe (1 BWP = 100 thebe)
 */
export declare function bwpToThebe(bwp: number): number;
/**
 * Convert thebe to BWP string
 */
export declare function thebeToBwp(thebe: number): string;
/**
 * Format thebe as BWP currency string
 */
export declare function formatBwp(thebe: number): string;
/**
 * Validate VIN format (basic 17-char alphanumeric, no I/O/Q)
 */
export declare function isValidVin(vin: string): boolean;
/**
 * Extract VIN from various input formats
 */
export declare function extractVin(input: string): string | null;
/**
 * Sleep utility for testing/retries
 */
export declare function sleep(ms: number): Promise<void>;
/**
 * Retry with exponential backoff
 */
export declare function retry<T>(fn: () => Promise<T>, options?: {
    maxAttempts?: number;
    baseDelay?: number;
    maxDelay?: number;
}): Promise<T>;
/**
 * Deep clone (structured clone for serializable objects)
 */
export declare function deepClone<T>(obj: T): T;
/**
 * Omit keys from object
 */
export declare function omit<T extends Record<string, unknown>, K extends keyof T>(obj: T, keys: K[]): Omit<T, K>;
/**
 * Pick keys from object
 */
export declare function pick<T extends Record<string, unknown>, K extends keyof T>(obj: T, keys: K[]): Pick<T, K>;
//# sourceMappingURL=index.d.ts.map