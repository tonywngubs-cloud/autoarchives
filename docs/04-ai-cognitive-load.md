# AI as Cognitive-Load Reducer

> **Purpose**: Define how AI reduces mental workload for every user role — not just fraud detection, but interpretation, appraisal, and guided action.

---

## Core Design Principles

| Principle | What It Means |
|-----------|---------------|
| **TL;DR + Why** | Replace 40 raw log entries with a short, readable narrative — highlight what matters for safety, legality, resale |
| **Progressive Disclosure** | Top-level verdict first (Clean / Review / High Risk) → expand for receipts only if needed |
| **Cross-Referencing** | Auto-detect hidden mismatches: import date vs. service stamp, trim specs vs. factory data |
| **Silent Anomaly Triage** | Background checks on mileage curves, ownership velocity, claim patterns — interrupt only on deviation with one-sentence explanation |
| **Evidence-Backed Appraisal** | Fair-value range with explicit drivers: `-P12k for structural rear repair 2024; +P6k for verified dealer service` |
| **Confidence & Blind-Spot Indicators** | Flag complete vs. incomplete data (cross-border/offline gaps) — tell user what to inspect physically |
| **Role-Tailored Views** | Buyer ≠ Bank officer ≠ Insurer ≠ Police — each sees prioritized risks/actions for their decision |
| **Frictionless Data Entry** | AI extracts VIN, odometer, dates, parts from uploaded invoices/photos — cuts typing, prevents entry errors |

---

## AI Capabilities by User Role

### Buyer
- **Top-level verdict**: VERIFIED / REVIEW RECOMMENDED / HIGH RISK
- **Plain-language story**: "This car has 3 owners, consistent mileage, one minor fender-bender in 2023 repaired at dealer. Clean history overall."
- **Value range**: P85k–P95k with drivers explained
- **Blind spots**: "No record of 2019–2021 (likely imported) — inspect chassis & ask for import papers"

### Owner/Seller
- **Verification checklist**: What's missing to get GOLD VERIFIED
- **Value boost estimator**: "Adding dealer service record could increase asking price by ~P5k"
- **Shareable report**: One link buyers trust

### Insurer
- **Fraud flag**: "This VIN claimed 3× in 18 months across 2 insurers — review required"
- **Claim validation**: Cross-check assessment photos, damage amounts, timestamps
- **Risk score**: Probability of fraudulent claim with evidence

### Mechanic
- **Mileage sanity check**: "Current reading 87k, last service at 82k 3 months ago — plausible"
- **Service gap alert**: "No record for 2020–2022 — ask owner"
- **Parts ordering aid**: Correct specs from VIN decode

### Admin
- **Conflict dashboard**: Auto-surfaced discrepancies with evidence
- **Bulk verification**: Approve/reject with audit trail
- **Partner monitoring**: Flag inactive or suspicious partners

---

## Technical Approach

### Fraud/Anomaly Models (Python + scikit-learn)
- **Mileage curve analysis**: Detect rollbacks, impossible jumps, flatlines
- **Ownership velocity**: Unusually fast turnover = potential flipping/cloning
- **Claim pattern clustering**: Same VIN, similar damage, different insurers
- **Cross-border consistency**: Import date vs. first local service vs. manufacture date

### Appraisal/Valuation (Structured + LLM)
- **Base value**: Market data by make/model/year/trim/region
- **Adjustment drivers**: Verified service (+), accidents (−), mileage vs. age, ownership count, import status
- **Confidence intervals**: Wider for low-data vehicles; explicit about gaps
- **Output**: Structured JSON → LLM prompt → plain-language narrative

### Data Entry Extraction (Vision + OCR)
- **Invoice parsing**: VIN, date, mileage, parts, labour, garage stamp
- **Photo OCR**: Dashboard odometer, VIN plate, chassis number
- **Smart defaults**: Pre-fill forms, human confirms → reduces errors

---

## Tone & Communication Guardrails

| Do | Don't |
|----|-------|
| Calm, clear, non-alarmist language | Fear-mongering ("DANGER", "SCAM ALERT") |
| "We noticed X, here's why it matters" | "This car is bad" |
| Explicit confidence: "High confidence / Low confidence (data gap: 2019–2021)" | Bare scores without context |
| Practical next step: "Ask seller for import papers" | "Consult a professional" |
| Evidence-linked: "Based on service record #4521" | "AI analysis suggests" |

> **In short**: AI acts like an experienced mechanic + fraud investigator + appraiser sitting beside the user — cross-checks in seconds, hands over clear recommendation with receipts.