/**
 * Ledger Service - Hash Chain Implementation
 * Core tamper-evidence layer for vehicle events
 * Uses shared utilities for cross-platform compatibility
 */

import { db } from '../db';
import type { VehicleEvent, CreateVehicleEvent } from '@autoarchives/shared';
import { canonicalJson, sha256, LEDGER } from '@autoarchives/shared';
import { config } from '../config';

const GENESIS_PREV_HASH = LEDGER.GENESIS_PREV_HASH;
const BATCH_ANCHOR_INTERVAL = LEDGER.BATCH_ANCHOR_INTERVAL;

// Re-export for backward compatibility
export { canonicalJson, sha256, LEDGER } from '@autoarchives/shared';

/**
 * Compute current hash for an event
 * currentHash = SHA256(prevHash + canonicalJson(payload) + timestamp + actorId)
 * Uses shared async sha256 for cross-platform compatibility
 */
export async function computeEventHash(
  prevHash: string,
  payload: VehicleEvent['payload'],
  timestamp: string,
  actorId: string
): Promise<string> {
  const canonical = canonicalJson(payload);
  const input = `${prevHash}${canonical}${timestamp}${actorId}`;
  return sha256(input);
}

/**
 * Get actor identifier for hashing
 */
function getActorIdentifier(actor: VehicleEvent['actor']): string {
  if (actor.userId) return `user:${actor.userId}`;
  if (actor.partnerId) return `partner:${actor.partnerId}`;
  return `role:${actor.role}`;
}

/**
 * Get the latest event for a VIN to determine prev_hash
 */
export async function getLatestEventHash(vin: string): Promise<string> {
  const event = await db
    .selectFrom('vehicle_events')
    .select('current_hash')
    .where('vin', '=', vin)
    .orderBy('created_at', 'desc')
    .limit(1)
    .executeTakeFirst();

  return event?.current_hash || GENESIS_PREV_HASH;
}

/**
 * Create a new ledger event with proper hash chain linkage
 */
export async function createEvent(
  eventData: CreateVehicleEvent
): Promise<VehicleEvent> {
  // Get previous hash
  const prevHash = await getLatestEventHash(eventData.vin);

  // Generate timestamps
  const now = new Date().toISOString();

  // Compute actor ID for hashing
  const actorId = getActorIdentifier(eventData.actor);

  // Compute current hash
  const currentHash = computeEventHash(
    prevHash,
    eventData.payload,
    now,
    actorId
  );

  // Check if we should create a batch anchor
  const eventCount = await db
    .selectFrom('vehicle_events')
    .select(({ fn }) => fn.count('id').as('count'))
    .where('vin', '=', eventData.vin)
    .executeTakeFirst();

  const count = Number(eventCount?.count || 0) + 1;
  let batchAnchorHash: string | undefined;

  if (count % BATCH_ANCHOR_INTERVAL === 0) {
    // Create batch anchor (Merkle root of recent events)
    batchAnchorHash = await createBatchAnchor(eventData.vin);
  }

  // Insert event
  const event = await db
    .insertInto('vehicle_events')
    .values({
      id: eventData.id,
      vin: eventData.vin,
      event_type: eventData.eventType,
      actor_role: eventData.actor.role,
      actor_user_id: eventData.actor.userId,
      actor_partner_id: eventData.actor.partnerId,
      payload: eventData.payload,
      prev_hash: prevHash,
      current_hash: currentHash,
      batch_anchor_hash: batchAnchorHash,
      verification_status: 'PENDING',
    })
    .returningAll()
    .executeTakeFirstOrThrow();

  return mapDbEventToEvent(event);
}

/**
 * Create batch anchor (Merkle root) for a VIN's recent events
 */
async function createBatchAnchor(vin: string): Promise<string> {
  const events = await db
    .selectFrom('vehicle_events')
    .select(['current_hash'])
    .where('vin', '=', vin)
    .orderBy('created_at', 'desc')
    .limit(BATCH_ANCHOR_INTERVAL)
    .execute();

  // Simple Merkle root: hash of concatenated hashes
  const hashes = events.map(e => e.current_hash).sort().join('');
  return sha256(hashes);
}

/**
 * Verify the entire hash chain for a VIN
 */
export async function verifyVinChain(vin: string): Promise<{ valid: boolean; tamperedIndex?: number }> {
  const events = await db
    .selectFrom('vehicle_events')
    .selectAll()
    .where('vin', '=', vin)
    .orderBy('created_at', 'asc')
    .execute();

  const mappedEvents = events.map(mapDbEventToEvent);
  return verifyHashChain(mappedEvents);
}

/**
 * Verify all chains in the database (for admin/audit)
 */
export async function verifyAllChains(): Promise<{ valid: number; invalid: number; details: Array<{ vin: string; valid: boolean; tamperedIndex?: number }> }> {
  const vins = await db
    .selectFrom('vehicle_events')
    .select('vin')
    .distinct()
    .execute();

  const results = await Promise.all(
    vins.map(async ({ vin }) => {
      const result = await verifyVinChain(vin);
      return { vin, ...result };
    })
  );

  return {
    valid: results.filter(r => r.valid).length,
    invalid: results.filter(r => !r.valid).length,
    details: results,
  };
}

/**
 * Get event by ID with full details
 */
export async function getEventById(id: string): Promise<VehicleEvent | null> {
  const event = await db
    .selectFrom('vehicle_events')
    .selectAll()
    .where('id', '=', id)
    .executeTakeFirst();

  return event ? mapDbEventToEvent(event) : null;
}

/**
 * Get events for a VIN with pagination
 */
export async function getEventsForVin(
  vin: string,
  page: number = 1,
  limit: number = 50
): Promise<{ events: VehicleEvent[]; total: number }> {
  const offset = (page - 1) * limit;

  const [events, totalResult] = await Promise.all([
    db
      .selectFrom('vehicle_events')
      .selectAll()
      .where('vin', '=', vin)
      .orderBy('created_at', 'desc')
      .limit(limit)
      .offset(offset)
      .execute(),
    db
      .selectFrom('vehicle_events')
      .select(({ fn }) => fn.count('id').as('count'))
      .where('vin', '=', vin)
      .executeTakeFirst(),
  ]);

  return {
    events: events.map(mapDbEventToEvent),
    total: Number(totalResult?.count || 0),
  };
}

/**
 * Admin verification of an event
 */
export async function verifyEvent(
  eventId: string,
  adminId: string,
  verdict: 'GOLD_VERIFIED' | 'REJECTED' | 'FAKE',
  notes?: string
): Promise<VehicleEvent | null> {
  const event = await db
    .updateTable('vehicle_events')
    .set({
      verified_by_admin_id: adminId,
      verification_status: verdict,
      verification_notes: notes,
      updated_at: new Date().toISOString(),
    })
    .where('id', '=', eventId)
    .returningAll()
    .executeTakeFirst();

  return event ? mapDbEventToEvent(event) : null;
}

/**
 * Map database row to VehicleEvent type
 */
function mapDbEventToEvent(row: any): VehicleEvent {
  return {
    id: row.id,
    vin: row.vin,
    eventType: row.event_type,
    actor: {
      role: row.actor_role,
      userId: row.actor_user_id,
      partnerId: row.actor_partner_id,
      verifiedByAdminId: row.verified_by_admin_id,
    },
    payload: row.payload,
    prevHash: row.prev_hash,
    currentHash: row.current_hash,
    batchAnchorHash: row.batch_anchor_hash,
    verifiedByAdminId: row.verified_by_admin_id,
    verificationStatus: row.verification_status,
    verificationNotes: row.verification_notes,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

/**
 * Verify chain integrity on startup
 */
export async function verifyChain(): Promise<{ valid: boolean; tamperedIndex?: number }> {
  // Sample check: verify a few random VINs
  const sampleVins = await db
    .selectFrom('vehicle_events')
    .select('vin')
    .distinct()
    .limit(10)
    .execute();

  for (const { vin } of sampleVins) {
    const result = await verifyVinChain(vin);
    if (!result.valid) {
      return result;
    }
  }

  return { valid: true };
}

export const ledgerService = {
  computeEventHash,
  getLatestEventHash,
  createEvent,
  createBatchAnchor: createBatchAnchor,
  verifyVinChain,
  verifyAllChains,
  getEventById,
  getEventsForVin,
  verifyEvent,
  verifyChain,
};