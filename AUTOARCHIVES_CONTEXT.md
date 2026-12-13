# AutoArchives — Project Context & Foundation

> **Single source of truth** for product vision, technical architecture, compliance, and founder principles.  
> Keep this file in sync with major decisions; link to it from ADRs, specs, and onboarding docs.

---

## 1. Founder Profile & Motivation

| Aspect | Detail |
|--------|--------|
| **Background** | Post-graduate, Honours in Information Technology. Software developer at church (data collection/reporting platforms). |
| **Core Motto** | *"It's Not About You, It's About The Other Person"* — adopted from church sermon. |
| **Personal Driver** | Automotive enthusiast (cars, bikes, trucks). Hurt by seeing people lose money to vehicle fraud: stolen vehicles, hidden histories, odometer rollbacks. |
| **Guiding Values** | **Integrity, Honesty, Greater Good** — every decision filtered through "does this serve the other person?" |

---

## 2. Business & Market Context

### Core Mission
> Foster a **safe, trustworthy environment** in the vehicle ecosystem across Africa, beginning with Botswana and the wider SADC region — closing transparency gaps that global platforms may not cover in local vehicle markets.

### Primary Users & Stakeholders
| Role | Why They Care |
|------|---------------|
| **Buyers** | Avoid scams, stolen cars, hidden accidents, rolled-back odometers |
| **Owners/Sellers** | Prove vehicle is clean → sell for premium (est. +P10k) |
| **Insurers** | Detect fraudulent claims (same car claimed 3×), reduce corruption |
| **Banks** | Verify collateral before vehicle financing |
| **DRTS (Dept. of Road Transport & Safety)** | Potential data partner — *only if they agree to share* |
| **Garages/Service Centres** | Log mileage at service → prevents rollback, builds trust |
| **Dealerships** | Differentiate verified inventory, move stock faster |

### Pain Points Addressed
- **Zero transparency**: No way for buyers to check vehicle history before purchase
- **Odometer fraud**: Biggest scam in Botswana — mileage rolled back before sale
- **Stolen vehicles**: Buyers unknowingly purchase stolen cars
- **Insurance fraud**: Same vehicle claimed multiple times across insurers
- **Cross-border blind spots**: Imported used vehicles (majority of market) have no verifiable history
- **Corruption/Information asymmetry**: Honest sellers penalised; dishonest ones protected

---

## 3. Product Vision — MVP Interfaces

### 3.1 Buyer Interface — *The Money Maker*
- **Search**: Single box → VIN or Number Plate → one button
- **Pay**: P49 per check via Orange Money / Card / MyZaka — **no account needed**
- **Report**: 1-page PDF — VIN status, odometer, accident, ownership count, **VERDICT: VERIFIED or RED FLAG**
- **Share**: Download PDF or send via WhatsApp
- **No login, no browsing** — frictionless, transactional

### 3.2 Owner Interface — *The Truth Teller*
- **Claim My Car**: VIN + upload Omang (ID) / Blue Book (registration)
- **Add Event**: "Crashed / Serviced / Sold" + date + photo proof
- **Verified Link**: `autoarchives.co.bw/car/ABC123` — share with buyers
- **Incentive**: Verified car sells for ~P10k more

### 3.3 Insurance Interface — *The Corruption Killer*
- **Report Accident**: VIN + date + damage amount + assessment photo
- **Confirm Claim**: "Yes, we paid" + staff name + timestamp
- **History Check**: See if car already claimed 3× (fraud signal)
- **MVP Trick**: One form + secret code per insurer — **no dashboard needed**

### 3.4 Mechanic/Service Centre Interface — *The Mileage Guard*
- **Log Service**: VIN + mileage + work done + dashboard photo
- **Log Inspection**: "Inspected on date, mileage was X"
- **Quick Check**: Scan VIN → see if mileage makes sense before ordering parts
- **MVP Trick**: Same as insurance — one form, secret code, mobile-friendly link

### 3.5 Admin Interface — *You, The Judge*
- **See All Reports**: Unified list of every car, every event
- **Auto-Flag Conflicts**: "Owner says no accident, Insurance says accident → CONFLICT"
- **Verify/Reject**: Approve as **GOLD VERIFIED** or mark **FAKE**
- **Manage Users**: Issue secret codes to new partners, block bad actors

---

## 4. AI as Cognitive-Load Reducer

### Design Principles
| Principle | Implementation |
|-----------|----------------|
| **TL;DR + Why** | Replace 40 raw log entries with a short, readable narrative — highlight what matters for safety, legality, resale |
| **Progressive Disclosure** | Top-level verdict first (Clean / Review / High Risk) → expand for receipts only if needed |
| **Cross-Referencing** | Auto-detect hidden mismatches: import date vs. service stamp, trim specs vs. factory data |
| **Silent Anomaly Triage** | Background checks on mileage curves, ownership velocity, claim patterns — interrupt only on deviation with one-sentence explanation |
| **Evidence-Backed Appraisal** | Fair-value range with explicit drivers: `-P12k for structural rear repair 2024; +P6k for verified dealer service` |
| **Confidence & Blind-Spot Indicators** | Flag complete vs. incomplete data (cross-border/offline gaps) — tell user what to inspect physically |
| **Role-Tailored Views** | Buyer ≠ Bank officer ≠ Insurer ≠ Police — each sees prioritized risks/actions for their decision |
| **Frictionless Data Entry** | AI extracts VIN, odometer, dates, parts from uploaded invoices/photos — cuts typing, prevents entry errors |

> **In short**: AI acts like an experienced mechanic + fraud investigator + appraiser sitting beside the user — cross-checks in seconds, hands over clear recommendation with receipts.

---

## 5. Regulatory & Compliance Framework

### 5.1 Botswana Data Protection Act (Act No. 18 of 2024)
- **Lawful basis, minimisation, purpose limitation** for all personal data
- **Privacy notices, retention rules, 72-hr breach notification** readiness
- **Personal data = owner names, contacts, IDs, financial/loan details, behavioural data** — even if tied to VIN

### 5.2 High-Risk & Automated Processing Safeguards
- **DPIAs mandatory** for AI scoring/profiling
- **RBAC + human review** — no automated score alone penalises/blocks a user

### 5.3 Immutability vs. Privacy ("Right to Erasure/Rectification")
- **Keep personal identifiers OFF the ledger**
- Store **hashes/references or pseudonymous keys** on-chain; off-chain records where permitted
- Enables privacy compliance without breaking auditability

### 5.4 Road Transport, Police & Anti-Fraud Alignment
- **Never present platform flags as legal seizures, police clearances, or state determinations**
- Respect official authority (DRTS/BNTRIS, BPS, insurers, dealers)

### 5.5 Cross-Border & SADC Considerations
- **Jurisdiction, customs/import events, clearance status** = first-class data model attributes
- **SARPCCO vehicle clearance**, border verification systems integration readiness
- **Tenant/country isolation + data-residency controls** from day one (SA, Namibia, Zambia, Zimbabwe, etc.)

### 5.6 Anti-Fraud, Consumer Protection & Accuracy Risks
- **Frame AI outputs as risk indicators/probability signals** with evidence — not verdicts
- **Dispute/correction workflows** built in
- **Verified sources required** for high-impact claims

### 5.7 GDPR & International Privacy Principles
- **Anonymise/redact personal data** in public/buyer reports
- Vehicle history ≠ blank check to expose prior owners' data

### 5.8 AI Governance, Explainability & Liability
- **Explainable reasons, model versions, timestamps, confidence/uncertainty** on every AI assessment
- Aligns with EU AI Act, ISO/NIST AI risk practices

### 5.9 Financial/Insurance & AML Boundaries
- Payment flows → **licensed partners only**
- Clean audit trails for anti-fraud/AML

---

## 6. Technology Stack

| Layer | Choice | Rationale |
|-------|--------|-----------|
| **Frontend** | React + Vite + modular CSS | Fast iteration, interactive reports, role-based portals, "premium automotive" UI |
| **Core API** | Node.js + Express | Clean structure (routes/controllers/models/middleware), auth, RBAC, VIN lookups, workflows |
| **Primary DB** | PostgreSQL (Neon) | Relational fit for vehicles, users, roles, transfers, records, audit logs; JSONB for variable SADC metadata |
| **Ledger/Tamper-Evidence** | Append-only SHA-256 hash chain + verifiable event ledger | `prev_hash + payload + timestamp + actor` per event; batch anchoring; mathematically detectable tampering; fast queries; privacy-friendly; pluggable chain adapter later |
| **AI/Assessment** | Python (FastAPI/Flask) + scikit-learn + LLM summary layer | Tabular fraud/anomaly models (mileage curves, ownership churn, claims); structured prompts for plain-language briefs; provider-agnostic |
| **File/Document Storage** | S3-compatible / IPFS with SHA-256 content hashes | Inspection photos, invoices, certs off-db; file hash in event record → alteration detection |
| **Hosting/Deploy** | Vercel (React) + Railway/Render/Fly.io/VM (Node/Python services, bg jobs) | Serverless for stateless; persistent for pooling, bg tasks, ML execution |

---

## 7. Development Workflow

### 7.1 Git: Trunk-Based with Short-Lived Branches
- `main` = always healthy, tested, deployable
- Branches: `feat/...`, `fix/...`, `ai/...`, `ledger/...` (discrete pieces)
- Small commits + **explicit rollback tags** (`v0.1-ledger-mvp`)
- **PR/review checklist** even solo — catches secrets, unvalidated inputs, half-baked AI changes

### 7.2 CI/CD: Automated Guardrails + Safe Deploys
- **GitHub Actions**: lint, type/syntax, unit/integration tests on branches/PRs
- **Speed/hygiene**: concurrency groups (`cancel-in-progress`), dependency caching, directory-scoped jobs, explicit timeouts, minimal permissions, pinned action SHAs, scoped secrets
- **Preview deployments** on branches/PRs; `main` → production only after CI passes + health checks + rollback ready

### 7.3 Testing Strategy: Protect Trust & Critical Flows First
| Tier | Focus |
|------|-------|
| **Ledger & Integrity Unit Tests** | SHA-256 calc, chain linking, tamper detection, deterministic serialization |
| **Auth/RBAC/API Integration Tests** | Express routes vs test DB — role perms, payload validation, HTTP errors |
| **AI/Assessment Sanity/Regression** | Fixture set: clean VINs, rollbacks, conflicts, appraisals — check regressions, schema validity, sensible explanations |
| **Critical Journey Smoke Checks** | VIN search, history+appraisal view, record logging, post-deploy health — not brittle E2E suite |

---

## 8. Documentation & Artifact Organisation

### Repo Markdown (`docs/`)
| File | Purpose |
|------|---------|
| `README.md` (root) | Overview, setup, run locally, links into `docs/` |
| `docs/architecture.md` | System layers, data flow, RBAC boundaries, ledger hash-chain rules |
| `docs/ai-assessment-fraud.md` | Fraud/anomaly signals, appraisal drivers, model versions, confidence rules, cognitive-load principles |
| `docs/compliance-privacy.md` | Botswana DPA notes, SADC cross-border, redaction rules, audit logging |
| `docs/decisions/` (ADRs) | Numbered: `0001-hash-chain-over-live-chain.md`, `0002-postgres-plus-jsonb.md` |

### Diagrams & Specs
- **Mermaid/PlantUML source** alongside exported PNG/SVG — architecture, sequences, ERDs
- **DB migrations/SQL + API contracts** in version control — single source of truth for backend, frontend, AI
- **Checklists, roadmap, test fixtures** in lightweight Markdown or issues

### External Wiki — Only When
Non-code stakeholders (partners, regulators, co-founders) need high-level onboarding, pitch materials, compliance packets. **Repo Markdown remains technical source of truth.**

---

## 9. Timeline — First Public Release

| Phase | Period | Deliverable |
|-------|--------|-------------|
| **Core Ledger & Lookup MVP** | Dec 2026 – Feb 2027 | DB/ledger hash-chain, RBAC, VIN lookup, event logging |
| **AI Fraud & Appraisal v1** | Mar – Apr 2027 | Anomaly/fraud detection, valuation/condition summary, confidence indicators, human-readable explanations, edge-case testing |
| **Closed Pilot & Hardening** | May – Jun 2027 | Controlled Botswana pilot (Gaborone) with garages, buyers/sellers, peers; tighten privacy redactions, audit logs, fix stability |
| **Public Release v1.0** | Jul – Sep 2027 | Launch with risk/appraisal disclaimers, dispute/feedback paths, monitoring, rollback readiness |

---

## 10. Success Metrics

### 10.1 Cognitive-Load Reduction & UX Trust
- **Time-to-Decision**: VIN → clear verdict/action (proceed/negotiate/walk away)
- **Summary-to-Detail Ratio**: % users satisfied with top-level AI brief vs. digging into raw logs
- **Report Clarity & Trust Rating**: Post-check feedback ("Did this make your decision easier?" / "Did the explanation make sense?")
- **Dispute/Correction Rate**: Health check on fairness/accuracy

### 10.2 Fraud & Anomaly Detection Effectiveness
- **Recall / Fraud Catch Rate**: % verified suspicious cases flagged before bad deal closes
- **Precision & False Positive Rate**: Flags → real issues vs. crying wolf (trust erosion)
- **Explanation Completeness**: Every risk score/alert has traceable reasons + evidence

### 10.3 Appraisal & Assessment Quality
- **Value Range Accuracy/Calibration**: Estimated bands vs. real-world benchmarks (with confidence levels)
- **Uncertainty Honesty**: Low-data/cross-border vehicles surface lower confidence — no false certainty

### 10.4 Adoption, Ledger Integrity & Ecosystem Value
- **Repeat & Multi-Role Usage**: Return checks, active logging by partners, lookups/session
- **Ledger & Audit Reliability**: 100% hash-chain verification, low latency, complete audit trails
- **Real-World Impact Stories**: Concrete Botswana/SADC cases — buyer avoided tampered car, dealer moved trusted inventory, partner caught inconsistency

---

## 11. Founder Dynamics & Brand Guardrails

### Personal & Focus
- **Juggling**: Postgrad IT + full-stack/AI dev + launching AI agency in Botswana/SADC
- **Guardrail**: Keep AutoArchives **modular**; resist scope creep early → ship progress without burnout
- **Quality Bar**: Explicit guardrails on AI tone, explanations, edge cases → composed, human, trustworthy (not robotic/hype)

### Brand Positioning: *"Safe + Luxurious + Easy-Going"*
| Pillar | In Practice |
|--------|-------------|
| **Safe** | Quietly reassuring — clear verification states, honest confidence indicators, zero fear-mongering visuals |
| **Luxurious** | Refined typography, generous whitespace, deliberate motion, dark-navy/automotive polish — not stuffy/stiff/enterprise |
| **Easy-Going** | Conversational, uncluttered copy, low-friction flows — sharp calm friend who knows cars, not a compliance form |

### Market Realities
- **Botswana = imported used vehicles** → buyer hesitation + cross-border history blind spots = core friction
- **Value prop lands strongest** when everyday buyers feel confident AND reputable sellers/dealers stand out effortlessly
- **Partnership sequencing**: Early traction from trusted local touchpoints (garages, inspectors, dealers, pilot users) before big institutional integrations

### Technical & Product Implications
- **Design system + motion restraint**: Dark-navy premium aesthetic + smooth purposeful transitions + clean hierarchy → snappy/calm, not flashy/cluttered
- **AI tone & cognitive load**: Calm, clear, non-alarmist language — explain what noticed, confidence level, practical next step — no jargon overwhelm
- **Data reality & graceful degradation**: Gaps in cross-border/older imports are normal → UI/AI handle missing/partial records without harsh errors or fake certainty

---

## 12. Quick Reference Links (to create as project grows)

- `docs/architecture.md` — System architecture & data flow
- `docs/ai-assessment-fraud.md` — AI models, prompts, confidence rules
- `docs/compliance-privacy.md` — DPA, SADC, redaction, audit
- `docs/decisions/0001-hash-chain-over-live-chain.md` — Ledger choice rationale
- `docs/decisions/0002-postgres-plus-jsonb.md` — DB choice rationale
- `frontend/` — React + Vite app
- `backend/` — Node.js + Express API
- `ai-service/` — Python FastAPI/Flask assessment service
- `.github/workflows/` — CI/CD pipelines
- `tests/` — Unit, integration, AI regression fixtures

---

> **Last updated**: 2026-11-28  
> **Owner**: Founder / Lead Developer  
> **Review cadence**: Before each major phase gate (MVP, Pilot, Public Release)