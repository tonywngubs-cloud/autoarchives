# AutoArchives

> African-native vehicle history platform for Botswana & SADC — fighting fraud with immutable ledgers + AI.

**Mission**: Foster a safe, trustworthy environment in the vehicle ecosystem across Botswana and the wider SADC region.

---

## Quick Start

```bash
# 1. Install dependencies
pnpm install

# 2. Configure environment
cp .env.example .env.local
# Edit .env.local with your values (DB, JWT secrets, payment keys, etc.)

# 3. Start local services (PostgreSQL, MinIO, Redis)
docker-compose up -d

# 4. Run migrations & seed test data
pnpm run db:migrate
pnpm run db:seed

# 5. Start all development servers
pnpm run dev
```

**Access points:**
- Frontend: http://localhost:5173
- Backend API: http://localhost:3000
- AI Service: http://localhost:8000
- API Health: http://localhost:3000/api/health
- MinIO Console: http://localhost:9001 (autoarchives / autoarchives_dev)

---

## Documentation

All project context lives in [`docs/`](docs/):

| File | Purpose |
|------|---------|
| [`docs/INDEX.md`](docs/INDEX.md) | Navigation hub |
| [`docs/01-founder-profile.md`](docs/01-founder-profile.md) | Founder values & motivation |
| [`docs/02-business-context.md`](docs/02-business-context.md) | Mission, users, pain points |
| [`docs/03-product-vision.md`](docs/03-product-vision.md) | 5 MVP interfaces |
| [`docs/04-ai-cognitive-load.md`](docs/04-ai-cognitive-load.md) | AI principles & tone |
| [`docs/05-compliance-regulatory.md`](docs/05-compliance-regulatory.md) | DPA, SADC, privacy |
| [`docs/06-tech-stack.md`](docs/06-tech-stack.md) | Architecture, DB, APIs |
| [`docs/07-dev-workflow.md`](docs/07-dev-workflow.md) | Git, CI/CD, testing |
| [`docs/08-documentation-org.md`](docs/08-documentation-org.md) | Doc organization |
| [`docs/09-timeline.md`](docs/09-timeline.md) | Phase gates & deliverables |
| [`docs/10-success-metrics.md`](docs/10-success-metrics.md) | KPIs & measurement |
| [`docs/11-brand-guardrails.md`](docs/11-brand-guardrails.md) | Visual, tone, accessibility |

---

## Monorepo Structure

```
autoarchives/
├── .github/workflows/        # CI/CD pipelines
├── .husky/                   # Git hooks
├── docs/                     # Project documentation
├── shared/                   # Shared types, schemas, utils (TypeScript)
├── frontend/                 # React + Vite (Buyer, Owner, Partner, Admin portals)
├── backend/                  # Node.js + Express (Core API)
│   ├── src/
│   │   ├── routes/           # API endpoints
│   │   ├── middleware/       # Auth, RBAC, validation
│   │   ├── services/         # Business logic
│   │   ├── lib/              # Ledger, crypto
│   │   └── db/               # Kysely database
│   ├── migrations/           # SQL migrations
│   └── scripts/              # Migration, seed, reset
├── ai-service/               # Python FastAPI (Fraud, Appraisal, OCR)
│   ├── src/
│   │   ├── fraud/            # Fraud detection models
│   │   ├── appraisal/        # Vehicle valuation
│   │   ├── ocr/              # Document extraction
│   │   └── health/           # Health checks
│   └── tests/                # Pytest fixtures
├── docker-compose.yml        # Local services (Postgres, MinIO, Redis)
├── turbo.json                # Turborepo config
└── package.json              # Root workspace config
```

---

## Development Workflow

### Git (Trunk-Based)
```bash
# Create feature branch
git checkout -b feat/your-feature

# Small, logical commits
git commit -m "feat(ledger): add hash chain verification"

# Push and open PR against main
git push origin feat/your-feature
```

### Testing
```bash
# All tests
pnpm test

# Specific packages
pnpm --filter backend run test
pnpm --filter frontend run test
pnpm --filter @autoarchives/shared run test
cd ai-service && pytest tests/

# Ledger integrity tests
pnpm --filter backend run test:ledger
```

### Database
```bash
# Run migrations
pnpm run db:migrate

# Seed test data
pnpm run db:seed

# Full reset (drop + migrate + seed)
pnpm run db:reset
```

---

## Phase 1 MVP Scope (Dec 2026 – Feb 2027)

| Component | Status |
|-----------|--------|
| PostgreSQL schema + migrations | ✅ Scaffolded |
| SHA-256 hash chain ledger | ✅ Scaffolded |
| RBAC (BUYER, OWNER, INSURER, MECHANIC, ADMIN) | ✅ Scaffolded |
| Secret-code partner auth | ✅ Scaffolded |
| VIN lookup API | ✅ Scaffolded |
| Event logging (service, accident, claim, transfer, inspection) | ✅ Scaffolded |
| Payment integration (Orange Money, MyZaka, Stripe) | 🔄 Stubs |
| Buyer portal (search, pay, report, PDF, WhatsApp) | ✅ Scaffolded |
| Owner portal (claim, add events, verified link) | ✅ Scaffolded |
| Partner forms (mobile, secret code) | ✅ Scaffolded |
| Admin dashboard (conflicts, verify, partners) | ✅ Scaffolded |
| CI/CD pipeline | ✅ Scaffolded |

---

## Key Technical Decisions (ADRs)

| ADR | Title |
|-----|-------|
| 0001 | Hash Chain over Live Blockchain |
| 0002 | PostgreSQL + JSONB for SADC Metadata |
| 0003 | Secret-Code Auth for Partners |
| 0004 | Python AI Service Separate from Core API |
| 0005 | PII Off-Ledger with Hash References |
| 0006 | Vercel + Railway/Render Split Deploy |

Full ADRs in [`docs/decisions/`](docs/decisions/).

---

## Environment Variables

See [`.env.example`](.env.example) for all required variables. Key categories:

- **Server**: `NODE_ENV`, `PORT`, `API_VERSION`
- **Database**: `DATABASE_URL` (PostgreSQL)
- **Auth**: `JWT_SECRET`, `JWT_REFRESH_SECRET` (min 32 chars each)
- **Encryption**: `ENCRYPTION_KEY` (32-byte hex for PII)
- **Payments**: Orange Money, MyZaka, Stripe credentials
- **AI Service**: `AI_SERVICE_URL`, `AI_SERVICE_KEY`
- **Storage**: S3-compatible (MinIO local)

---

## Deployment

| Environment | Trigger |
|-------------|---------|
| Preview | Push to any branch |
| Staging | Push to `main` (auto) |
| Production | Git tag `v*` (manual approval) |

**Health checks required for deploy:**
- `GET /api/health` → 200 `{ "status": "ok", "db": "connected", "ledger": "verified" }`
- `GET /api/health/ready` → 200 (dependencies ready)

**Rollback:**
- Vercel: Instant via dashboard/CLI
- Railway/Render: `railway rollback` / `render rollback`

---

## Compliance

- **Botswana Data Protection Act 2024** (Act No. 18)
- **PII off-ledger** with hash references
- **DPIA** required for AI scoring
- **72-hour breach notification** readiness
- **Right to erasure** via crypto-shredding
- **SADC cross-border** data residency controls

See [`docs/05-compliance-regulatory.md`](docs/05-compliance-regulatory.md).

---

## Brand

**Positioning**: Safe + Luxurious + Easy-Going

- **Safe**: Quietly reassuring, honest confidence, no fear-mongering
- **Luxurious**: Dark-navy automotive aesthetic, refined typography, deliberate motion
- **Easy-Going**: Conversational copy, low-friction flows, calm expert tone

See [`docs/11-brand-guardrails.md`](docs/11-brand-guardrails.md).

---

## License

Proprietary — AutoArchives (Botswana)

---

> *"It's Not About You, It's About The Other Person"*