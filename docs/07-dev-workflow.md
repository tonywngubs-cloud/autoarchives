# Development Workflow

> **Purpose**: Git, CI/CD, and testing standards — optimised for a solo founder moving fast without breaking trust-critical systems.

---

## 7.1 Git: Trunk-Based with Short-Lived Branches

### Branch Strategy
| Branch | Purpose | Lifetime |
|--------|---------|----------|
| `main` | Always healthy, tested, deployable | Permanent |
| `feat/*` | New feature (e.g., `feat/ledger-hash-chain`) | < 3 days |
| `fix/*` | Bug fix (e.g., `fix/rbac-middleware`) | < 2 days |
| `ai/*` | AI model/prompt changes (e.g., `ai/mileage-anomaly-score`) | < 3 days |
| `ledger/*` | Ledger/crypto changes (e.g., `ledger/batch-anchoring`) | < 3 days |
| `docs/*` | Documentation only | < 1 day |

### Commit Discipline
- **Small, logical commits** — each compiles, passes tests
- **Explicit rollback tags** at milestones:
  ```bash
  git tag v0.1-ledger-mvp
  git tag v0.2-ai-fraud-v1
  git tag v0.3-pilot-ready
  ```
- **Conventional commit messages**:
  ```
  feat(ledger): add SHA-256 hash chain verification
  fix(rbac): prevent mechanic role from accessing admin endpoints
  ai(fraud): improve mileage rollback detection confidence
  docs: update compliance checklist for pilot phase
  ```

### Merge Process (Even Solo)
1. Push branch → open PR against `main`
2. **Self-review checklist** (see below)
3. CI must pass (lint, type-check, unit tests)
4. Squash merge → delete branch
5. Tag if milestone

### PR Self-Review Checklist
- [ ] No secrets, API keys, or PII in diff
- [ ] All inputs validated (Zod/Joi schemas)
- [ ] RBAC checked on new endpoints
- [ ] Ledger hash chain logic tested
- [ ] AI output schema matches contract
- [ ] Migration script included (if schema change)
- [ ] README/docs updated if user-facing change

---

## 7.2 CI/CD: Automated Guardrails + Safe Deploys

### GitHub Actions Workflow Structure

```yaml
# .github/workflows/ci.yml
name: CI
on:
  push:
    branches: [main]
  pull_request:
    branches: [main]

concurrency:
  group: ${{ github.workflow }}-${{ github.ref }}
  cancel-in-progress: true

jobs:
  lint-and-typecheck:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with: { node-version: '20', cache: 'npm' }
      - run: npm ci
      - run: npm run lint
      - run: npm run typecheck

  backend-tests:
    runs-on: ubuntu-latest
    services:
      postgres:
        image: postgres:16
        env: { POSTGRES_PASSWORD: test }
        ports: [5432:5432]
        options: --health-cmd="pg_isready" --health-interval=10s --health-timeout=5s --health-retries=5
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with: { node-version: '20', cache: 'npm' }
      - run: npm ci
      - run: npm run test:backend
        env:
          DATABASE_URL: postgresql://postgres:test@localhost:5432/test
          JWT_SECRET: test-secret

  ai-tests:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-python@v5
        with: { python-version: '3.11', cache: 'pip' }
      - run: pip install -r ai-service/requirements.txt
      - run: pytest ai-service/tests/

  ledger-tests:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with: { node-version: '20', cache: 'npm' }
      - run: npm ci
      - run: npm run test:ledger

  # Only on main - deploy preview
  deploy-preview:
    needs: [lint-and-typecheck, backend-tests, ai-tests, ledger-tests]
    if: github.ref == 'refs/heads/main'
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - name: Deploy to Vercel Preview
        uses: amondnet/vercel-action@v25
        with:
          vercel-token: ${{ secrets.VERCEL_TOKEN }}
          vercel-org-id: ${{ secrets.VERCEL_ORG_ID }}
          vercel-project-id: ${{ secrets.VERCEL_PROJECT_ID }}
          vercel-args: '--prod=false'
```

### Speed & Hygiene Practices
| Practice | Implementation |
|----------|----------------|
| **Concurrency groups** | `cancel-in-progress: true` — rapid pushes don't queue stale runs |
| **Dependency caching** | `actions/setup-node` + `actions/setup-python` with cache keys |
| **Directory-scoped jobs** | `paths:` filter — frontend changes don't run backend tests |
| **Explicit timeouts** | `timeout-minutes: 10` per job |
| **Minimal permissions** | `permissions: { contents: read }` default; elevate only where needed |
| **Pinned action SHAs** | `uses: actions/checkout@11bd71901bbe5b1630ceea73d27597364c9af683` |
| **Scoped secrets** | Environment-specific secrets (preview/staging/prod) |

### Deployment Pipeline
| Trigger | Target | Checks Required |
|---------|--------|-----------------|
| Push to `feat/*`, `fix/*`, `ai/*` | Vercel Preview + Railway Preview | All CI jobs pass |
| Push to `main` | Staging (auto) | All CI + health checks pass |
| Git tag `v*` | Production (manual approval) | All CI + staging smoke tests + manual ✅ |

### Health Checks (Required for Deploy)
```bash
# Core API
GET /health → 200 { "status": "ok", "db": "connected", "ledger": "verified" }

# AI Service
GET /health → 200 { "status": "ok", "models_loaded": ["fraud", "appraisal", "ocr"] }

# Frontend
GET / → 200 (HTML loads, no console errors)
```

### Rollback Capability
- **Vercel**: Instant rollback to previous deployment (CLI or dashboard)
- **Railway/Render**: `railway rollback` / `render rollback` — previous container image
- **Database**: Migration down scripts for every up migration (tested in CI)

---

## 7.3 Testing Strategy: Protect Trust & Critical Flows First

### Testing Pyramid (Priority Order)

```
        ┌─────────────────────┐
        │  Critical Journey   │  ← 5-10 smoke tests (VIN search, report view, logging)
        │  Smoke Checks       │
        ├─────────────────────┤
        │  AI/Assessment      │  ← Fixture-based regression (clean, rollback, conflict)
        │  Sanity/Regression  │
        ├─────────────────────┤
        │  Auth/RBAC/API      │  ← Integration tests vs test DB (role perms, validation)
        │  Integration Tests  │
        ├─────────────────────┤
        │  Ledger & Integrity │  ← Unit tests (hash calc, chain link, tamper detect)
        │  Unit Tests         │
        └─────────────────────┘
```

### 1. Ledger & Integrity Unit Tests (Highest Priority)
```javascript
// tests/ledger/hash-chain.test.js
describe('SHA-256 Hash Chain', () => {
  test('genesis event hash is deterministic', () => {
    const event = createGenesisEvent();
    expect(computeHash(event)).toBe('expected_hash');
  });

  test('chain linking: prev_hash → current_hash', () => {
    const e1 = createEvent({ payload: { mileage: 10000 } });
    const e2 = createEvent({ prev_hash: e1.current_hash, payload: { mileage: 15000 } });
    expect(e2.prev_hash).toBe(e1.current_hash);
    expect(computeHash(e2)).toBe(e2.current_hash);
  });

  test('tamper detection: altering any prior event breaks chain', () => {
    const chain = createChain(5);
    chain[2].payload.mileage = 99999; // tamper
    expect(verifyChain(chain)).toBe(false);
    expect(findTamperPoint(chain)).toBe(2);
  });

  test('deterministic serialization (key order, whitespace)', () => {
    const payload = { b: 1, a: 2 };
    expect(canonicalJson(payload)).toBe('{"a":2,"b":1}');
  });
});
```

### 2. Auth, RBAC & API Integration Tests
```javascript
// tests/api/rbac.test.js
describe('RBAC Middleware', () => {
  const roles = ['BUYER', 'OWNER', 'INSURER', 'MECHANIC', 'ADMIN'];

  test.each(roles)('%s cannot access admin endpoints', async (role) => {
    const token = generateToken({ role });
    await request(app)
      .get('/api/admin/reports')
      .set('Authorization', `Bearer ${token}`)
      .expect(role === 'ADMIN' ? 200 : 403);
  });

  test('INSURER can POST /api/events/claim but not /api/events/service', async () => {
    const token = generateToken({ role: 'INSURER', partner_id: 'insurer-1' });
    await request(app)
      .post('/api/events/claim')
      .set('Authorization', `Bearer ${token}`)
      .send(validClaimPayload)
      .expect(201);

    await request(app)
      .post('/api/events/service')
      .set('Authorization', `Bearer ${token}`)
      .send(validServicePayload)
      .expect(403);
  });

  test('Payload validation rejects invalid VIN', async () => {
    await request(app)
      .post('/api/events/service')
      .set('Authorization', `Bearer ${mechanicToken}`)
      .send({ vin: 'INVALID', mileage: 10000 })
      .expect(400);
  });
});
```

### 3. AI & Assessment Sanity/Regression Tests
```python
# ai-service/tests/test_fraud_regression.py
import pytest
from fraud_model import FraudDetector

FIXTURES = {
    "clean_vehicle": load_fixture("clean_vehicle.json"),
    "odometer_rollback": load_fixture("odometer_rollback.json"),
    "ownership_churn": load_fixture("ownership_churn.json"),
    "claim_pattern": load_fixture("claim_pattern.json"),
    "import_mismatch": load_fixture("import_mismatch.json"),
    "conflicting_records": load_fixture("conflicting_records.json"),
}

class TestFraudRegression:
    @pytest.fixture
    def detector(self):
        return FraudDetector(model_path="models/fraud-v1.3.0.joblib")

    @pytest.mark.parametrize("name,expected_risk", [
        ("clean_vehicle", "LOW"),
        ("odometer_rollback", "HIGH"),
        ("ownership_churn", "MEDIUM"),
        ("claim_pattern", "HIGH"),
        ("import_mismatch", "MEDIUM"),
        ("conflicting_records", "HIGH"),
    ])
    def test_risk_levels(self, detector, name, expected_risk):
        result = detector.assess(FIXTURES[name])
        assert result.risk_level == expected_risk
        assert result.model_version == "fraud-v1.3.0"
        # Every flag must have evidence + explanation
        for flag in result.flags:
            assert flag.evidence, f"Flag {flag.type} missing evidence"
            assert flag.explanation, f"Flag {flag.type} missing explanation"

    def test_schema_validity(self, detector):
        result = detector.assess(FIXTURES["clean_vehicle"])
        FraudAssessmentSchema().validate(result.dict())
```

### 4. Critical Journey Smoke Checks (Run on Every Deploy)
```javascript
// tests/smoke/critical-journeys.test.js
describe('Critical Journeys (Smoke)', () => {
  test('Buyer: VIN search → pay → view report → download PDF', async () => {
    // 1. Search
    const search = await request(app).get('/api/vehicles/WBAXXXXXXXXXXXXXX').expect(200);
    expect(search.body.vin).toBe('WBAXXXXXXXXXXXXXX');

    // 2. Initiate payment (mock)
    const payment = await request(app)
      .post('/api/payments/initiate')
      .send({ vin: 'WBAXXXXXXXXXXXXXX', method: 'ORANGE_MONEY' })
      .expect(201);

    // 3. View report (after mock payment success)
    const report = await request(app)
      .get(`/api/reports/${payment.body.report_id}`)
      .expect(200);
    expect(report.body.verdict).toMatch(/VERIFIED|RED_FLAG/);

    // 4. PDF generation
    const pdf = await request(app)
      .get(`/api/reports/${payment.body.report_id}/pdf`)
      .expect(200);
    expect(pdf.headers['content-type']).toBe('application/pdf');
  });

  test('Owner: Claim car → add event → get verified link', async () => {
    // ... similar flow
  });

  test('Mechanic: Secret code form → log service → quick check mileage', async () => {
    // ... similar flow
  });

  test('Admin: View conflict → verify as GOLD → audit log created', async () => {
    // ... similar flow
  });
});
```

### Test Fixtures (Version Controlled)
```
tests/
├── fixtures/
│   ├── vehicles/
│   │   ├── clean_vehicle.json
│   │   ├── odometer_rollback.json
│   │   ├── ownership_churn.json
│   │   ├── claim_pattern.json
│   │   ├── import_mismatch.json
│   │   └── conflicting_records.json
│   ├── events/
│   │   ├── service_event.json
│   │   ├── accident_event.json
│   │   └── claim_event.json
│   └── documents/
│       ├── sample_invoice.pdf
│       ├── sample_inspection.jpg
│       └── sample_bluebook.pdf
├── ledger/
├── api/
├── ai/
└── smoke/
```

### Running Tests Locally
```bash
# All tests
npm run test              # frontend + backend
pytest ai-service/tests/  # AI service

# Specific suites
npm run test:ledger
npm run test:rbac
npm run test:smoke

# Watch mode
npm run test:watch
```

---

## 7.4 Local Development Setup

### Prerequisites
- Node.js 20+ (via `nvm` or `fnm`)
- Python 3.11+ (via `pyenv`)
- PostgreSQL 16 (local or Docker)
- pnpm (recommended) or npm

### Quick Start
```bash
# 1. Clone & install
git clone https://github.com/your-org/autoarchives.git
cd autoarchives
pnpm install
cd ai-service && pip install -r requirements.txt && cd ..

# 2. Environment
cp .env.example .env.local
# Edit .env.local with local DB, mock payment keys, etc.

# 3. Database
pnpm run db:migrate
pnpm run db:seed  # loads test fixtures

# 4. Run all services (concurrently)
pnpm run dev
# Starts: frontend (5173), backend (3000), AI service (8000)

# 5. Verify
open http://localhost:5173
curl http://localhost:3000/health
curl http://localhost:8000/health
```

### Useful Scripts (package.json)
```json
{
  "scripts": {
    "dev": "concurrently \"pnpm:dev:frontend\" \"pnpm:dev:backend\" \"pnpm:dev:ai\"",
    "dev:frontend": "vite",
    "dev:backend": "tsx watch src/index.ts",
    "dev:ai": "uvicorn ai_service.main:app --reload --port 8000",
    "db:migrate": "tsx scripts/migrate.ts",
    "db:seed": "tsx scripts/seed.ts",
    "db:reset": "pnpm run db:migrate:down && pnpm run db:migrate && pnpm run db:seed",
    "test": "pnpm run test:backend && pnpm run test:ledger",
    "test:backend": "vitest run --config vitest.backend.config.ts",
    "test:ledger": "vitest run --config vitest.ledger.config.ts",
    "test:smoke": "vitest run --config vitest.smoke.config.ts",
    "lint": "eslint . --ext .ts,.tsx",
    "typecheck": "tsc --noEmit",
    "build": "pnpm run build:frontend && pnpm run build:backend",
    "deploy:preview": "vercel --token=$VERCEL_TOKEN"
  }
}
```

---

## 7.5 Security & Quality Gates (Non-Negotiable)

| Gate | Tool | Enforced Where |
|------|------|----------------|
| **Secrets detection** | `truffleHog` / `git-secrets` | Pre-commit hook + CI |
| **Dependency audit** | `npm audit` / `pip-audit` | CI (fail on high/critical) |
| **SAST** | `CodeQL` / `Semgrep` | CI on PRs |
| **License check** | `license-checker` | CI (fail on non-permissive) |
| **Type safety** | `tsc --noEmit` | CI + pre-commit |
| **Lint** | `eslint` (strict) | CI + pre-commit |
| **Test coverage** | `vitest --coverage` | CI (threshold: 80% on critical paths) |

### Pre-commit Hook (`.husky/pre-commit`)
```bash
#!/bin/sh
. "$(dirname "$0")/_/husky.sh"

npx lint-staged
npx tsc --noEmit
npx trufflehog git file://. --since-commit HEAD~1 --fail
```

---

> **Remember**: This workflow serves the mission. If a process slows down shipping *trust-critical* features without adding safety, simplify it. But never skip ledger tests, RBAC tests, or AI regression fixtures.