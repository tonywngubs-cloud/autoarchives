# Timeline & Phase Gates

> **Purpose**: Target dates, deliverables, and exit criteria for each phase — used to track progress and gate releases.

---

## Overview

| Phase | Period | Focus | Gate |
|-------|--------|-------|------|
| **Phase 1: Core Ledger & Lookup MVP** | Dec 2026 – Feb 2027 | DB, ledger, RBAC, VIN lookup, event logging | ✅ Ledger verified, buyer/owner/partner flows work |
| **Phase 2: AI Fraud & Appraisal v1** | Mar – Apr 2027 | Anomaly detection, valuation, explanations, edge cases | ✅ Regression fixtures pass, explanations clear |
| **Phase 3: Closed Pilot & Hardening** | May – Jun 2027 | Botswana pilot (Gaborone), privacy, stability | ✅ Pilot feedback incorporated, compliance audit |
| **Phase 4: Public Release v1.0** | Jul – Sep 2027 | Public launch, monitoring, dispute paths, rollback | ✅ Public launch, real-world impact tracked |

---

## Phase 1: Core Ledger & Lookup MVP (Dec 2026 – Feb 2027)

### Target: **Feb 28, 2027**

### Deliverables

| Area | Deliverable | Done? |
|------|-------------|-------|
| **Database** | PostgreSQL schema: vehicles, vehicle_events, users, partners, audit_logs | ☐ |
| **Ledger** | SHA-256 hash chain: genesis, linking, verification, tamper detection | ☐ |
| **Ledger** | Batch anchoring (Merkle root → periodic timestamp) | ☐ |
| **Privacy** | PII encryption at rest; off-ledger references only | ☐ |
| **RBAC** | JWT auth: BUYER, OWNER, INSURER, MECHANIC, ADMIN | ☐ |
| **Partner Auth** | Secret-code auth for insurers/garages (no dashboard) | ☐ |
| **Core API** | GET /api/vehicles/:vin (public lookup) | ☐ |
| **Core API** | POST /api/vehicles/:vin/claim (owner + Omang/Blue Book) | ☐ |
| **Core API** | POST /api/events/service (mechanic + payload) | ☐ |
| **Core API** | POST /api/events/claim (insurer + payload) | ☐ |
| **Core API** | POST /api/events/accident (owner + photo) | ☐ |
| **Core API** | GET /api/admin/reports (all events + conflict flags) | ☐ |
| **Core API** | POST /api/admin/verify (GOLD VERIFIED / FAKE) | ☐ |
| **Frontend** | Buyer portal: search, pay P49, view report, PDF, WhatsApp share | ☐ |
| **Frontend** | Owner portal: claim, add event, verified link | ☐ |
| **Frontend** | Partner forms: mobile-friendly, secret code, photo upload | ☐ |
| **Frontend** | Admin dashboard: conflict list, verify/reject, partner mgmt | ☐ |
| **Payments** | Orange Money integration (sandbox → prod) | ☐ |
| **Payments** | MyZaka integration | ☐ |
| **Payments** | Card (Stripe/PayFast) | ☐ |
| **Payments** | Payment webhook → report unlock | ☐ |
| **Compliance** | Privacy notices at every collection point | ☐ |
| **Compliance** | 72-hr breach response plan documented | ☐ |
| **Compliance** | DPIA for ledger completed | ☐ |
| **Compliance** | Data retention schedule implemented | ☐ |
| **Testing** | Ledger unit tests: 100% hash chain coverage | ☐ |
| **Testing** | RBAC integration tests: all role × endpoint combos | ☐ |
| **Testing** | Critical journey smoke tests: buyer, owner, mechanic, admin | ☐ |
| **CI/CD** | Pipeline: lint, typecheck, test, preview deploy | ☐ |

### Exit Criteria (Must Pass to Enter Phase 2)
- [ ] All Phase 1 deliverables ✅
- [ ] Ledger verification: 10,000 events, 0 tamper false negatives
- [ ] Buyer flow: VIN → pay → report → PDF < 30 seconds end-to-end
- [ ] Partner form: secret code → log event < 10 seconds on mobile
- [ ] Admin: conflict detection surfaces known test conflicts
- [ ] CI green on `main` for 5 consecutive deploys

---

## Phase 2: AI Fraud & Appraisal v1 (Mar – Apr 2027)

### Target: **Apr 30, 2027**

### Deliverables

| Area | Deliverable | Done? |
|------|-------------|-------|
| **Fraud Model** | Mileage curve analysis (rollback, impossible jumps, flatlines) | ☐ |
| **Fraud Model** | Ownership velocity clustering (flipping/cloning detection) | ☐ |
| **Fraud Model** | Claim pattern matching (same VIN, multi-insurer) | ☐ |
| **Fraud Model** | Cross-border consistency (import date vs. first service) | ☐ |
| **Appraisal** | Base value by make/model/year/trim/region (Botswana market) | ☐ |
| **Appraisal** | Adjustment drivers: service (+), accidents (−), mileage, owners, import | ☐ |
| **Appraisal** | Confidence intervals (wider for low-data vehicles) | ☐ |
| **Narrative** | LLM prompt → plain-language "TL;DR + Why" for each role | ☐ |
| **Narrative** | Role-tailored views: buyer, owner, insurer, mechanic, admin | ☐ |
| **OCR** | Invoice extraction: VIN, date, mileage, parts, garage stamp | ☐ |
| **OCR** | Dashboard photo OCR: odometer, VIN plate, chassis | ☐ |
| **API** | POST /assess/fraud → risk_level, flags, evidence, explanation | ☐ |
| **API** | POST /assess/appraisal → value_range, drivers, blind_spots, narrative | ☐ |
| **API** | POST /extract/ocr → extracted fields, confidence | ☐ |
| **Integration** | Core API calls AI service on report generation | ☐ |
| **Integration** | AI results embedded in buyer/owner/admin reports | ☐ |
| **Testing** | Fraud regression fixtures: clean, rollback, churn, claim, import, conflict | ☐ |
| **Testing** | Appraisal calibration vs. known market benchmarks | ☐ |
| **Testing** | Narrative quality: human review of 50 sample outputs | ☐ |
| **Compliance** | DPIA for AI scoring completed | ☐ |
| **Compliance** | Explainability docs: every flag has reasons, model version, confidence | ☐ |
| **Compliance** | Bias audit: diverse training data (BW + SADC) | ☐ |
| **Guardrails** | Tone check: calm, clear, non-alarmist, practical next steps | ☐ |

### Exit Criteria (Must Pass to Enter Phase 3)
- [ ] All Phase 2 deliverables ✅
- [ ] Fraud recall ≥ 90% on test fixtures; precision ≥ 85%
- [ ] Appraisal: 80% of estimates within ±15% of actual sale price (pilot data)
- [ ] Narrative: 90%+ rated "clear & useful" in human review
- [ ] OCR: ≥ 90% field extraction accuracy on test documents
- [ ] AI service latency: p95 < 2s for fraud + appraisal combined

---

## Phase 3: Closed Pilot & Hardening (May – Jun 2027)

### Target: **Jun 30, 2027**

### Pilot Scope
- **Location**: Gaborone, Botswana
- **Participants**: 5 garages, 3 insurers, 2 dealerships, 20 buyers, 10 sellers
- **Duration**: 6 weeks
- **Vehicles**: ~200 VINs logged, ~50 buyer checks

### Deliverables

| Area | Deliverable | Done? |
|------|-------------|-------|
| **Pilot Ops** | Partner onboarding: secret codes issued, forms tested | ☐ |
| **Pilot Ops** | Weekly check-ins + feedback collection (structured) | ☐ |
| **Privacy** | Redaction verified: buyer reports show zero PII | ☐ |
| **Privacy** | Rectification workflow tested: owner updates → new hash | ☐ |
| **Privacy** | Erasure workflow tested: crypto-shredding verified | ☐ |
| **Audit** | Complete audit trail for every sensitive action | ☐ |
| **Stability** | Error rate < 0.1% on critical endpoints | ☐ |
| **Stability** | p95 latency: API < 500ms, AI < 2s, PDF < 3s | ☐ |
| **Monitoring** | Dashboards: error rates, latency, ledger verification, AI confidence | ☐ |
| **Monitoring** | Alerts: ledger break, AI model drift, payment failure | ☐ |
| **Dispute** | Owner/partner challenge flow: submit → admin review → resolve | ☐ |
| **Feedback** | Structured feedback from all pilot participants | ☐ |
| **Hardening** | Top 10 pilot bugs fixed | ☐ |
| **Hardening** | Performance optimisations from real usage patterns | ☐ |
| **Compliance** | Full compliance audit (internal) | ☐ |
| **Compliance** | IDC registration initiated | ☐ |

### Exit Criteria (Must Pass to Enter Phase 4)
- [ ] All Phase 3 deliverables ✅
- [ ] Pilot participants: ≥ 80% would recommend to peers
- [ ] Zero critical data integrity issues
- [ ] Zero privacy violations
- [ ] Dispute resolution: 100% of challenges resolved within SLA
- [ ] Monitoring covers 100% of critical paths with alerts

---

## Phase 4: Public Release v1.0 (Jul – Sep 2027)

### Target: **Sep 30, 2027**

### Deliverables

| Area | Deliverable | Done? |
|------|-------------|-------|
| **Launch Prep** | Public marketing site (autoarchives.co.bw) | ☐ |
| **Launch Prep** | Terms of Service, Privacy Policy, Disclaimers (legal reviewed) | ☐ |
| **Launch Prep** | Risk/appraisal disclaimers on every report | ☐ |
| **Launch Prep** | Dispute/feedback paths: in-app + email + WhatsApp | ☐ |
| **Launch Prep** | Support documentation: FAQ, how-to guides, video demos | ☐ |
| **Monitoring** | Production dashboards + on-call rotation | ☐ |
| **Monitoring** | Rollback runbook tested (DB, API, frontend, AI) | ☐ |
| **Scale** | Load test: 100 concurrent buyers, 50 partner logs/min | ☐ |
| **Scale** | Auto-scaling configured for API + AI services | ☐ |
| **Compliance** | IDC registration complete | ☐ |
| **Compliance** | Ongoing monitoring: quarterly DPIA review, annual bias audit | ☐ |
| **Partnerships** | MOUs with 2+ insurers, 3+ garages, 1 dealership group | ☐ |
| **Impact** | Impact tracking: vehicles checked, fraud flags, user testimonials | ☐ |

### Exit Criteria (Public Launch)
- [ ] All Phase 4 deliverables ✅
- [ ] Legal sign-off on ToS, Privacy, Disclaimers
- [ ] Rollback tested end-to-end < 10 minutes
- [ ] Load test passes: 99th percentile < 2s under 2x expected peak
- [ ] On-call runbook documented + team trained
- [ ] First public buyer check completes successfully

---

## Post-Launch (Oct 2027+)

| Initiative | Target |
|------------|--------|
| SADC expansion (SA, Namibia, Zambia, Zimbabwe) | Q4 2027 – Q1 2028 |
| Bank/financing integration (collateral verification) | Q1 2028 |
| DRTS/BNTRIS read-only integration | Q1 2028 |
| Mobile app (React Native) | Q2 2028 |
| Advanced AI: predictive maintenance, residual value forecasting | Q2 2028 |
| Blockchain anchoring option (partner requirement) | Q3 2028 |

---

## Milestone Tags (Git)
```bash
# Phase gates
git tag v0.1-ledger-mvp        # End of Phase 1
git tag v0.2-ai-fraud-v1       # End of Phase 2
git tag v0.3-pilot-ready       # End of Phase 3
git tag v1.0.0                 # Public release

# Rollback points (auto-tagged in CI)
git tag deploy-staging-<timestamp>
git tag deploy-prod-<timestamp>
```

---

> **Review Cadence**: Weekly sync on phase progress. Gate reviews at phase transitions with documented go/no-go decision.