# Success Metrics & KPIs

> **Purpose**: How we measure whether AutoArchives is delivering on its mission — cognitive-load reduction, fraud detection, appraisal quality, and ecosystem adoption.

---

## Measurement Philosophy

| Principle | Application |
|-----------|-------------|
| **Leading > Lagging** | Track behaviours that predict outcomes (time-to-decision) not just outcomes (revenue) |
| **Trust-Critical First** | Metrics that affect user safety/trust get highest measurement rigour |
| **Qualitative + Quantitative** | Numbers + user voices (feedback, testimonials, case studies) |
| **Segment by Role** | Buyer ≠ Owner ≠ Insurer ≠ Mechanic ≠ Admin — different success looks different |
| **Honest Uncertainty** | Surface confidence intervals, not false precision |

---

## 1. Cognitive-Load Reduction & UX Trust

*Core differentiator: AI lightens mental workload so users "get it" fast.*

| Metric | Definition | Target | Measurement |
|--------|------------|--------|-------------|
| **Time-to-Decision** | Median time from VIN search to user action (proceed/negotiate/walk-away) | < 2 min (buyer) | Frontend telemetry (anonymised) |
| **Summary-to-Detail Ratio** | % users who only view top-level verdict vs. expanding raw logs | > 70% stay at summary | Report view analytics |
| **Report Clarity Rating** | Post-check: "Did this report make your decision easier?" (1–5) | ≥ 4.2 avg | In-app feedback widget |
| **Explanation Trust Rating** | Post-check: "Did the explanation make sense?" (1–5) | ≥ 4.0 avg | In-app feedback widget |
| **Dispute/Correction Rate** | % of reports challenged by user (flag, appraisal, record) | < 5% | Admin dispute queue |
| **Return Check Rate** | % buyers who run another check within 90 days | > 40% | User analytics (pseudonymous) |

### Buyer-Specific
| Metric | Target |
|--------|--------|
| **Checkout Abandonment** | < 15% after payment initiation |
| **PDF Download Rate** | > 80% of paid reports |
| **WhatsApp Share Rate** | > 30% of paid reports |

### Owner-Specific
| Metric | Target |
|--------|--------|
| **Claim Completion Rate** | > 60% of started claims finish |
| **Event Addition Rate** | > 2 events per claimed vehicle |
| **Verified Link Share Rate** | > 50% of verified owners share link |

---

## 2. Fraud & Anomaly Detection Effectiveness

*Fraud detection: raw accuracy is misleading when anomalies are rare. Pair recall with false-alarm control.*

| Metric | Definition | Target | Measurement |
|--------|------------|--------|-------------|
| **Fraud Recall (Catch Rate)** | % of verified suspicious cases flagged before deal closes | ≥ 90% | Labelled test set + pilot confirmed cases |
| **Precision** | % of flags that correspond to real issues | ≥ 85% | Admin verification of flags |
| **False Positive Rate** | % of clean vehicles incorrectly flagged | < 10% | Admin review + user disputes |
| **Explanation Completeness** | % of flags with traceable reasons + evidence | 100% | Automated schema check |
| **Model Drift Detection** | Days until performance drop > 5% on holdout set | Alert < 7 days | Monthly evaluation on frozen test set |

### By Flag Type
| Flag Type | Recall Target | Precision Target |
|-----------|---------------|------------------|
| Odometer Rollback | ≥ 95% | ≥ 90% |
| Ownership Churn | ≥ 85% | ≥ 80% |
| Claim Pattern | ≥ 90% | ≥ 85% |
| Import Mismatch | ≥ 80% | ≥ 75% |
| Conflicting Records | ≥ 95% | ≥ 90% |

---

## 3. Appraisal & Assessment Quality

*Measure usefulness AND calibration — not just "are we close" but "do we admit uncertainty?"*

| Metric | Definition | Target | Measurement |
|--------|------------|--------|-------------|
| **Value Range Accuracy** | % of actual sale prices within predicted [min, max] band | ≥ 80% | Pilot sale data + partner feedback |
| **Calibration (Brier Score)** | Probabilistic calibration of confidence intervals | < 0.15 | Holdout evaluation |
| **Uncertainty Honesty** | Low-data vehicles correctly show wider bands + blind spots | 100% flagged | Automated check: confidence < 0.6 → blind_spots non-empty |
| **Driver Attribution Accuracy** | Human expert agreement on top-3 value drivers | ≥ 85% | Expert review sample (n=50/quarter) |
| **Narrative Quality** | "Clear & useful" rating from role-matched reviewers | ≥ 90% | Quarterly human eval (buyer, insurer, mechanic) |

### Confidence Band Targets
| Data Completeness | Target Band Width | Min Confidence |
|-------------------|-------------------|----------------|
| Full history (local) | ±10% | ≥ 0.85 |
| Partial history (1–2 gaps) | ±15% | ≥ 0.70 |
| Cross-border / imported | ±25% | ≥ 0.55 |
| Minimal data (VIN only) | ±40% | ≥ 0.40 |

---

## 4. Adoption, Ledger Integrity & Ecosystem Value

### Adoption Metrics
| Metric | Definition | Target (v1.0) | Target (Y1) |
|--------|------------|---------------|-------------|
| **Monthly Active Buyers** | Unique buyers running ≥ 1 check | 500 | 5,000 |
| **Monthly Active Partners** | Insurers/garages/dealers logging ≥ 1 event | 10 | 50 |
| **Events Logged/Month** | Total service/accident/claim/transfer events | 1,000 | 20,000 |
| **Vehicles in Ledger** | Unique VINs with ≥ 1 event | 2,000 | 50,000 |
| **Partner Retention** | % partners active 3 months after onboarding | > 70% | > 80% |

### Ledger & Audit Reliability
| Metric | Target | Measurement |
|--------|--------|-------------|
| **Hash-Chain Verification** | 100% pass on daily full-chain audit | Automated daily job |
| **API p95 Latency** | < 500ms (lookup), < 1s (write) | Monitoring dashboard |
| **AI Service p95 Latency** | < 2s (fraud + appraisal) | Monitoring dashboard |
| **PDF Generation p95** | < 3s | Monitoring dashboard |
| **Uptime** | 99.9% (excluding planned maintenance) | Uptime monitor |
| **Audit Log Completeness** | 100% sensitive actions logged | Automated check |

### Real-World Impact (Qualitative + Quantitative)
| Metric | Measurement |
|--------|-------------|
| **Fraud Prevented** | Confirmed cases where buyer walked away / negotiated due to RED FLAG |
| **Trusted Sales** | Verified vehicles selling at premium (partner-reported) |
| **Partner Testimonials** | Documented cases: "AutoArchives caught X that we missed" |
| **Regulatory Recognition** | IDC compliance certificate, DRTS/BPS acknowledgment |

---

## 5. Measurement Infrastructure

### Event Tracking (Anonymous, Privacy-First)
```javascript
// Frontend telemetry (no PII)
track('vin_searched', { vin_prefix: 'WBA', country: 'BW' });
track('report_viewed', { verdict: 'VERIFIED', detail_expanded: false });
track('pdf_downloaded', { });
track('feedback_submitted', { clarity: 5, explanation: 4 });
track('dispute_filed', { type: 'FLAG', reason: 'odometer' });
```

### Admin Analytics Dashboard
| View | Metrics |
|------|---------|
| **Overview** | Daily checks, events logged, flags raised, disputes open |
| **Fraud Detection** | Recall/precision by flag type, model version, drift alerts |
| **Appraisal** | Band accuracy, calibration, uncertainty distribution |
| **User Experience** | Time-to-decision, summary ratio, clarity ratings |
| **System Health** | Latency, error rates, ledger verification, uptime |

### Reporting Cadence
| Report | Frequency | Audience |
|--------|-----------|----------|
| **Daily Health** | Automated (Slack/email) | Founder, on-call |
| **Weekly Product** | Manual (Friday) | Founder |
| **Monthly Business** | Manual (1st of month) | Founder, advisors |
| **Quarterly Impact** | Manual + case studies | Founder, partners, regulators |

---

## 6. Success Criteria by Phase

| Phase | Must-Hit Metrics |
|-------|------------------|
| **Phase 1 (MVP)** | Ledger 100% verified; buyer flow <30s; partner form <10s; CI green 5× |
| **Phase 2 (AI v1)** | Fraud recall ≥90%, precision ≥85%; appraisal 80% in band; narrative 90% clear |
| **Phase 3 (Pilot)** | 80%+ recommend; 0 critical issues; 0 privacy violations; disputes 100% resolved |
| **Phase 4 (Public)** | Legal sign-off; rollback <10min; load test 2x peak; on-call ready |

---

## 7. Anti-Gaming & Integrity Checks

| Risk | Guard |
|------|-------|
| **Partners inflate event counts** | Random audits: request physical proof for 5% of events |
| **Buyers game feedback** | One feedback per paid report; pseudonymous ID prevents spam |
| **Model overfits test set** | Holdout set refreshed quarterly; production monitoring on drift |
| **Metrics optimised at expense of trust** | "Trust metrics" (dispute rate, false positive) are guardrails — cannot be sacrificed for adoption |

---

> **North Star**: *A buyer in Gaborone checks a VIN, gets a clear verdict in under 2 minutes, trusts the explanation, and makes a confident decision — without needing a mechanic, a lawyer, or luck.*