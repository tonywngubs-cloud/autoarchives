# Documentation & Artifact Organisation

> **Purpose**: How we organise docs, diagrams, specs, and roadmap artifacts — kept in sync with code.

---

## Repo Markdown Structure (`docs/`)

```
docs/
├── 01-founder-profile.md           # Founder context & values
├── 02-business-context.md          # Mission, users, pain points, market
├── 03-product-vision.md            # Five MVP interfaces
├── 04-ai-cognitive-load.md         # AI principles, role-tailored views, tone
├── 05-compliance-regulatory.md     # DPA, SADC, AI governance, AML
├── 06-tech-stack.md                # Stack, architecture, DB schema, APIs
├── 07-dev-workflow.md              # Git, CI/CD, testing strategy
├── 08-documentation-org.md         # This file
├── 09-timeline.md                  # Phase gates & deliverables
├── 10-success-metrics.md           # KPIs & measurement
├── 11-brand-guardrails.md          # Brand pillars, tone, design principles
├── architecture.md                 # System layers, data flow, RBAC boundaries
├── ai-assessment-fraud.md          # Model details, prompts, confidence rules
├── compliance-privacy.md           # DPA deep-dive, redaction, audit logging
├── decisions/                      # Architecture Decision Records (ADRs)
│   ├── 0001-hash-chain-over-live-chain.md
│   ├── 0002-postgres-plus-jsonb.md
│   ├── 0003-secret-code-auth-partners.md
│   ├── 0004-python-ai-service-separate.md
│   ├── 0005-pii-off-ledger.md
│   └── 0006-vercel-railway-split-deploy.md
└── reference/                      # Quick-reference cards
    ├── api-contracts.md
    ├── event-types.md
    ├── rbac-matrix.md
    └── environment-variables.md
```

### Root `README.md`
```markdown
# AutoArchives

African-native vehicle history platform for Botswana & SADC — fighting fraud with immutable ledgers + AI.

## Quick Start
```bash
pnpm install
cp .env.example .env.local
pnpm run db:migrate
pnpm run db:seed
pnpm run dev
```

## Documentation
- **Founder & Business**: `docs/01-founder-profile.md`, `docs/02-business-context.md`
- **Product**: `docs/03-product-vision.md`, `docs/04-ai-cognitive-load.md`
- **Technical**: `docs/06-tech-stack.md`, `docs/07-dev-workflow.md`
- **Compliance**: `docs/05-compliance-regulatory.md`
- **Planning**: `docs/09-timeline.md`, `docs/10-success-metrics.md`
- **Brand**: `docs/11-brand-guardrails.md`
- **Decisions**: `docs/decisions/`

## Architecture
See `docs/architecture.md` for system diagram, data flow, and RBAC boundaries.

## Testing
```bash
pnpm run test           # Backend + Ledger
pytest ai-service/tests # AI Service
pnpm run test:smoke     # Critical journeys
```

## Deploy
- Preview: Push to any branch → auto-deploy to Vercel/Railway preview
- Staging: Push to `main` → auto-deploy to staging
- Production: Tag `v*` → manual approval → production deploy
```
```

---

## Diagrams & Visual Specs

### Format: Text-First (Mermaid/PlantUML)
- **Source files** committed alongside exported PNG/SVG
- **Easy to diff** in PR reviews
- **Regeneratable** from source

### Diagram Types & Locations
| Diagram | Source | Exports | Purpose |
|---------|--------|---------|---------|
| System Architecture | `docs/architecture.mmd` | `.png`, `.svg` | High-level layers, services, data flow |
| Sequence: Buyer Check | `docs/sequences/buyer-check.mmd` | | VIN search → pay → report → PDF |
| Sequence: Owner Claim | `docs/sequences/owner-claim.mmd` | | Claim car → add event → verified link |
| Sequence: Partner Log | `docs/sequences/partner-log.mmd` | | Secret code → log event → quick check |
| ERD: Core Schema | `docs/er/core.mmd` | | Vehicles, events, users, partners |
| ERD: Ledger | `docs/er/ledger.mmd` | | Hash chain, batch anchors |
| RBAC Matrix | `docs/rbac.mmd` | | Role × Endpoint permissions |
| AI Pipeline | `docs/ai/pipeline.mmd` | | Fraud → Appraisal → Narrative → OCR |

### Mermaid Example (Architecture)
```mermaid
%% docs/architecture.mmd
graph TB
    subgraph Users
        Buyer[Buyer]
        Owner[Owner]
        Insurer[Insurer]
        Mechanic[Mechanic]
        Admin[Admin]
    end

    subgraph Frontend[React + Vite]
        BuyerPortal[Buyer Portal]
        OwnerPortal[Owner Portal]
        PartnerPortal[Partner Portal]
        AdminDash[Admin Dashboard]
    end

    subgraph CoreAPI[Node.js + Express]
        Auth[Auth & RBAC]
        Vehicle[Vehicle & VIN Lookup]
        Events[Event Logging]
        Ledger[Ledger Verification]
        Payments[Payment Integration]
        AIOrch[AI Orchestration]
    end

    subgraph Data
        PG[(PostgreSQL/Neon)]
        S3[(S3/IPFS Files)]
        AI[Python AI Service]
    end

    Buyer --> BuyerPortal
    Owner --> OwnerPortal
    Insurer --> PartnerPortal
    Mechanic --> PartnerPortal
    Admin --> AdminDash

    BuyerPortal --> CoreAPI
    OwnerPortal --> CoreAPI
    PartnerPortal --> CoreAPI
    AdminDash --> CoreAPI

    CoreAPI --> PG
    CoreAPI --> S3
    CoreAPI --> AI
```

---

## API & Schema Specs (Version Controlled)

| Spec | Location | Format |
|------|----------|--------|
| **OpenAPI 3.0** | `docs/reference/openapi.yaml` | YAML (source) + HTML (Redoc) |
| **Database Migrations** | `backend/migrations/` | Numbered SQL (`001_create_vehicles.sql`) |
| **Event Payload Schemas** | `docs/reference/event-schemas.json` | JSON Schema per event_type |
| **AI Service Contracts** | `ai-service/contracts/` | Pydantic models + JSON examples |
| **Webhook Specs** | `docs/reference/webhooks.md` | Payment, notification callbacks |

### OpenAPI Generation (CI)
```yaml
# .github/workflows/docs.yml
- name: Generate API Docs
  run: |
    npx @redocly/cli build-docs docs/reference/openapi.yaml -o public/api-docs.html
    # Commit updated HTML to gh-pages branch
```

---

## Checklists, Roadmap & Test Fixtures

### Phase Checklists (Markdown)
```
docs/checklists/
├── mvp-ledger-lookup.md        # Dec 2026–Feb 2027
├── ai-fraud-appraisal-v1.md    # Mar–Apr 2027
├── pilot-hardening.md          # May–Jun 2027
└── public-release-v1.md        # Jul–Sep 2027
```

### Example: `mvp-ledger-lookup.md`
```markdown
# MVP: Core Ledger & Lookup (Dec 2026–Feb 2027)

## Database & Ledger
- [ ] PostgreSQL schema: vehicles, vehicle_events, users, partners, audit_logs
- [ ] SHA-256 hash chain: genesis, linking, verification, tamper detection
- [ ] Batch anchoring (Merkle root → periodic timestamp)
- [ ] PII encryption at rest (off-ledger references only)
- [ ] JSONB indexes for SADC metadata queries

## RBAC & Auth
- [ ] JWT auth with roles: BUYER, OWNER, INSURER, MECHANIC, ADMIN
- [ ] Secret-code auth for partners (no dashboard)
- [ ] Admin impersonation audit trail

## Core API Endpoints
- [ ] GET /api/vehicles/:vin — public lookup (buyer)
- [ ] POST /api/vehicles/:vin/claim — owner claim with Omang/Blue Book
- [ ] POST /api/events/service — mechanic secret code + payload
- [ ] POST /api/events/claim — insurer secret code + payload
- [ ] POST /api/events/accident — owner + photo proof
- [ ] GET /api/admin/reports — admin all events + conflict flags
- [ ] POST /api/admin/verify — admin GOLD VERIFIED / FAKE

## Frontend
- [ ] Buyer portal: search, pay (P49), view report, download PDF, WhatsApp share
- [ ] Owner portal: claim, add event, verified link
- [ ] Partner forms: mobile-friendly, secret code, photo upload
- [ ] Admin dashboard: conflict list, verify/reject, partner management

## Payments
- [ ] Orange Money integration (sandbox → production)
- [ ] MyZaka integration
- [ ] Card (Stripe/PayFast)
- [ ] Payment webhook → report unlock

## Compliance
- [ ] Privacy notices at every collection point
- [ ] 72-hr breach response plan documented
- [ ] DPIA for ledger completed
- [ ] Data retention schedule implemented

## Testing
- [ ] Ledger unit tests: 100% hash chain coverage
- [ ] RBAC integration tests: all role × endpoint combos
- [ ] Critical journey smoke tests: buyer, owner, mechanic, admin
- [ ] CI pipeline: lint, typecheck, test, preview deploy
```

### Test Fixtures (Committed)
```
tests/fixtures/
├── vehicles/
│   ├── clean_vehicle.json
│   ├── odometer_rollback.json
│   ├── ownership_churn.json
│   ├── claim_pattern.json
│   ├── import_mismatch.json
│   └── conflicting_records.json
├── events/
│   ├── service_event.json
│   ├── accident_event.json
│   ├── claim_event.json
│   └── transfer_event.json
└── documents/
    ├── sample_invoice.pdf
    ├── sample_inspection.jpg
    └── sample_bluebook.pdf
```

---

## When to Use External Wiki/Shared Docs

| Use External Wiki | Keep in Repo |
|-------------------|--------------|
| Partner onboarding guides | Technical architecture |
| Pitch decks / investor materials | API contracts & schemas |
| Compliance packets for regulators | ADRs & decision rationale |
| Non-technical stakeholder updates | Test fixtures & regression data |
| Marketing / brand guidelines | Deployment runbooks |

**Rule**: Repo Markdown = technical source of truth. External = communication layer only.

---

## Documentation Maintenance

| Trigger | Action |
|---------|--------|
| New ADR created | Add to `docs/decisions/`, update `docs/reference/adr-index.md` |
| Schema change | Update migration + OpenAPI + event schemas in same PR |
| AI model version bump | Update `ai-assessment-fraud.md` + model version in contracts |
| New partner type | Update RBAC matrix + partner onboarding checklist |
| Compliance update | Update `compliance-privacy.md` + DPIA if needed |
| Phase gate passed | Archive checklist, create next phase checklist |

> **Principle**: Documentation lives *with* the code. If it's not in the repo, it doesn't exist for the next developer (including future you).