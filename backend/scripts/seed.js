/**
 * Database Seeder
 * Loads test fixtures for development and CI
 */
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import { db } from '../src/db';
import bcrypt from 'bcryptjs';
import { generateId } from '@autoarchives/shared';
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
async function seed() {
    console.log('🌱 Seeding database...');
    try {
        // Clear existing data (in reverse dependency order)
        await db.deleteFrom('audit_logs').execute();
        await db.deleteFrom('reports').execute();
        await db.deleteFrom('payments').execute();
        await db.deleteFrom('vehicle_events').execute();
        await db.deleteFrom('vehicles').execute();
        await db.deleteFrom('partners').execute();
        await db.deleteFrom('users').execute();
        // ============================================
        // USERS
        // ============================================
        const passwordHash = await bcrypt.hash('password123', 12);
        const users = [
            {
                id: '11111111-1111-1111-1111-111111111111',
                email: 'buyer@test.com',
                phone: '+26771234567',
                password_hash: passwordHash,
                omang_hash: null,
                role: 'BUYER',
                verified: true,
            },
            {
                id: '22222222-2222-2222-2222-222222222222',
                email: 'owner@test.com',
                phone: '+26772345678',
                password_hash: passwordHash,
                omang_hash: 'a665a45920422f9d417e4867efdc4fb8a04a1f3fff1fa07e998e86f7f7a27ae3', // SHA256 of '123456789'
                role: 'OWNER',
                verified: true,
            },
            {
                id: '33333333-3333-3333-3333-333333333333',
                email: 'admin@autoarchives.co.bw',
                phone: '+26773456789',
                password_hash: passwordHash,
                omang_hash: null,
                role: 'ADMIN',
                verified: true,
            },
        ];
        await db.insertInto('users').values(users).execute();
        console.log(`✅ Seeded ${users.length} users`);
        // ============================================
        // PARTNERS
        // ============================================
        const secretCodeHash = await bcrypt.hash('INS-BW-001', 12);
        const partners = [
            {
                id: 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa',
                name: 'Botswana Insurance Company',
                type: 'INSURER',
                secret_code_hash: await bcrypt.hash('INS-BW-001', 12),
                contact_email: 'claims@bic.co.bw',
                contact_phone: '+2673912345',
                status: 'ACTIVE',
            },
            {
                id: 'bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb',
                name: 'Gaborone Auto Centre',
                type: 'GARAGE',
                secret_code_hash: await bcrypt.hash('GAR-BW-001', 12),
                contact_email: 'service@gaboroneauto.co.bw',
                contact_phone: '+2673954321',
                status: 'ACTIVE',
            },
            {
                id: 'cccccccc-cccc-cccc-cccc-cccccccccccc',
                name: 'Premium Motors Gaborone',
                type: 'DEALERSHIP',
                secret_code_hash: await bcrypt.hash('DEA-BW-001', 12),
                contact_email: 'sales@premiummotors.co.bw',
                contact_phone: '+2673998765',
                status: 'ACTIVE',
            },
            {
                id: 'dddddddd-dddd-dddd-dddd-dddddddddddd',
                name: 'DRTS (Dept of Road Transport)',
                type: 'GOVT',
                secret_code_hash: await bcrypt.hash('GOV-BW-001', 12),
                contact_email: 'data@drts.gov.bw',
                contact_phone: '+2673901234',
                status: 'ACTIVE',
            },
        ];
        await db.insertInto('partners').values(partners).execute();
        console.log(`✅ Seeded ${partners.length} partners`);
        // ============================================
        // VEHICLES
        // ============================================
        const vehicles = [
            {
                id: generateId(),
                vin: 'WBAXXXXXXXXXXXXXX',
                make: 'BMW',
                model: '3 Series',
                year: 2019,
                trim: '320i M Sport',
                engine: '2.0L Turbo',
                color: 'Alpine White',
                body_type: 'Sedan',
                first_registration_date: '2019-03-15',
                first_registration_country: 'BW',
                import_history: JSON.stringify([
                    { date: '2019-02-20', port: 'Ramokgwebana', clearance_cert: 'CUS-BW-2019-001', country: 'ZA', customs_value: 28000000 },
                ]),
                status: 'ACTIVE',
            },
            {
                id: generateId(),
                vin: 'VF1XXXXXXXXXXXXXX',
                make: 'Renault',
                model: 'Kwid',
                year: 2021,
                trim: 'Climber',
                engine: '1.0L',
                color: 'Fiery Red',
                body_type: 'Hatchback',
                first_registration_date: '2021-06-10',
                first_registration_country: 'BW',
                import_history: [],
                status: 'ACTIVE',
            },
            {
                id: generateId(),
                vin: 'JHMXXXXXXXXXXXXXX',
                make: 'Honda',
                model: 'Fit',
                year: 2018,
                trim: 'RS',
                engine: '1.5L',
                color: 'Modern Steel',
                body_type: 'Hatchback',
                first_registration_date: '2018-01-20',
                first_registration_country: 'BW',
                import_history: JSON.stringify([
                    { date: '2018-01-05', port: 'Kazungula', clearance_cert: 'CUS-BW-2018-001', country: 'ZA', customs_value: 18000000 },
                ]),
                status: 'ACTIVE',
            },
            {
                id: generateId(),
                vin: 'AAVXXXXXXXXXXXXXX',
                make: 'Toyota',
                model: 'Hilux',
                year: 2020,
                trim: '2.8 GD-6 Legend',
                engine: '2.8L Diesel',
                color: 'Silver',
                body_type: 'Pickup',
                first_registration_date: '2020-09-01',
                first_registration_country: 'BW',
                import_history: [],
                status: 'ACTIVE',
            },
        ];
        await db.insertInto('vehicles').values(vehicles).execute();
        console.log(`✅ Seeded ${vehicles.length} vehicles`);
        // ============================================
        // VEHICLE EVENTS (Ledger)
        // ============================================
        const now = new Date();
        // Helper to create event with proper hash chain
        async function createEvent(vin, eventData, prevHash, actorId) {
            const { canonicalJson, sha256 } = await import('@autoarchives/shared');
            const canonical = canonicalJson(eventData.payload);
            const currentHash = sha256(`${prevHash}${canonical}${eventData.created_at}${actorId}`);
            return {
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
            };
        }
        // Genesis hash
        const GENESIS = '0'.repeat(64);
        // Events for BMW 3 Series (WBAXXXXXXXXXXXXXX) - Clean vehicle
        const bmwEvents = [
            {
                id: 'e1111111-1111-1111-1111-111111111111',
                event_type: 'IMPORT',
                actor_role: 'GOVT',
                actor_user_id: null,
                actor_partner_id: 'dddddddd-dddd-dddd-dddd-dddddddddddd',
                payload: {
                    date: '2019-02-20',
                    port: 'Ramokgwebana Border Post',
                    clearance_cert: 'CUS-BW-2019-001',
                    customs_value: 28000000,
                    origin_country: 'ZA',
                    destination_country: 'BW',
                    documents: [],
                },
                created_at: '2019-02-20T10:00:00Z',
                verification_status: 'GOLD_VERIFIED',
            },
            {
                id: 'e1111111-1111-1111-1111-111111111112',
                event_type: 'SERVICE',
                actor_role: 'MECHANIC',
                actor_user_id: null,
                actor_partner_id: 'bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb',
                payload: {
                    date: '2019-06-15',
                    mileage: 15000,
                    description: 'First service - oil, filters',
                    parts: ['Engine oil 5W-30', 'Oil filter', 'Air filter'],
                    labour_hours: 1.5,
                    cost: 150000,
                    photos: [],
                    documents: ['s3://bucket/invoice-001.pdf'],
                    garage_id: 'bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb',
                    garage_name: 'Gaborone Auto Centre',
                    country: 'BW',
                },
                created_at: '2019-06-15T09:00:00Z',
                verification_status: 'GOLD_VERIFIED',
            },
            {
                id: 'e1111111-1111-1111-1111-111111111113',
                event_type: 'SERVICE',
                actor_role: 'MECHANIC',
                actor_user_id: null,
                actor_partner_id: 'bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb',
                payload: {
                    date: '2020-06-10',
                    mileage: 32000,
                    description: 'Major service - timing belt, brakes, fluids',
                    parts: ['Timing belt kit', 'Water pump', 'Brake pads', 'Brake fluid', 'Coolant'],
                    labour_hours: 4.0,
                    cost: 450000,
                    photos: [],
                    documents: ['s3://bucket/invoice-002.pdf'],
                    garage_id: 'bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb',
                    garage_name: 'Gaborone Auto Centre',
                    country: 'BW',
                },
                created_at: '2020-06-10T09:00:00Z',
                verification_status: 'GOLD_VERIFIED',
            },
            {
                id: 'e1111111-1111-1111-1111-111111111114',
                event_type: 'SERVICE',
                actor_role: 'MECHANIC',
                actor_user_id: null,
                actor_partner_id: 'bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb',
                payload: {
                    date: '2021-06-15',
                    mileage: 48500,
                    description: 'Interim service - oil, filters',
                    parts: ['Engine oil 5W-30', 'Oil filter', 'Cabin filter'],
                    labour_hours: 1.5,
                    cost: 180000,
                    photos: [],
                    documents: ['s3://bucket/invoice-003.pdf'],
                    garage_id: 'bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb',
                    garage_name: 'Gaborone Auto Centre',
                    country: 'BW',
                },
                created_at: '2021-06-15T09:00:00Z',
                verification_status: 'GOLD_VERIFIED',
            },
            {
                id: 'e1111111-1111-1111-1111-111111111115',
                event_type: 'ACCIDENT',
                actor_role: 'OWNER',
                actor_user_id: '22222222-2222-2222-2222-222222222222',
                actor_partner_id: null,
                payload: {
                    date: '2022-11-20',
                    description: 'Rear-end collision at traffic light. Rear bumper and tailgate damaged.',
                    damage_amount: 4500000,
                    photos: ['s3://bucket/accident-001.jpg', 's3://bucket/accident-002.jpg'],
                    documents: ['s3://bucket/police-report-001.pdf'],
                    location: 'Nelson Mandela Dr, Gaborone',
                    police_report_number: 'POL-BW-2022-001234',
                    country: 'BW',
                },
                created_at: '2022-11-20T14:30:00Z',
                verification_status: 'GOLD_VERIFIED',
            },
            {
                id: 'e1111111-1111-1111-1111-111111111116',
                event_type: 'CLAIM',
                actor_role: 'INSURER',
                actor_user_id: null,
                actor_partner_id: 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa',
                payload: {
                    date: '2022-11-25',
                    claim_number: 'CLM-2022-005678',
                    damage_amount: 4200000,
                    description: 'Rear collision - bumper, tailgate, rear panel replacement',
                    photos: ['s3://bucket/claim-001.jpg'],
                    documents: ['s3://bucket/assessment-001.pdf'],
                    insurer_id: 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa',
                    status: 'PAID',
                    country: 'BW',
                },
                created_at: '2022-11-25T10:00:00Z',
                verification_status: 'GOLD_VERIFIED',
            },
            {
                id: 'e1111111-1111-1111-1111-111111111117',
                event_type: 'SERVICE',
                actor_role: 'MECHANIC',
                actor_user_id: null,
                actor_partner_id: 'bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb',
                payload: {
                    date: '2023-06-12',
                    mileage: 68000,
                    description: 'Major service - spark plugs, brakes, suspension check',
                    parts: ['Spark plugs (x4)', 'Brake pads (rear)', 'Brake discs (rear)', 'Suspension bushes'],
                    labour_hours: 3.5,
                    cost: 380000,
                    photos: [],
                    documents: ['s3://bucket/invoice-004.pdf'],
                    garage_id: 'bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb',
                    garage_name: 'Gaborone Auto Centre',
                    country: 'BW',
                },
                created_at: '2023-06-12T09:00:00Z',
                verification_status: 'GOLD_VERIFIED',
            },
            {
                id: 'e1111111-1111-1111-1111-111111111118',
                event_type: 'SERVICE',
                actor_role: 'MECHANIC',
                actor_user_id: null,
                actor_partner_id: 'bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb',
                payload: {
                    date: '2024-01-10',
                    mileage: 92450,
                    description: 'Major service - timing belt (2nd), brakes, fluids, filters',
                    parts: ['Timing belt kit', 'Water pump', 'Brake pads (front)', 'Brake fluid', 'Coolant', 'Engine oil', 'Oil filter', 'Air filter', 'Cabin filter'],
                    labour_hours: 4.5,
                    cost: 520000,
                    photos: [],
                    documents: ['s3://bucket/invoice-005.pdf'],
                    garage_id: 'bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb',
                    garage_name: 'Gaborone Auto Centre',
                    country: 'BW',
                },
                created_at: '2024-01-10T09:00:00Z',
                verification_status: 'GOLD_VERIFIED',
            },
        ];
        // Build events with proper hash chain
        let prevHash = GENESIS;
        const bmwEventsToInsert = [];
        for (const event of bmwEvents) {
            const actorId = event.actor_user_id || event.actor_partner_id || `role:${event.actor_role}`;
            const newEvent = await createEvent('WBAXXXXXXXXXXXXXX', event, prevHash, actorId);
            bmwEventsToInsert.push(newEvent);
            prevHash = newEvent.current_hash;
        }
        // Events for Renault Kwid (VF1XXXXXXXXXXXXXX) - Odometer rollback
        const renaultEvents = [
            {
                id: 'e2222222-2222-2222-2222-222222222221',
                event_type: 'SERVICE',
                actor_role: 'MECHANIC',
                actor_user_id: null,
                actor_partner_id: 'bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb',
                payload: {
                    date: '2021-06-15',
                    mileage: 25000,
                    description: 'First service',
                    parts: ['Oil', 'Oil filter'],
                    photos: [],
                    documents: [],
                    garage_id: 'bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb',
                    garage_name: 'Gaborone Auto Centre',
                    country: 'BW',
                },
                created_at: '2021-06-15T09:00:00Z',
                verification_status: 'GOLD_VERIFIED',
            },
            {
                id: 'e2222222-2222-2222-2222-222222222222',
                event_type: 'SERVICE',
                actor_role: 'MECHANIC',
                actor_user_id: null,
                actor_partner_id: 'bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb',
                payload: {
                    date: '2022-06-20',
                    mileage: 42000,
                    description: 'Major service',
                    parts: ['Oil', 'Oil filter', 'Air filter', 'Spark plugs'],
                    photos: [],
                    documents: [],
                    garage_id: 'bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb',
                    garage_name: 'Gaborone Auto Centre',
                    country: 'BW',
                },
                created_at: '2022-06-20T09:00:00Z',
                verification_status: 'GOLD_VERIFIED',
            },
            {
                id: 'e2222222-2222-2222-2222-222222222223',
                event_type: 'SERVICE',
                actor_role: 'MECHANIC',
                actor_user_id: null,
                actor_partner_id: 'bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb',
                payload: {
                    date: '2023-06-10',
                    mileage: 87000, // Rollback from 42k to 87k? No, this is wrong - let's make it a rollback
                    description: 'Service - mileage shows 87k but previous was 42k',
                    parts: ['Oil', 'Filters'],
                    photos: [],
                    documents: [],
                    garage_id: 'bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb',
                    garage_name: 'Gaborone Auto Centre',
                    country: 'BW',
                },
                created_at: '2023-06-10T09:00:00Z',
                verification_status: 'PENDING',
            },
            {
                id: 'e2222222-2222-2222-2222-222222222224',
                event_type: 'SERVICE',
                actor_role: 'MECHANIC',
                actor_user_id: null,
                actor_partner_id: 'bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb',
                payload: {
                    date: '2024-01-15',
                    mileage: 35000, // ROLLBACK! Went from 87k to 35k
                    description: 'Pre-sale service',
                    parts: ['Oil', 'Filters', 'Brake pads'],
                    photos: [],
                    documents: [],
                    garage_id: 'bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb',
                    garage_name: 'Gaborone Auto Centre',
                    country: 'BW',
                },
                created_at: '2024-01-15T09:00:00Z',
                verification_status: 'PENDING',
            },
        ];
        // Build Renault events with hash chain
        prevHash = GENESIS;
        const renaultEventsToInsert = [];
        for (const event of renaultEvents) {
            const actorId = event.actor_user_id || event.actor_partner_id || `role:${event.actor_role}`;
            const newEvent = await createEvent('VF1XXXXXXXXXXXXXX', event, prevHash, actorId);
            renaultEventsToInsert.push(newEvent);
            prevHash = newEvent.current_hash;
        }
        // Events for Honda Fit (JHMXXXXXXXXXXXXXX) - Multiple claims
        const hondaEvents = [
            {
                id: 'e3333333-3333-3333-3333-333333333331',
                event_type: 'CLAIM',
                actor_role: 'INSURER',
                actor_user_id: null,
                actor_partner_id: 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa',
                payload: {
                    date: '2023-01-15',
                    claim_number: 'CLM-2023-001',
                    damage_amount: 1500000,
                    description: 'Front bumper damage - parking incident',
                    photos: [],
                    documents: [],
                    insurer_id: 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa',
                    status: 'PAID',
                    country: 'BW',
                },
                created_at: '2023-01-15T10:00:00Z',
                verification_status: 'GOLD_VERIFIED',
            },
            {
                id: 'e3333333-3333-3333-3333-333333333332',
                event_type: 'CLAIM',
                actor_role: 'INSURER',
                actor_user_id: null,
                actor_partner_id: 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa',
                payload: {
                    date: '2023-07-20',
                    claim_number: 'CLM-2023-002',
                    damage_amount: 2200000,
                    description: 'Side panel damage - hit and run',
                    photos: [],
                    documents: [],
                    insurer_id: 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa',
                    status: 'PAID',
                    country: 'BW',
                },
                created_at: '2023-07-20T10:00:00Z',
                verification_status: 'GOLD_VERIFIED',
            },
            {
                id: 'e3333333-3333-3333-3333-333333333333',
                event_type: 'CLAIM',
                actor_role: 'INSURER',
                actor_user_id: null,
                actor_partner_id: 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa',
                payload: {
                    date: '2024-01-10',
                    claim_number: 'CLM-2024-001',
                    damage_amount: 1800000,
                    description: 'Front end collision',
                    photos: [],
                    documents: [],
                    insurer_id: 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa',
                    status: 'ASSESSED',
                    country: 'BW',
                },
                created_at: '2024-01-10T10:00:00Z',
                verification_status: 'PENDING',
            },
        ];
        prevHash = GENESIS;
        const hondaEventsToInsert = [];
        for (const event of hondaEvents) {
            const actorId = event.actor_user_id || event.actor_partner_id || `role:${event.actor_role}`;
            const newEvent = await createEvent('JHMXXXXXXXXXXXXXX', event, prevHash, actorId);
            hondaEventsToInsert.push(newEvent);
            prevHash = newEvent.current_hash;
        }
        // Events for Toyota Hilux (AAVXXXXXXXXXXXXXX) - Clean, dealer serviced
        const hiluxEvents = [
            {
                id: 'e4444444-4444-4444-4444-444444444441',
                event_type: 'SERVICE',
                actor_role: 'MECHANIC',
                actor_user_id: null,
                actor_partner_id: 'bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb',
                payload: {
                    date: '2020-12-01',
                    mileage: 15000,
                    description: 'First service - 15k km',
                    parts: ['Oil', 'Oil filter', 'Air filter', 'Fuel filter'],
                    photos: [],
                    documents: [],
                    garage_id: 'bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb',
                    garage_name: 'Gaborone Auto Centre',
                    country: 'BW',
                },
                created_at: '2020-12-01T09:00:00Z',
                verification_status: 'GOLD_VERIFIED',
            },
            {
                id: 'e4444444-4444-4444-4444-444444444442',
                event_type: 'SERVICE',
                actor_role: 'MECHANIC',
                actor_user_id: null,
                actor_partner_id: 'bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb',
                payload: {
                    date: '2021-12-01',
                    mileage: 35000,
                    description: 'Major service - 35k km',
                    parts: ['Oil', 'Oil filter', 'Air filter', 'Fuel filter', 'Brake fluid', 'Coolant'],
                    photos: [],
                    documents: [],
                    garage_id: 'bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb',
                    garage_name: 'Gaborone Auto Centre',
                    country: 'BW',
                },
                created_at: '2021-12-01T09:00:00Z',
                verification_status: 'GOLD_VERIFIED',
            },
            {
                id: 'e4444444-4444-4444-4444-444444444443',
                event_type: 'INSPECTION',
                actor_role: 'MECHANIC',
                actor_user_id: null,
                actor_partner_id: 'bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb',
                payload: {
                    date: '2022-11-15',
                    mileage: 52000,
                    result: 'PASS',
                    notes: 'All systems OK',
                    photos: [],
                    documents: [],
                    inspector_id: 'INSP-BW-001',
                    inspection_center: 'Gaborone Vehicle Testing Station',
                    country: 'BW',
                },
                created_at: '2022-11-15T09:00:00Z',
                verification_status: 'GOLD_VERIFIED',
            },
            {
                id: 'e4444444-4444-4444-4444-444444444444',
                event_type: 'SERVICE',
                actor_role: 'MECHANIC',
                actor_user_id: null,
                actor_partner_id: 'bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb',
                payload: {
                    date: '2023-12-01',
                    mileage: 70000,
                    description: 'Major service - 70k km',
                    parts: ['Oil', 'Oil filter', 'Air filter', 'Fuel filter', 'Transmission oil', 'Diff oil'],
                    photos: [],
                    documents: [],
                    garage_id: 'bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb',
                    garage_name: 'Gaborone Auto Centre',
                    country: 'BW',
                },
                created_at: '2023-12-01T09:00:00Z',
                verification_status: 'GOLD_VERIFIED',
            },
        ];
        prevHash = GENESIS;
        const hiluxEventsToInsert = [];
        for (const event of hiluxEvents) {
            const actorId = event.actor_user_id || event.actor_partner_id || `role:${event.actor_role}`;
            const newEvent = await createEvent('AAVXXXXXXXXXXXXXX', event, prevHash, actorId);
            hiluxEventsToInsert.push(newEvent);
            prevHash = newEvent.current_hash;
        }
        // Insert all events
        const allEvents = [
            ...bmwEventsToInsert,
            ...renaultEventsToInsert,
            ...hondaEventsToInsert,
            ...hiluxEventsToInsert,
        ];
        await db.insertInto('vehicle_events').values(allEvents).execute();
        console.log(`✅ Seeded ${allEvents.length} vehicle events`);
        console.log('🎉 Database seeding completed successfully!');
    }
    catch (error) {
        console.error('❌ Seeding failed:', error);
        process.exit(1);
    }
    finally {
        await db.destroy();
    }
}
seed();
