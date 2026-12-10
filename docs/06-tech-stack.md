# Technology Stack & Architecture

> **Purpose**: Document the chosen stack, architectural patterns, and rationale — single source of truth for technical decisions.

---

## Stack Overview

| Layer | Technology | Rationale |
|-------|------------|-----------|
| **Frontend** | React + Vite + modular CSS | Fast iteration, interactive reports, role-based portals, "premium automotive" UI without heavy framework lock-in |
| **Core API** | Node.js + Express | Clean structure (routes/controllers/models/middleware), auth, RBAC, VIN lookups, workflows |
| **Primary DB** | PostgreSQL (Neon) | Relational fit for vehicles, users, roles, transfers, records, audit logs; JSONB for variable SADC metadata |
| **Ledger/Tamper-Evidence** | Append-only SHA-256 hash chain + verifiable event ledger | `prev_hash + payload + timestamp + actor` per event; batch anchoring; mathematically detectable tampering; fast queries; privacy-friendly; pluggable chain adapter later |
| **AI/Assessment Service** | Python (FastAPI/Flask) + scikit-learn + LLM summary layer | Tabular fraud/anomaly models (mileage curves, ownership churn, claims); structured prompts for plain-language briefs; provider-agnostic |
| **File/Document Storage** | S3-compatible / IPFS with SHA-256 content hashes | Inspection photos, invoices, certs off-db; file hash in event record → alteration detection |
| **Hosting/Deploy** | Vercel (React) + Railway/Render/Fly.io/VM (Node/Python services, bg jobs) | Serverless for stateless; persistent for pooling, bg tasks, ML execution |

---

## System Architecture

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                              USERS                                           │
│  Buyer  │  Owner  │  Insurer  │  Mechanic  │  Admin  │  Partner (API)       │
└──────────┬──────────┬──────────┬──────────┬──────────┬──────────────────────┘
           │          │          │          │          │
           ▼          ▼          ▼          ▼          ▼
┌─────────────────────────────────────────────────────────────────────────────┐
│                        FRONTEND (React + Vite)                               │
│  • Buyer Portal (public, no-auth)                                           │
│  • Owner Portal (auth + verification)                                       │
│  • Partner Portal (secret-code auth: insurer/mechanic forms)                │
│  • Admin Dashboard (full RBAC)                                              │
└────────────────────────────────┬────────────────────────────────────────────┘
                                 │ HTTPS / REST + WebSocket
                                 ▼
┌─────────────────────────────────────────────────────────────────────────────┐
│                      CORE API (Node.js + Express)                            │
│  ┌─────────────┐ ┌─────────────┐ ┌─────────────┐ ┌─────────────────────┐   │
│  │ Auth & RBAC │ │ Vehicle &   │ │ Event       │ │ Ledger & Integrity  │   │
│  │ Middleware  │ │ VIN Lookup  │ │ Logging     │ │ Verification        │   │
│  └─────────────┘ └─────────────┘ └─────────────┘ └─────────────────────┘   │
│  ┌─────────────┐ ┌─────────────┐ ┌─────────────┐ ┌─────────────────────┐   │
│  │ Payment     │ │ Notification│ │ Admin &     │ │ AI Orchestration    │   │
│  │ Integration │ │ (Email/WA)  │ │ Partner Mgmt│ │ (calls Python svc)  │   │
│  └─────────────┘ └─────────────┘ └─────────────┘ └─────────────────────┘   │
└────────────────────────────────┬────────────────────────────────────────────┘
                                 │
         ┌───────────────────────┼───────────────────────┐
         ▼                       ▼                       ▼
┌──────────────────┐  ┌──────────────────┐  ┌──────────────────┐
│  PostgreSQL      │  │  File Storage    │  │  AI Service      │
│  (Neon)          │  │  (S3/IPFS)       │  │  (Python/FastAPI)│
│  • Vehicles      │  │  • Photos        │  │  • Fraud models  │
│  • Users/Roles   │  │  • Invoices      │  │  • Appraisal     │
│  • Events        │  │  • Certificates  │  │  • LLM summaries │
│  • Ledger Hashes │  │  • SHA-256 hash  │  │  • OCR extraction│
│  • Audit Logs    │  │    per file      │  │                  │
│  • JSONB: SADC   │  │                  │  │                  │
│    metadata      │  │                  │  │                  │
└──────────────────┘  └──────────────────┘  └──────────────────┘
```

---

## Ledger Design: Append-Only Hash Chain

### Event Record Structure
```json
{
  "event_id": "uuid-v4",
  "vin": "WBAXXXXXXXXXXXXXX",
  "event_type": "SERVICE | ACCIDENT | TRANSFER | INSPECTION | CLAIM | IMPORT",
  "actor": {
    "role": "OWNER | INSURER | MECHANIC | ADMIN | DRTS",
    "partner_id": "partner-uuid | null",
    "verified_by": "admin-uuid | null"
  },
  "payload": {
    "date": "2026-01-15",
    "mileage": 87450,
    "description": "Major service - timing belt, brakes",
    "photos": ["s3://bucket/hash1.jpg", "s3://bucket/hash2.jpg"],
    "documents": ["s3://bucket/hash3.pdf"],
    "metadata": { "country": "BW", "garage_id": "uuid" }
  },
  "prev_hash": "sha256_hash_of_previous_event",
  "current_hash": "sha256(prev_hash + canonical_json(payload) + timestamp + actor)",
  "timestamp": "2026-01-15T10:30:00Z",
  "batch_anchor": "sha256_hash_of_batch_merkle_root | null"
}
```

### Tamper Detection
- **Single event alteration**: `current_hash` won't match recomputed value
- **Chain break**: `prev_hash` of next event won't match altered event's `current_hash`
- **Verification**: Recompute from genesis → any mismatch = tampering detected
- **Batch anchoring**: Periodic Merkle root anchored to external timestamp (optional: blockchain, timestamping authority)

### Privacy by Design
- **PII never in payload** — only pseudonymous references (`owner_ref`, `partner_ref`)
- **PII stored off-chain** in encrypted, access-controlled table
- **Ledger stores `hash(PII_record)`** — rectification = new PII record + new hash appended

---

## Database Schema (Core Tables)

### `vehicles`
```sql
vin VARCHAR(17) PRIMARY KEY,
make VARCHAR(50), model VARCHAR(50), year INT, trim VARCHAR(50),
engine VARCHAR(50), color VARCHAR(30), body_type VARCHAR(30),
first_registration_date DATE, first_registration_country CHAR(2),
import_history JSONB, -- [{date, port, clearance_cert, country}]
status VARCHAR(20), -- ACTIVE, STOLEN, SCRAPPED, EXPORTED
created_at TIMESTAMPTZ, updated_at TIMESTAMPTZ
```

### `vehicle_events` (Ledger)
```sql
event_id UUID PRIMARY KEY,
vin VARCHAR(17) REFERENCES vehicles(vin),
event_type VARCHAR(30) NOT NULL,
actor_role VARCHAR(20) NOT NULL,
actor_partner_id UUID REFERENCES partners(partner_id),
verified_by_admin_id UUID REFERENCES admins(admin_id),
payload JSONB NOT NULL, -- structured per event_type
prev_hash CHAR(64) NOT NULL,
current_hash CHAR(64) NOT NULL,
batch_anchor_hash CHAR(64),
created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
-- INDEX on (vin, created_at), (current_hash), (actor_partner_id)
```

### `users` & `partners`
```sql
-- Users: buyers, owners, admins
user_id UUID PRIMARY KEY,
email VARCHAR(255) UNIQUE, phone VARCHAR(20),
omang_hash CHAR(64), -- hashed Omang for verification
role VARCHAR(20), -- BUYER, OWNER, ADMIN
verified BOOLEAN DEFAULT FALSE,
created_at TIMESTAMPTZ

-- Partners: insurers, garages, dealerships, DRTS
partner_id UUID PRIMARY KEY,
name VARCHAR(100), type VARCHAR(20), -- INSURER, GARAGE, DEALERSHIP, GOVT
secret_code_hash CHAR(64), -- for form authentication
contact_email VARCHAR(255), contact_phone VARCHAR(20),
status VARCHAR(20), -- ACTIVE, SUSPENDED, REVOKED
created_at TIMESTAMPTZ
```

### `audit_logs`
```sql
log_id UUID PRIMARY KEY,
actor_type VARCHAR(20), -- USER, PARTNER, ADMIN, SYSTEM
actor_id UUID,
action VARCHAR(50), -- CREATE_EVENT, VERIFY_EVENT, FLAG_CONFLICT, EXPORT_REPORT
target_type VARCHAR(20), -- VEHICLE, EVENT, USER, PARTNER
target_id UUID,
details JSONB,
ip_address INET, user_agent TEXT,
created_at TIMESTAMPTZ DEFAULT NOW()
```

---

## AI Service API Contract

### `POST /assess/fraud`
```json
// Request
{
  "vin": "WBAXXXXXXXXXXXXXX",
  "events": [...], // full event history from ledger
  "vehicle": {...} // base vehicle info
}

// Response
{
  "risk_level": "LOW | MEDIUM | HIGH",
  "risk_score": 0.0-1.0,
  "flags": [
    {
      "type": "ODOMETER_ROLLBACK | OWNERSHIP_CHURN | CLAIM_PATTERN | IMPORT_MISMATCH",
      "confidence": 0.0-1.0,
      "evidence": ["event_id_1", "event_id_2"],
      "explanation": "Mileage dropped from 87k to 42k between 2024-03 and 2024-06"
    }
  ],
  "model_version": "fraud-v1.3.0",
  "assessed_at": "2026-01-15T10:30:00Z"
}
```

### `POST /assess/appraisal`
```json
// Request
{
  "vin": "WBAXXXXXXXXXXXXXX",
  "events": [...],
  "vehicle": {...},
  "market_context": { "country": "BW", "region": "GABORONE" }
}

// Response
{
  "value_range": { "min": 85000, "max": 95000, "currency": "BWP" },
  "confidence": 0.75,
  "drivers": [
    { "factor": "verified_dealer_service", "impact_bwp": 6000, "direction": "POSITIVE" },
    { "factor": "structural_repair_2024", "impact_bwp": -12000, "direction": "NEGATIVE" },
    { "factor": "single_owner", "impact_bwp": 3000, "direction": "POSITIVE" }
  ],
  "blind_spots": ["no_record_2019_2021_likely_imported"],
  "narrative": "This vehicle shows consistent dealer service history...",
  "model_version": "appraisal-v1.1.0",
  "assessed_at": "2026-01-15T10:30:00Z"
}
```

### `POST /extract/ocr`
```json
// Request
{ "document_url": "s3://bucket/hash.pdf", "document_type": "INVOICE | INSPECTION | REGISTRATION" }

// Response
{
  "extracted": {
    "vin": "WBAXXXXXXXXXXXXXX",
    "date": "2026-01-15",
    "mileage": 87450,
    "parts": ["Timing belt", "Brake pads", "Oil filter"],
    "labour_hours": 3.5,
    "garage_name": "Gaborone Auto Centre",
    "garage_stamp_detected": true
  },
  "confidence": 0.92,
  "model_version": "ocr-v1.0.0"
}
```

---

## Deployment Topology

| Environment | Frontend (Vercel) | Core API (Railway/Render) | AI Service (Railway/Render) | DB (Neon) | File Storage |
|-------------|-------------------|---------------------------|----------------------------|-----------|--------------|
| **Preview** | Branch deploy | Branch deploy | Branch deploy | Branch DB | Bucket per env |
| **Staging** | `staging.autoarchives.co.bw` | `staging-api.autoarchives.co.bw` | `staging-ai.autoarchives.co.bw` | Staging DB | Staging bucket |
| **Production** | `autoarchives.co.bw` | `api.autoarchives.co.bw` | `ai.autoarchives.co.bw` | Prod DB | Prod bucket |

### Environment Variables (Key)
```bash
# Core API
DATABASE_URL=postgresql://...
JWT_SECRET=...
ENCRYPTION_KEY=... # for PII encryption
PAYMENT_PROVIDER=orangemoney|myzaka|stripe
PAYMENT_SECRET=...
AI_SERVICE_URL=https://ai.autoarchives.co.bw
AI_SERVICE_KEY=...
S3_ENDPOINT=... S3_BUCKET=... S3_ACCESS_KEY=... S3_SECRET_KEY=...

# AI Service
FRAUD_MODEL_PATH=/models/fraud-v1.3.0.joblib
APPRAISAL_MODEL_PATH=/models/appraisal-v1.1.0.joblib
LLM_PROVIDER=openai|anthropic|local
LLM_API_KEY=...
OCR_MODEL_PATH=/models/ocr-v1.0.0.pt
CORE_API_URL=https://api.autoarchives.co.bw
CORE_API_KEY=...
```

---

## ADR Index (Architecture Decision Records)

| ADR | Title | Status |
|-----|-------|--------|
| 0001 | Hash Chain over Live Blockchain | Accepted |
| 0002 | PostgreSQL + JSONB for SADC Metadata | Accepted |
| 0003 | Secret-Code Auth for Partners (No Dashboard) | Accepted |
| 0004 | Python AI Service Separate from Core API | Accepted |
| 0005 | PII Off-Ledger with Hash References | Accepted |
| 0006 | Vercel + Railway/Render Split Deploy | Accepted |

*Full ADRs in `docs/decisions/`*