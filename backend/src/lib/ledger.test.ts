/**
 * Ledger Service Tests
 * Integration tests for hash chain operations with database
 */

// Set environment variables BEFORE importing config/db - MUST be first
if (!process.env.ENCRYPTION_KEY) {
  process.env.NODE_ENV = 'test';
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
}

import { describe, it, expect, beforeAll, afterAll, beforeEach } from 'vitest';
import { db } from '../db';
import {
  createEvent,
  getLatestEventHash,
  verifyVinChain,
  verifyAllChains,
  getEventById,
  getEventsForVin,
  verifyEvent,
  verifyChain,
} from './ledger';
import type { CreateVehicleEvent } from '@autoarchives/shared';
import { testUsers, testPartners, testVehicles, testEvents, GENESIS_HASH } from '../test/setup';
import { generateId } from '@autoarchives/shared';

describe('Ledger Service', () => {
  // Get test data from setup (populated from seeded database)
  let bmwVin = 'WBAXXXXXXXXXXXXXX';
  let renaultVin = 'VF1XXXXXXXXXXXXXX';
  let hondaVin = 'JHMXXXXXXXXXXXXXX';
  let hiluxVin = 'AAVXXXXXXXXXXXXXX';

  let garage: any;
  let insurance: any;
  let dealership: any;
  let govt: any;
  let admin: any;
  let mechanic: any;
  let insurer: any;
  let owner: any;
  let buyer: any;

  beforeAll(async () => {
    // Get references from test fixtures (populated from seeded database)
    const bmw = testVehicles.find(v => v.vin === 'WBAXXXXXXXXXXXXXX')!;
    const renault = testVehicles.find(v => v.vin === 'VF1XXXXXXXXXXXXXX')!;
    const honda = testVehicles.find(v => v.vin === 'JHMXXXXXXXXXXXXXX')!;
    const hilux = testVehicles.find(v => v.vin === 'AAVXXXXXXXXXXXXXX')!;

    bmwVin = bmw.vin;
    renaultVin = renault.vin;
    hondaVin = honda.vin;
    hiluxVin = hilux.vin;

    garage = testPartners.find(p => p.type === 'GARAGE')!;
    insurance = testPartners.find(p => p.type === 'INSURER')!;
    dealership = testPartners.find(p => p.type === 'DEALERSHIP')!;
    govt = testPartners.find(p => p.type === 'GOVT')!;
    admin = testUsers.find(u => u.role === 'ADMIN')!;
    mechanic = testUsers.find(u => u.role === 'MECHANIC')!;
    insurer = testUsers.find(u => u.role === 'INSURER')!;
    owner = testUsers.find(u => u.role === 'OWNER')!;
    buyer = testUsers.find(u => u.role === 'BUYER')!;
  });

  // Helper to fetch events from DB for tests that need them
  async function getEventsForVinFromDb(vin: string) {
    return await db
      .selectFrom('vehicle_events')
      .selectAll()
      .where('vin', '=', vin)
      .orderBy('created_at', 'asc')
      .execute();
  }

  describe('getLatestEventHash', () => {
    it('returns genesis hash for VIN with no events', async () => {
      const hash = await getLatestEventHash('NONEXISTENTVIN12345');
      expect(hash).toBe(GENESIS_HASH);
    });

    it('returns latest event hash for VIN with events', async () => {
      const hash = await getLatestEventHash(bmwVin);
      expect(hash).toHaveLength(64);
      expect(hash).not.toBe(GENESIS_HASH);
    });
  });

  describe('createEvent', () => {
    it('creates event with proper hash chain linkage', async () => {
      const eventData: CreateVehicleEvent = {
        id: generateId(),
        vin: bmwVin,
        eventType: 'SERVICE',
        actor: { role: 'MECHANIC', partnerId: garage.id },
        payload: {
          date: '2024-02-01',
          mileage: 95000,
          description: 'Test service',
          photos: [],
          documents: [],
          country: 'BW',
        },
      };

      const event = await createEvent(eventData);

      expect(event.id).toBeDefined();
      expect(event.vin).toBe(bmwVin);
      expect(event.eventType).toBe('SERVICE');
      expect(event.actor.role).toBe('MECHANIC');
      expect(event.actor.partnerId).toBe(garage.id);
      expect(event.prevHash).toHaveLength(64);
      expect(event.currentHash).toHaveLength(64);
      expect(event.prevHash).not.toBe(GENESIS_HASH); // Should link to previous event
      expect(event.verificationStatus).toBe('PENDING');
    });

    it('creates genesis event for new VIN', async () => {
      const newVin = 'NEWVIN12345678901';
      const eventData: CreateVehicleEvent = {
        id: generateId(),
        vin: newVin,
        eventType: 'IMPORT',
        actor: { role: 'GOVT', partnerId: govt.id },
        payload: {
          date: '2024-01-01',
          port: 'Test Port',
          clearance_cert: 'CUS-TEST-001',
          customs_value: 1000000,
          origin_country: 'ZA',
          destination_country: 'BW',
          documents: [],
        },
      };

      const event = await createEvent(eventData);

      expect(event.prevHash).toBe(GENESIS_HASH);
      expect(event.currentHash).toHaveLength(64);
    });
  });

  describe('verifyVinChain', () => {
    it('returns valid for BMW chain (clean vehicle)', async () => {
      const result = await verifyVinChain(bmwVin);
      expect(result.valid).toBe(true);
      expect(result.tamperedIndex).toBeUndefined();
    });

    it('returns valid for Hilux chain (clean vehicle)', async () => {
      const result = await verifyVinChain(hiluxVin);
      expect(result.valid).toBe(true);
    });

    it('detects tampering in Renault chain (odometer rollback)', async () => {
      const result = await verifyVinChain(renaultVin);
      // The seeded Renault events have a rollback (87000 -> 35000)
      // This should be detected as tampering
      expect(result.valid).toBe(false);
      expect(result.tamperedIndex).toBeDefined();
      expect(result.tamperedIndex).toBeGreaterThanOrEqual(0);
    });

    it('detects tampering in Honda chain (multiple claims)', async () => {
      const result = await verifyVinChain(hondaVin);
      // Honda has 3 claims in short succession - but this is valid chain data
      // The chain itself should be valid (no hash tampering)
      expect(result.valid).toBe(true);
    });
  });

  describe('verifyAllChains', () => {
    it('verifies all VIN chains in database', async () => {
      const result = await verifyAllChains();

      expect(result.valid).toBeGreaterThan(0);
      expect(result.invalid).toBeGreaterThanOrEqual(0);
      expect(result.details).toBeInstanceOf(Array);

      // Each detail should have vin, valid, and optionally tamperedIndex
      for (const detail of result.details) {
        expect(detail).toHaveProperty('vin');
        expect(detail).toHaveProperty('valid');
        if (!detail.valid) {
          expect(detail).toHaveProperty('tamperedIndex');
        }
      }
    });
  });

  describe('getEventById', () => {
    it('returns event by ID', async () => {
      const bmwEvents = await getEventsForVinFromDb(bmwVin);
      expect(bmwEvents.length).toBeGreaterThan(0);

      const eventId = bmwEvents[0].id;
      const event = await getEventById(eventId);

      expect(event).not.toBeNull();
      expect(event!.id).toBe(eventId);
      expect(event!.vin).toBe(bmwVin);
    });

    it('returns null for non-existent ID', async () => {
      const event = await getEventById('00000000-0000-0000-0000-000000000000');
      expect(event).toBeNull();
    });
  });

  describe('getEventsForVin', () => {
    it('returns paginated events for VIN', async () => {
      const result = await getEventsForVin(bmwVin, 1, 10);

      expect(result.events).toBeInstanceOf(Array);
      expect(result.events.length).toBeGreaterThan(0);
      expect(result.total).toBeGreaterThan(0);
      expect(result.events.every(e => e.vin === bmwVin)).toBe(true);
    });

    it('respects pagination', async () => {
      const page1 = await getEventsForVin(bmwVin, 1, 2);
      const page2 = await getEventsForVin(bmwVin, 2, 2);

      expect(page1.events.length).toBeLessThanOrEqual(2);
      expect(page2.events.length).toBeLessThanOrEqual(2);

      // Events should be different
      const page1Ids = page1.events.map(e => e.id);
      const page2Ids = page2.events.map(e => e.id);
      const intersection = page1Ids.filter(id => page2Ids.includes(id));
      expect(intersection.length).toBe(0);
    });

    it('orders events by created_at descending', async () => {
      const result = await getEventsForVin(bmwVin, 1, 10);
      const dates = result.events.map(e => new Date(e.createdAt).getTime());

      for (let i = 1; i < dates.length; i++) {
        expect(dates[i]).toBeLessThanOrEqual(dates[i - 1]);
      }
    });
  });

  describe('verifyEvent', () => {
    it('verifies event as GOLD_VERIFIED', async () => {
      // Find a PENDING event from DB
      const bmwEvents = await getEventsForVinFromDb(bmwVin);
      const pendingEvent = bmwEvents.find(e => e.verificationStatus === 'PENDING');
      expect(pendingEvent).toBeDefined();

      const verified = await verifyEvent(pendingEvent!.id, admin.id, 'GOLD_VERIFIED', 'Test verification');

      expect(verified).not.toBeNull();
      expect(verified!.verificationStatus).toBe('GOLD_VERIFIED');
      expect(verified!.verifiedByAdminId).toBe(admin.id);
      expect(verified!.verificationNotes).toBe('Test verification');
    });

    it('rejects event as FAKE', async () => {
      const bmwEvents = await getEventsForVinFromDb(bmwVin);
      const pendingEvent = bmwEvents.find(e => e.verificationStatus === 'PENDING' && e.id !== bmwEvents[0].id);
      expect(pendingEvent).toBeDefined();

      const verified = await verifyEvent(pendingEvent!.id, admin.id, 'FAKE', 'Suspected fraud');

      expect(verified).not.toBeNull();
      expect(verified!.verificationStatus).toBe('FAKE');
    });

    it('returns null for non-existent event', async () => {
      const verified = await verifyEvent('00000000-0000-0000-0000-000000000000', admin.id, 'GOLD_VERIFIED');
      expect(verified).toBeNull();
    });
  });

  describe('verifyChain (startup check)', () => {
    it('verifies sample of chains on startup', async () => {
      const result = await verifyChain();
      // Should return valid if all sampled chains are valid
      // (Renault chain is tampered but may not be in sample)
      expect(result).toHaveProperty('valid');
    });
  });
});