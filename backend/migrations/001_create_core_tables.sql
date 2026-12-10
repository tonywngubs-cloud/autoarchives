-- AutoArchives Core Database Schema
-- Migration 001: Create core tables
-- Run with: pnpm --filter backend run db:migrate

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ============================================
-- VEHICLES
-- ============================================
CREATE TABLE vehicles (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    vin VARCHAR(17) NOT NULL UNIQUE,
    make VARCHAR(50) NOT NULL,
    model VARCHAR(50) NOT NULL,
    year INTEGER NOT NULL CHECK (year >= 1900 AND year <= EXTRACT(YEAR FROM CURRENT_DATE) + 1),
    trim VARCHAR(50),
    engine VARCHAR(50),
    color VARCHAR(30),
    body_type VARCHAR(30),
    first_registration_date DATE,
    first_registration_country CHAR(2),
    import_history JSONB DEFAULT '[]',
    status VARCHAR(20) NOT NULL DEFAULT 'UNKNOWN'
        CHECK (status IN ('ACTIVE', 'STOLEN', 'SCRAPPED', 'EXPORTED', 'UNKNOWN')),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_vehicles_vin ON vehicles(vin);
CREATE INDEX idx_vehicles_make_model_year ON vehicles(make, model, year);
CREATE INDEX idx_vehicles_status ON vehicles(status);
CREATE INDEX idx_vehicles_first_reg_country ON vehicles(first_registration_country);

-- ============================================
-- USERS (Buyers, Owners, Admins)
-- ============================================
CREATE TABLE users (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    email VARCHAR(255) NOT NULL UNIQUE,
    phone VARCHAR(20),
    password_hash VARCHAR(255) NOT NULL,
    omang_hash CHAR(64), -- SHA-256 of Omang number
    role VARCHAR(20) NOT NULL DEFAULT 'BUYER'
        CHECK (role IN ('BUYER', 'OWNER', 'INSURER', 'MECHANIC', 'ADMIN')),
    verified BOOLEAN NOT NULL DEFAULT FALSE,
    last_login_at TIMESTAMPTZ,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_users_role ON users(role);
CREATE INDEX idx_users_omang_hash ON users(omang_hash);

-- ============================================
-- PARTNERS (Insurers, Garages, Dealerships, Govt)
-- ============================================
CREATE TABLE partners (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name VARCHAR(100) NOT NULL,
    type VARCHAR(20) NOT NULL
        CHECK (type IN ('INSURER', 'GARAGE', 'DEALERSHIP', 'GOVT')),
    secret_code_hash CHAR(64) NOT NULL, -- bcrypt hash of secret code
    contact_email VARCHAR(255) NOT NULL,
    contact_phone VARCHAR(20),
    status VARCHAR(20) NOT NULL DEFAULT 'ACTIVE'
        CHECK (status IN ('ACTIVE', 'SUSPENDED', 'REVOKED')),
    verified_by_admin_id UUID REFERENCES users(id),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_partners_type ON partners(type);
CREATE INDEX idx_partners_status ON partners(status);

-- ============================================
-- VEHICLE EVENTS (Ledger - Append Only)
-- ============================================
CREATE TABLE vehicle_events (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    vin VARCHAR(17) NOT NULL REFERENCES vehicles(vin) ON DELETE RESTRICT,
    event_type VARCHAR(30) NOT NULL
        CHECK (event_type IN (
            'SERVICE', 'ACCIDENT', 'TRANSFER', 'INSPECTION',
            'CLAIM', 'IMPORT', 'THEFT_FLAG', 'VERIFICATION'
        )),
    actor_role VARCHAR(20) NOT NULL
        CHECK (actor_role IN ('BUYER', 'OWNER', 'INSURER', 'MECHANIC', 'ADMIN', 'GARAGE', 'DEALERSHIP', 'GOVT')),
    actor_user_id UUID REFERENCES users(id),
    actor_partner_id UUID REFERENCES partners(id),
    payload JSONB NOT NULL,
    prev_hash CHAR(64) NOT NULL,
    current_hash CHAR(64) NOT NULL,
    batch_anchor_hash CHAR(64),
    verified_by_admin_id UUID REFERENCES users(id),
    verification_status VARCHAR(20) NOT NULL DEFAULT 'PENDING'
        CHECK (verification_status IN ('PENDING', 'GOLD_VERIFIED', 'REJECTED', 'FAKE')),
    verification_notes TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_vehicle_events_vin ON vehicle_events(vin);
CREATE INDEX idx_vehicle_events_created_at ON vehicle_events(created_at DESC);
CREATE INDEX idx_vehicle_events_type ON vehicle_events(event_type);
CREATE INDEX idx_vehicle_events_actor_partner ON vehicle_events(actor_partner_id);
CREATE INDEX idx_vehicle_events_actor_user ON vehicle_events(actor_user_id);
CREATE INDEX idx_vehicle_events_verification ON vehicle_events(verification_status);
CREATE INDEX idx_vehicle_events_prev_hash ON vehicle_events(prev_hash);
CREATE INDEX idx_vehicle_events_current_hash ON vehicle_events(current_hash);
CREATE INDEX idx_vehicle_events_batch_anchor ON vehicle_events(batch_anchor_hash);
CREATE INDEX idx_vehicle_events_vin_created ON vehicle_events(vin, created_at DESC);

-- ============================================
-- PAYMENTS
-- ============================================
CREATE TABLE payments (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE RESTRICT,
    vin VARCHAR(17) NOT NULL REFERENCES vehicles(vin) ON DELETE RESTRICT,
    amount BIGINT NOT NULL CHECK (amount >= 0), -- Amount in thebe (1 BWP = 100 thebe)
    method VARCHAR(20) NOT NULL
        CHECK (method IN ('ORANGE_MONEY', 'MYZAKA', 'CARD')),
    status VARCHAR(20) NOT NULL DEFAULT 'PENDING'
        CHECK (status IN ('PENDING', 'COMPLETED', 'FAILED', 'REFUNDED', 'EXPIRED')),
    provider_ref VARCHAR(100),
    webhook_data JSONB,
    completed_at TIMESTAMPTZ,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_payments_user ON payments(user_id);
CREATE INDEX idx_payments_vin ON payments(vin);
CREATE INDEX idx_payments_status ON payments(status);
CREATE INDEX idx_payments_provider_ref ON payments(provider_ref);
CREATE INDEX idx_payments_user_vin_status ON payments(user_id, vin, status);

-- ============================================
-- REPORTS
-- ============================================
CREATE TABLE reports (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    vin VARCHAR(17) NOT NULL REFERENCES vehicles(vin) ON DELETE RESTRICT,
    payment_id UUID NOT NULL REFERENCES payments(id) ON DELETE RESTRICT,
    verdict VARCHAR(30) NOT NULL
        CHECK (verdict IN ('VERIFIED', 'REVIEW_RECOMMENDED', 'HIGH_RISK')),
    summary JSONB NOT NULL,
    pdf_url TEXT,
    expires_at TIMESTAMPTZ NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_reports_vin ON reports(vin);
CREATE INDEX idx_reports_payment ON reports(payment_id);
CREATE INDEX idx_reports_verdict ON reports(verdict);
CREATE INDEX idx_reports_expires ON reports(expires_at);

-- ============================================
-- AUDIT LOGS
-- ============================================
CREATE TABLE audit_logs (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    actor_type VARCHAR(20) NOT NULL
        CHECK (actor_type IN ('USER', 'PARTNER', 'ADMIN', 'SYSTEM')),
    actor_id UUID NOT NULL,
    action VARCHAR(50) NOT NULL,
    target_type VARCHAR(20) NOT NULL
        CHECK (target_type IN ('VEHICLE', 'EVENT', 'USER', 'PARTNER', 'PAYMENT', 'REPORT', 'SYSTEM')),
    target_id UUID NOT NULL,
    details JSONB,
    ip_address INET,
    user_agent TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_audit_logs_actor ON audit_logs(actor_type, actor_id);
CREATE INDEX idx_audit_logs_target ON audit_logs(target_type, target_id);
CREATE INDEX idx_audit_logs_action ON audit_logs(action);
CREATE INDEX idx_audit_logs_created ON audit_logs(created_at DESC);

-- ============================================
-- UPDATED_AT TRIGGER FUNCTION
-- ============================================
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Apply updated_at triggers
CREATE TRIGGER update_vehicles_updated_at BEFORE UPDATE ON vehicles
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_users_updated_at BEFORE UPDATE ON users
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_partners_updated_at BEFORE UPDATE ON partners
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_vehicle_events_updated_at BEFORE UPDATE ON vehicle_events
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_payments_updated_at BEFORE UPDATE ON payments
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_reports_updated_at BEFORE UPDATE ON reports
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- ============================================
-- GENESIS LEDGER ENTRY (for each VIN's first event)
-- ============================================
-- The genesis prev_hash is '0'.repeat(64) - handled in application code
-- No database-level enforcement needed for hash chain integrity