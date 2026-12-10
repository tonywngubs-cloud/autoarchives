# AutoArchives Documentation Index

> **Single entry point** — all project context organised by domain.

---

## Quick Navigation

| # | Document | Purpose | Start Here If... |
|---|----------|---------|------------------|
| 01 | [Founder Profile](01-founder-profile.md) | Values, motivation, decision filter | You want to understand *why* this exists |
| 02 | [Business Context](02-business-context.md) | Mission, users, pain points, market | You're new to the product/business |
| 03 | [Product Vision](03-product-vision.md) | 5 MVP interfaces + design principles | You're building UI or user flows |
| 04 | [AI Cognitive Load](04-ai-cognitive-load.md) | AI principles, role views, tone guardrails | You're working on AI/ML features |
| 05 | [Compliance & Regulatory](05-compliance-regulatory.md) | DPA, SADC, AI governance, AML | You're handling data, privacy, legal |
| 06 | [Tech Stack & Architecture](06-tech-stack.md) | Stack, DB schema, APIs, ledger design | You're writing code or designing systems |
| 07 | [Development Workflow](07-dev-workflow.md) | Git, CI/CD, testing strategy | You're setting up or improving dev process |
| 08 | [Documentation Org](08-documentation-org.md) | How we organise docs, diagrams, specs | You're adding/updating documentation |
| 09 | [Timeline & Phase Gates](09-timeline.md) | Phases, deliverables, exit criteria | You're planning or tracking progress |
| 10 | [Success Metrics](10-success-metrics.md) | KPIs, measurement, reporting | You're defining or reviewing success |
| 11 | [Brand Guardrails](11-brand-guardrails.md) | Visual, tone, copy, accessibility | You're designing or writing user-facing content |

---

## Cross-Cutting References

| Topic | Primary Doc | Also See |
|-------|-------------|----------|
| **Ledger/Hash Chain** | 06-tech-stack.md | 05-compliance-regulatory.md (privacy), 07-dev-workflow.md (tests) |
| **RBAC/Permissions** | 06-tech-stack.md | 03-product-vision.md (interfaces), 07-dev-workflow.md (tests) |
| **AI Models** | 04-ai-cognitive-load.md | 06-tech-stack.md (API contracts), 05-compliance-regulatory.md (DPIA) |
| **Partner Onboarding** | 03-product-vision.md | 06-tech-stack.md (secret-code auth), 09-timeline.md (pilot) |
| **Payments** | 03-product-vision.md | 06-tech-stack.md (integration), 09-timeline.md (Phase 1) |
| **Testing Strategy** | 07-dev-workflow.md | 06-tech-stack.md (fixtures), 10-success-metrics.md (regression) |

---

## ADR Index (Architecture Decision Records)

| ADR | Title | Status | Link |
|-----|-------|--------|------|
| 0001 | Hash Chain over Live Blockchain | Accepted | `docs/decisions/0001-hash-chain-over-live-chain.md` |
| 0002 | PostgreSQL + JSONB for SADC Metadata | Accepted | `docs/decisions/0002-postgres-plus-jsonb.md` |
| 0003 | Secret-Code Auth for Partners | Accepted | `docs/decisions/0003-secret-code-auth-partners.md` |
| 0004 | Python AI Service Separate from Core API | Accepted | `docs/decisions/0004-python-ai-service-separate.md` |
| 0005 | PII Off-Ledger with Hash References | Accepted | `docs/decisions/0005-pii-off-ledger.md` |
| 0006 | Vercel + Railway/Render Split Deploy | Accepted | `docs/decisions/0006-vercel-railway-split-deploy.md` |

---

## Directory Structure

```
docs/
├── INDEX.md                      # This file
├── 01-founder-profile.md
├── 02-business-context.md
├── 03-product-vision.md
├── 04-ai-cognitive-load.md
├── 05-compliance-regulatory.md
├── 06-tech-stack.md
├── 07-dev-workflow.md
├── 08-documentation-org.md
├── 09-timeline.md
├── 10-success-metrics.md
├── 11-brand-guardrails.md
├── architecture.md               # System diagram + data flow (Mermaid)
├── ai-assessment-fraud.md        # Model details, prompts, confidence rules
├── compliance-privacy.md         # DPA deep-dive, redaction, audit logging
├── decisions/                    # ADRs (numbered)
│   ├── 0001-hash-chain-over-live-chain.md
│   ├── 0002-postgres-plus-jsonb.md
│   ├── 0003-secret-code-auth-partners.md
│   ├── 0004-python-ai-service-separate.md
│   ├── 0005-pii-off-ledger.md
│   └── 0006-vercel-railway-split-deploy.md
└── reference/                    # Quick-reference cards
    ├── api-contracts.md
    ├── event-types.md
    ├── rbac-matrix.md
    └── environment-variables.md
```

---

## Maintenance

| When | Action |
|------|--------|
| New ADR | Add to `docs/decisions/`, update this INDEX |
| Phase gate passed | Archive old checklist, link new phase in 09-timeline.md |
| Model version bump | Update 04-ai-cognitive-load.md + 06-tech-stack.md (API contracts) |
| New partner type | Update 03-product-vision.md + 06-tech-stack.md (RBAC) + 05-compliance-regulatory.md |
| Compliance change | Update 05-compliance-regulatory.md + 08-documentation-org.md (checklists) |

---

> **Rule**: If it's not in `docs/`, it's not decided. If it's decided but not in `docs/`, it will be forgotten.