/**
 * Backend Test Setup
 * Runs before each test file - sets up test database and seeds fixtures
 */

import { db } from '../db';
import { config } from '../config';
import bcrypt from 'bcryptjs';
import { generateId } from '@autoarchives/shared';

// Test database URL (use same as seeded database)
const TEST_DB_URL = process.env.DATABASE_URL || 'postgresql://autoarchives:autoarchives_dev@localhost:5432/autoarchives';

// Override config for tests
process.env.NODE_ENV = 'test';
process.env.DATABASE_URL = TEST_DB_URL;
process.env.JWT_SECRET = 'test-secret-key-for-testing-only-32chars!!';
process.env.JWT_REFRESH_SECRET = 'test-refresh-secret-key-for-testing-only-32chars!!';
process.env.ENCRYPTION_KEY = 'testencryptionkeyfordevelopmentonly32chars12345678901234';
process.env.AI_SERVICE_URL = 'http://localhost:8000';
process.env.AI_SERVICE_KEY = 'test-key';

// Global test fixtures
let testUsers: any[] = [];
let testPartners: any[] = [];
let testVehicles: any[] = [];
let testEvents: any[] = [];

beforeAll(async () => {
  // Ensure we're connected to test DB
  const connected = await testConnection();
  if (!connected) {
    throw new Error('Cannot connect to test database. Is PostgreSQL running?');
  }

  // Clean and seed test data
  await seedTestData();
});

afterAll(async () => {
  // Cleanup
  await cleanupTestData();
  await db.destroy();
});

beforeEach(async () => {
  // Optional: truncate tables between tests for isolation
  // Comment out if using transaction rollback strategy
  await truncateTestTables();
});

async function testConnection(): Promise<boolean> {
  try {
    await db.selectFrom('vehicles').select('vin').limit(1).execute();
    return true;
  } catch {
    return false;
  }
}

async function seedTestData() {
  console.log('🌱 Seeding test database...');

  // Clear only event-dependent tables, keep reference data
  await db.deleteFrom('audit_logs').execute();
  await db.deleteFrom('reports').execute();
  await db.deleteFrom('payments').execute();
  await db.deleteFrom('vehicle_events').execute();
  // Keep vehicles, partners, users - they're already seeded

  // Query existing seeded data
  testUsers = await db.selectFrom('users').selectAll().execute();
  testPartners = await db.selectFrom('partners').selectAll().execute();
  testVehicles = await db
    .selectFrom('vehicles')
    .selectAll()
    .where('vin', 'in', ['WBAXXXXXXXXXXXXXX', 'VF1XXXXXXXXXXXXXX', 'JHMXXXXXXXXXXXXXX', 'AAVXXXXXXXXXXXXXX'])
    .execute();

  console.log(`✅ Found ${testUsers.length} users, ${testPartners.length} partners, ${testVehicles.length} vehicles`);

  // Create test events with proper hash chain
  const { canonicalJson, sha256 } = await import('@autoarchives/shared');
  const GENESIS = '0'.repeat(64);

  async function createEventWithHash(vin: string, eventData: any, prevHash: string, actorId: string) {
    const canonical = canonicalJson(eventData.payload);
    const currentHash = sha256(`${prevHash}${canonical}${eventData.created_at}${actorId}`);

    const event = await db
      .insertInto('vehicle_events')
      .values({
        id: eventData.id,
        vin,
        event_type: eventData.event_type,
        actor_role: eventData.actor_role,
        actor_user_id: eventData.actor_user_id,
        actor_partner_id: eventData.actor_partner_id,
        payload: eventData.payload,
        prev_hash: prevHash,
        current_hash: currentHash,
        batch_anchor_hash: null,
        verification_status: eventData.verification_status || 'PENDING',
        verification_notes: null,
        created_at: eventData.created_at,
        updated_at: eventData.created_at,
      })
      .returningAll()
      .executeTakeFirstOrThrow();

    return { ...event, current_hash: currentHash };
  }

  // Events for BMW (clean vehicle)
  const bmwEvents = [
    {
      id: 'e1111111-1111-1111-1111-111111111111',
      event_type: 'IMPORT',
      actor_role: 'GOVT',
      actor_user_id: null,
      actor_partner_id: 'dddddddd-dddd-dddd-dddd-dddddddddddd',
      payload: { date: '2019-02-20', port: 'Ramokgwebana Border Post', clearance_cert: 'CUS-BW-2019-001', customs_value: 28000000, origin_country: 'ZA', destination_country: 'BW', documents: [] },
      created_at: '2019-02-20T10:00:00Z',
      verification_status: 'GOLD_VERIFIED',
    },
    {
      id: 'e1111111-1111-1111-1111-111111111112',
      event_type: 'SERVICE',
      actor_role: 'MECHANIC',
      actor_user_id: null,
      actor_partner_id: 'bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb',
      payload: { date: '2019-06-15', mileage: 15000, description: 'First service - oil, filters', parts: ['Engine oil 5W-30', 'Oil filter', 'Air filter'], labour_hours: 1.5, cost: 150000, photos: [], documents: ['s3://bucket/invoice-001.pdf'], garage_id: 'bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb', garage_name: 'Gaborone Auto Centre', country: 'BW' },
      created_at: '2019-06-15T09:00:00Z',
      verification_status: 'GOLD_VERIFIED',
    },
    {
      id: 'e1111111-1111-1111-1111-111111111113',
      event_type: 'SERVICE',
      actor_role: 'MECHANIC',
      actor_user_id: null,
      actor_partner_id: 'bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb',
      payload: { date: '2020-06-10', mileage: 32000, description: 'Major service - timing belt, brakes, fluids', parts: ['Timing belt kit', 'Water pump', 'Brake pads', 'Brake fluid', 'Coolant'], labour_hours: 4.0, cost: 450000, photos: [], documents: ['s3://bucket/invoice-002.pdf'], garage_id: 'bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb', garage_name: 'Gaborone Auto Centre', country: 'BW' },
      created_at: '2020-06-10T09:00:00Z',
      verification_status: 'GOLD_VERIFIED',
    },
    {
      id: 'e1111111-1111-1111-1111-111111111114',
      event_type: 'SERVICE',
      actor_role: 'MECHANIC',
      actor_user_id: null,
      actor_partner_id: 'bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb',
      payload: { date: '2021-06-15', mileage: 48500, description: 'Interim service - oil, filters', parts: ['Engine oil 5W-30', 'Oil filter', 'Cabin filter'], labour_hours: 1.5, cost: 180000, photos: [], documents: ['s3://bucket/invoice-003.pdf'], garage_id: 'bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb', garage_name: 'Gaborone Auto Centre', country: 'BW' },
      created_at: '2021-06-15T09:00:00Z',
      verification_status: 'GOLD_VERIFIED',
    },
    {
      id: 'e1111111-1111-1111-1111-111111111115',
      event_type: 'ACCIDENT',
      actor_role: 'OWNER',
      actor_user_id: '22222222-2222-2222-2222-222222222222',
      actor_partner_id: null,
      payload: { date: '2022-11-20', description: 'Rear-end collision at traffic light. Rear bumper and tailgate damaged.', damage_amount: 4500000, photos: ['s3://bucket/accident-001.jpg', 's3://bucket/accident-002.jpg'], documents: ['s3://bucket/police-report-001.pdf'], location: 'Nelson Mandela Dr, Gaborone', police_report_number: 'POL-BW-2022-001234', country: 'BW' },
      created_at: '2022-11-20T14:30:00Z',
      verification_status: 'GOLD_VERIFIED',
    },
    {
      id: 'e1111111-1111-1111-1111-111111111116',
      event_type: 'CLAIM',
      actor_role: 'INSURER',
      actor_user_id: null,
      actor_partner_id: 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa',
      payload: { date: '2022-11-25', claim_number: 'CLM-2022-005678', damage_amount: 4200000, description: 'Rear collision - bumper, tailgate, rear panel replacement', photos: ['s3://bucket/claim-001.jpg'], documents: ['s3://bucket/assessment-001.pdf'], insurer_id: 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa', status: 'PAID', country: 'BW' },
      created_at: '2022-11-25T10:00:00Z',
      verification_status: 'GOLD_VERIFIED',
    },
    {
      id: 'e1111111-1111-1111-1111-111111111117',
      event_type: 'SERVICE',
      actor_role: 'MECHANIC',
      actor_user_id: null,
      actor_partner_id: 'bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb',
      payload: { date: '2023-06-12', mileage: 68000, description: 'Major service - spark plugs, brakes, suspension check', parts: ['Spark plugs (x4)', 'Brake pads (rear)', 'Brake discs (rear)', 'Suspension bushes'], labour_hours: 3.5, cost: 380000, photos: [], documents: ['s3://bucket/invoice-004.pdf'], garage_id: 'bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb', garage_name: 'Gaborone Auto Centre', country: 'BW' },
      created_at: '2023-06-12T09:00:00Z',
      verification_status: 'GOLD_VERIFIED',
    },
    {
      id: 'e1111111-1111-1111-1111-111111111118',
      event_type: 'SERVICE',
      actor_role: 'MECHANIC',
      actor_user_id: null,
      actor_partner_id: 'bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb',
      payload: { date: '2024-01-10', mileage: 92450, description: 'Major service - timing belt (2nd), brakes, fluids, filters', parts: ['Timing belt kit', 'Water pump', 'Brake pads (front)', 'Brake fluid', 'Coolant', 'Engine oil', 'Oil filter', 'Air filter', 'Cabin filter'], labour_hours: 4.5, cost: 520000, photos: [], documents: ['s3://bucket/invoice-005.pdf'], garage_id: 'bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb', garage_name: 'Gaborone Auto Centre', country: 'BW' },
      created_at: '2024-01-10T09:00:00Z',
      verification_status: 'GOLD_VERIFIED',
    },
  ];

  let prevHash = GENESIS;
  for (const event of bmwEvents) {
    const actorId = event.actor_user_id || event.actor_partner_id || `role:${event.actor_role}`;
    const created = await createEventWithHash('WBAXXXXXXXXXXXXXX', event, prevHash, actorId);
    testEvents.push(created);
    prevHash = created.current_hash;
  }

  // Events for Renault (odometer rollback)
  const renaultEvents = [
    {
      id: 'e2222222-2222-2222-2222-222222222221',
      event_type: 'SERVICE',
      actor_role: 'MECHANIC',
      actor_user_id: null,
      actor_partner_id: 'bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb',
      payload: { date: '2021-06-15', mileage: 25000, description: 'First service', parts: ['Oil', 'Oil filter'], photos: [], documents: [], garage_id: 'bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb', garage_name: 'Gaborone Auto Centre', country: 'BW' },
      created_at: '2021-06-15T09:00:00Z',
      verification_status: 'GOLD_VERIFIED',
    },
    {
      id: 'e2222222-2222-2222-2222-222222222222',
      event_type: 'SERVICE',
      actor_role: 'MECHANIC',
      actor_user_id: null,
      actor_partner_id: 'bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb',
      payload: { date: '2022-06-20', mileage: 42000, description: 'Major service', parts: ['Oil', 'Oil filter', 'Air filter', 'Spark plugs'], photos: [], documents: [], garage_id: 'bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb', garage_name: 'Gaborone Auto Centre', country: 'BW' },
      created_at: '2022-06-20T09:00:00Z',
      verification_status: 'GOLD_VERIFIED',
    },
    {
      id: 'e2222222-2222-2222-2222-222222222223',
      event_type: 'SERVICE',
      actor_role: 'MECHANIC',
      actor_user_id: null,
      actor_partner_id: 'bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb',
      payload: { date: '2023-06-10', mileage: 87000, description: 'Service - mileage shows 87k but previous was 42k', parts: ['Oil', 'Filters'], photos: [], documents: [], garage_id: 'bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb', garage_name: 'Gaborone Auto Centre', country: 'BW' },
      created_at: '2023-06-10T09:00:00Z',
      verification_status: 'PENDING',
    },
    {
      id: 'e2222222-2222-2222-2222-222222222224',
      event_type: 'SERVICE',
      actor_role: 'MECHANIC',
      actor_user_id: null,
      actor_partner_id: 'bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb',
      payload: { date: '2024-01-15', mileage: 35000, description: 'Pre-sale service - ROLLBACK from 87k to 35k', parts: ['Oil', 'Filters', 'Brake pads'], photos: [], documents: [], garage_id: 'bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb', garage_name: 'Gaborone Auto Centre', country: 'BW' },
      created_at: '2024-01-15T09:00:00Z',
      verification_status: 'PENDING',
    },
  ];

  prevHash = GENESIS;
  for (const event of renaultEvents) {
    const actorId = event.actor_user_id || event.actor_partner_id || `role:${event.actor_role}`;
    const created = await createEventWithHash('VF1XXXXXXXXXXXXXX', event, prevHash, actorId);
    testEvents.push(created);
    prevHash = created.current_hash;
  }

  // Events for Honda (multiple claims)
  const hondaEvents = [
    {
      id: 'e3333333-3333-3333-3333-333333333331',
      event_type: 'CLAIM',
      actor_role: 'INSURER',
      actor_user_id: null,
      actor_partner_id: 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa',
      payload: { date: '2023-01-15', claim_number: 'CLM-2023-001', damage_amount: 1500000, description: 'Front bumper damage - parking incident', photos: [], documents: [], insurer_id: 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa', status: 'PAID', country: 'BW' },
      created_at: '2023-01-15T10:00:00Z',
      verification_status: 'GOLD_VERIFIED',
    },
    {
      id: 'e3333333-3333-3333-3333-333333333332',
      event_type: 'CLAIM',
      actor_role: 'INSURER',
      actor_user_id: null,
      actor_partner_id: 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa',
      payload: { date: '2023-07-20', claim_number: 'CLM-2023-002', damage_amount: 2200000, description: 'Side panel damage - hit and run', photos: [], documents: [], insurer_id: 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa', status: 'PAID', country: 'BW' },
      created_at: '2023-07-20T10:00:00Z',
      verification_status: 'GOLD_VERIFIED',
    },
    {
      id: 'e3333333-3333-3333-3333-333333333333',
      event_type: 'CLAIM',
      actor_role: 'INSURER',
      actor_user_id: null,
      actor_partner_id: 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa',
      payload: { date: '2024-01-10', claim_number: 'CLM-2024-001', damage_amount: 1800000, description: 'Front end collision', photos: [], documents: [], insurer_id: 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa', status: 'ASSESSED', country: 'BW' },
      created_at: '2024-01-10T10:00:00Z',
      verification_status: 'PENDING',
    },
  ];

  prevHash = GENESIS;
  for (const event of hondaEvents) {
    const actorId = event.actor_user_id || event.actor_partner_id || `role:${event.actor_role}`;
    const created = await createEventWithHash('JHMXXXXXXXXXXXXXX', event, prevHash, actorId);
    testEvents.push(created);
    prevHash = created.current_hash;
  }

  // Events for Toyota Hilux (clean, dealer serviced)
  const hiluxEvents = [
    {
      id: 'e4444444-4444-4444-4444-444444444441',
      event_type: 'SERVICE',
      actor_role: 'MECHANIC',
      actor_user_id: null,
      actor_partner_id: 'bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb',
      payload: { date: '2020-12-01', mileage: 15000, description: 'First service - 15k km', parts: ['Oil', 'Oil filter', 'Air filter', 'Fuel filter'], photos: [], documents: [], garage_id: 'bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb', garage_name: 'Gaborone Auto Centre', country: 'BW' },
      created_at: '2020-12-01T09:00:00Z',
      verification_status: 'GOLD_VERIFIED',
    },
    {
      id: 'e4444444-4444-4444-4444-444444444442',
      event_type: 'SERVICE',
      actor_role: 'MECHANIC',
      actor_user_id: null,
      actor_partner_id: 'bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb',
      payload: { date: '2021-12-01', mileage: 35000, description: 'Major service - 35k km', parts: ['Oil', 'Oil filter', 'Air filter', 'Fuel filter', 'Brake fluid', 'Coolant'], photos: [], documents: [], garage_id: 'bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb', garage_name: 'Gaborone Auto Centre', country: 'BW' },
      created_at: '2021-12-01T09:00:00Z',
      verification_status: 'GOLD_VERIFIED',
    },
    {
      id: 'e4444444-4444-4444-4444-444444444443',
      event_type: 'INSPECTION',
      actor_role: 'MECHANIC',
      actor_user_id: null,
      actor_partner_id: 'bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb',
      payload: { date: '2022-11-15', mileage: 52000, result: 'PASS', notes: 'All systems OK', photos: [], documents: [], inspector_id: 'INSP-BW-001', inspection_center: 'Gaborone Vehicle Testing Station', country: 'BW' },
      created_at: '2022-11-15T09:00:00Z',
      verification_status: 'GOLD_VERIFIED',
    },
    {
      id: 'e4444444-4444-4444-4444-444444444444',
      event_type: 'SERVICE',
      actor_role: 'MECHANIC',
      actor_user_id: null,
      actor_partner_id: 'bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb',
      payload: { date: '2023-12-01', mileage: 70000, description: 'Major service - 70k km', parts: ['Oil', 'Oil filter', 'Air filter', 'Fuel filter', 'Transmission oil', 'Diff oil'], photos: [], documents: [], garage_id: 'bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb', garage_name: 'Gaborone Auto Centre', country: 'BW' },
      created_at: '2023-12-01T09:00:00Z',
      verification_status: 'GOLD_VERIFIED',
    },
  ];

  prevHash = GENESIS;
  for (const event of hiluxEvents) {
    const actorId = event.actor_user_id || event.actor_partner_id || `role:${event.actor_role}`;
    const created = await createEventWithHash('AAVXXXXXXXXXXXXXX', event, prevHash, actorId);
    testEvents.push(created);
    prevHash = created.current_hash;
  }

  console.log(`✅ Seeded ${testUsers.length} users, ${testPartners.length} partners, ${testVehicles.length} vehicles, ${testEvents.length} events`);
}

async function truncateTestTables() {
  // Truncate in reverse dependency order - KEEP vehicles and partners for test continuity
  await db.deleteFrom('audit_logs').execute();
  await db.deleteFrom('reports').execute();
  await db.deleteFrom('payments').execute();
  await db.deleteFrom('vehicle_events').execute();
  // Keep vehicles, partners, users for test continuity
}

async function cleanupTestData() {
  console.log('🧹 Cleaning up test database...');
  await truncateTestTables();
  console.log('✅ Cleanup complete');
}

// Export fixtures for tests
export { testUsers, testPartners, testVehicles, testEvents };
export const GENESIS_HASH = '0'.repeat(64);