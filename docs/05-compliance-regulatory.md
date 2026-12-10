# Compliance & Regulatory Framework

> **Purpose**: Capture all legal, privacy, and regulatory requirements for AutoArchives — Botswana-first, SADC-ready, globally aware.

---

## 5.1 Botswana Data Protection Act (Act No. 18 of 2024)

| Requirement | Implementation |
|-------------|----------------|
| **Lawful basis** | Consent for buyer checks; legitimate interest for fraud prevention; contractual for partner logging |
| **Data minimisation** | Collect only what's needed for vehicle history + fraud prevention |
| **Purpose limitation** | Vehicle history verification only — no profiling for marketing |
| **Privacy notices** | Clear, accessible at every data collection point (buyer check, owner claim, partner logging) |
| **Retention rules** | Vehicle events: indefinite (ledger integrity); Personal data: purge on request where legally permitted |
| **72-hr breach notification** | Incident response plan with IDC (Information and Data Protection Commission) contacts |

**Personal Data Scope**: Owner names, contacts, Omang/ID, financial/loan details, behavioural/tracking data — even when tied to VIN.

---

## 5.2 High-Risk & Automated Processing Safeguards

| Safeguard | Implementation |
|-----------|----------------|
| **DPIAs** | Mandatory for AI scoring/profiling; documented, reviewed quarterly |
| **RBAC** | Role-based access: buyer (report only), owner (own car), insurer (claims), mechanic (services), admin (all) |
| **Human review** | No automated score alone penalises/blocks a user — admin verifies conflicts, disputes |
| **Explainability** | Every AI assessment includes reasons, model version, timestamp, confidence level |

---

## 5.3 Immutability vs. Privacy ("Right to Erasure/Rectification")

**Core Conflict**: Pure immutable ledgers clash with privacy laws if personal data is written directly.

| Strategy | Detail |
|----------|--------|
| **Keep PII off ledger** | Store hashes/references or pseudonymous keys on-chain |
| **Off-chain personal records** | Encrypted, access-controlled storage for PII; ledger stores only `hash(PII_record)` |
| **Rectification path** | Update off-chain record → new hash appended to ledger (audit trail preserved) |
| **Erasure path** | Crypto-shredding: destroy encryption key → PII unreadable; ledger hash remains but points to void |

---

## 5.4 Road Transport, Police & Anti-Fraud Alignment

| Principle | Implementation |
|-----------|----------------|
| **Respect official authority** | Never present platform flags as legal seizures, police clearances, or state determinations |
| **DRTS/BNTRIS integration** | Read-only verification where permitted; never write to official registry |
| **BPS cooperation** | Stolen vehicle flags → reference to police report number; platform doesn't "clear" vehicles |
| **Insurer/Dealer partnerships** | Contractual data sharing agreements; clear data controller/processor roles |

---

## 5.5 Cross-Border & SADC Considerations

| Requirement | Implementation |
|-------------|----------------|
| **Jurisdiction as first-class attribute** | Every event tagged with country/jurisdiction |
| **Customs/import events** | First-class data model: import date, port, clearance cert, SARPCCO reference |
| **Border verification** | Integration readiness for SARPCCO vehicle clearance, regional anti-theft systems |
| **Tenant/country isolation** | Data residency controls from day one (SA, Namibia, Zambia, Zimbabwe, etc.) |
| **Patchwork privacy laws** | Per-country compliance modules; local representation where required |

---

## 5.6 Anti-Fraud, Consumer Protection & Accuracy Risks

| Risk | Mitigation |
|------|------------|
| **False fraud flags hurt sellers** | AI outputs = risk indicators/probability signals with evidence — not verdicts |
| **Dispute/correction workflows** | Built-in: owner/partner can challenge flag → admin reviews with evidence |
| **Verified sources for high-impact claims** | Police report, insurance claim, dealer invoice required for accident/theft flags |
| **Defamation/accuracy** | Clear disclaimers: "Platform assessment, not legal determination" |

---

## 5.7 GDPR & International Privacy Principles

| Principle | Application |
|-----------|-------------|
| **Lawfulness, fairness, transparency** | Clear purpose, consent where needed, accessible privacy policy |
| **Purpose limitation** | Vehicle history only — no secondary use without consent |
| **Data minimisation** | No unnecessary fields; pseudonymise where possible |
| **Storage limitation** | PII retention schedule; ledger hashes remain (non-personal) |
| **Cross-border transfers** | Adequacy decisions / SCCs / binding corporate rules for SADC→EU flows |
| **Anonymise in public reports** | Buyer reports show vehicle history only — no prior owner PII |

---

## 5.8 AI Governance, Explainability & Liability

| Framework | Alignment |
|-----------|-----------|
| **EU AI Act** | High-risk AI system (credit scoring/insurance fraud) → conformity assessment, human oversight, documentation |
| **ISO/NIST AI RMF** | Map, measure, manage, govern — risk assessments per model version |
| **Explainability** | Every assessment: reasons, features, confidence, model version, timestamp |
| **Bias/error mitigation** | Diverse training data (Botswana + SADC); regular audits; human-in-the-loop for high-stakes decisions |
| **Liability** | Clear ToS: AI = decision support, not determination; platform not liable for user actions based on reports |

---

## 5.9 Financial / Insurance & AML Boundaries

| Boundary | Implementation |
|----------|----------------|
| **Payment flows** | Licensed partners only (Orange Money, MyZaka, bank gateways) — AutoArchives never holds funds |
| **Escrow/financing** | Future: integrate with licensed financial partners via API; clean audit trails |
| **AML compliance** | Transaction logging, suspicious activity reporting hooks, partner KYC verification |
| **Audit trails** | Immutable logs for all financial-adjacent actions (payments, claims, valuations) |

---

## Compliance Checklist by Phase

| Phase | Key Deliverables |
|-------|------------------|
| **MVP (Dec 2026–Feb 2027)** | DPA-compliant data model, RBAC, privacy notices, breach response plan, DPIA for ledger |
| **AI v1 (Mar–Apr 2027)** | DPIA for AI scoring, explainability docs, human review workflows, bias audit |
| **Pilot (May–Jun 2027)** | Partner data sharing agreements, cross-border test cases, dispute workflow validation |
| **Public v1.0 (Jul–Sep 2027)** | Full compliance audit, IDC registration, ongoing monitoring, incident response tested |