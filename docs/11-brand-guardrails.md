# Brand Guardrails

> **Purpose**: Define the AutoArchives brand personality, tone, visual language, and communication principles — so every touchpoint feels coherent and trustworthy.

---

## Brand Positioning: "Safe + Luxurious + Easy-Going"

| Pillar | What It Means | What It's NOT |
|--------|---------------|---------------|
| **Safe** | Quietly reassuring — clear verification states, honest confidence indicators, zero fear-mongering | Alarmist, red-warning-heavy, "SCAM ALERT" banners |
| **Luxurious** | Refined typography, generous whitespace, deliberate motion, dark-navy/automotive polish | Stuffy, stiff, enterprise/government-heavy, cold |
| **Easy-Going** | Conversational, uncluttered copy, low-friction flows — sharp calm friend who knows cars | Casual/slangy, oversimplified, missing critical detail |

---

## Visual Identity

### Colour Palette
| Role | Hex | Usage |
|------|-----|-------|
| **Primary Navy** | `#0B1D3A` | Backgrounds, headers, primary buttons, trust signals |
| **Secondary Navy** | `#142D5E` | Cards, elevated surfaces, secondary buttons |
| **Accent Gold** | `#C8A951` | Verified badges, premium indicators, success states |
| **Accent Teal** | `#00BFA6` | Links, focus states, progressive actions |
| **Semantic Red** | `#DC3545` | RED FLAG verdicts, critical errors (only) |
| **Semantic Green** | `#1E8A49` | VERIFIED verdicts, success confirmations |
| **Surface White** | `#FFFFFF` | Content backgrounds, modals |
| **Surface Light** | `#F5F7FA` | Alternating rows, subtle sections |
| **Text Primary** | `#1A1A2E` | Headings, body text |
| **Text Secondary** | `#5A6A85` | Captions, metadata, helper text |
| **Border** | `#E1E5EB` | Dividers, input borders |

### Dark Mode (Default for Automotive Feel)
| Role | Hex |
|------|-----|
| **Background** | `#0B1D3A` |
| **Surface** | `#142D5E` |
| **Surface Elevated** | `#1E3A5F` |
| **Text Primary** | `#F0F2F5` |
| **Text Secondary** | `#9AA8C0` |
| **Border** | `#2A4A7A` |

### Typography
| Element | Font | Size/Weight | Notes |
|---------|------|-------------|-------|
| **Display** | *Inter / Space Grotesk* | 48–60 / 700 | Hero, landing page |
| **H1** | Inter | 32 / 700 | Page titles |
| **H2** | Inter | 24 / 600 | Section headers |
| **H3** | Inter | 20 / 600 | Subsections |
| **Body Large** | Inter | 18 / 400 | Lead paragraphs |
| **Body** | Inter | 16 / 400 | Default |
| **Body Small** | Inter | 14 / 400 | Metadata, captions |
| **Mono** | *JetBrains Mono / Fira Code* | 14 / 400 | VINs, hashes, codes, technical data |

### Spacing System (8px Base)
| Token | Value | Usage |
|-------|-------|-------|
| `space-1` | 4px | Icon gaps, tight inline |
| `space-2` | 8px | Default component padding |
| `space-3` | 16px | Card padding, form gaps |
| `space-4` | 24px | Section spacing |
| `space-5` | 32px | Large section gaps |
| `space-6` | 48px | Page-level margins |
| `space-7` | 64px | Hero sections |

### Motion & Animation
| Principle | Spec |
|-----------|------|
| **Duration** | 150ms (micro), 250ms (standard), 350ms (macro) |
| **Easing** | `cubic-bezier(0.2, 0.8, 0.2, 1)` — calm, not springy |
| **Reduced Motion** | Respect `prefers-reduced-motion` — instant transitions |
| **Purposeful Only** | No decorative animations — every motion signals state change |

### Iconography
- **Style**: Outline, 2px stroke, 24×24px base
- **Set**: Lucide / Phosphor (consistent weight)
- **Custom**: VIN badge, shield (verified), flag (alert), chain (ledger), car silhouettes

---

## Tone of Voice

### Core Attributes
| Attribute | Do | Don't |
|-----------|----|-------|
| **Calm Authority** | "We found a mileage inconsistency from 2024." | "WARNING: Odometer tampering detected!" |
| **Transparent** | "Confidence: 72% — data gap 2019–2021." | "This car is clean." (when uncertain) |
| **Practical** | "Ask the seller for import papers." | "Consult a professional." |
| **Human** | "Your report is ready." | "Report generation completed successfully." |
| **Respectful** | "Owner's record shows no accidents." | "No accidents reported by owner." (implies doubt) |

### Vocabulary Guardrails
| Use | Avoid |
|-----|-------|
| **Verified / Unverified** | Clean / Dirty |
| **Risk indicator / Flag** | Red flag / Black mark |
| **History gap / Blind spot** | Missing data / Incomplete |
| **Value range / Estimate** | Price / Valuation |
| **Partner / Contributor** | User / Client |
| **Platform / Service** | System / Database |

### Report Verdicts (Exact Wording)
| Verdict | Label | Subtext |
|---------|-------|---------|
| **VERIFIED** | ✅ VERIFIED | "No risk indicators found in available records." |
| **REVIEW RECOMMENDED** | ⚠️ REVIEW RECOMMENDED | "Some records need your attention before deciding." |
| **HIGH RISK** | 🔴 HIGH RISK | "Significant risk indicators found. Proceed with caution." |

> Never use: "PASS/FAIL", "GOOD/BAD", "SAFE/UNSAFE", "APPROVED/REJECTED"

---

## Copy Patterns

### Buyer Portal
| Screen | Headline | Subtext | CTA |
|--------|----------|---------|-----|
| **Landing** | Check any vehicle's history in 2 minutes | No account needed. P49 per check. | Check VIN |
| **Search** | Enter VIN or number plate | We'll search our ledger and partner records | Search |
| **Payment** | Unlock full report for P49 | Orange Money, MyZaka, or card | Pay P49 |
| **Report** | [VERDICT BADGE] — [Make Model Year] | One-page summary. Download or share. | Download PDF / Share WhatsApp |
| **Empty State** | No records found for this VIN | Vehicle may not be in our system yet. | Try number plate / Contact support |

### Owner Portal
| Screen | Headline | Subtext | CTA |
|--------|----------|---------|-----|
| **Claim** | Prove your car's history. Sell for more. | Upload Omang + Blue Book. Add service/accident records. | Claim My Car |
| **Verified Link** | Your verified link: `autoarchives.co.bw/car/ABC123` | Share with buyers. They see GOLD VERIFIED status. | Copy Link |

### Partner Forms (Insurer/Mechanic)
| Screen | Headline | Subtext | CTA |
|--------|----------|---------|-----|
| **Entry** | Log a service / accident / claim | Secret code required. One form, mobile-friendly. | Enter Code |
| **Form** | [Event Type] for [VIN] | Date, details, photo proof. Takes < 2 minutes. | Submit |

### Admin Dashboard
| Screen | Headline | Subtext |
|--------|----------|---------|
| **Conflicts** | 3 conflicts need review | Auto-flagged discrepancies between parties |
| **Verify** | Verify Event #4521 | Owner: No accident. Insurer: Paid claim 2024-03. |

---

## AI Narrative Templates

### Buyer Report Narrative
```
**Verdict: VERIFIED** — This 2019 Toyota Corolla shows consistent history.

**What we checked:**
• 3 owners since 2019 (normal for age)
• Mileage progression: 45k → 68k → 92k (consistent)
• 2 dealer services, 1 minor accident (repaired at dealer, 2022)
• No insurance claims, no theft flags

**Value range: P185k–P205k**
• +P8k: Verified dealer service intervals
• -P5k: Minor rear bumper repair (2022)
• Blind spot: No record 2019–2021 (likely imported) — ask for import papers

**Next step:** Inspect rear bumper repair quality. Request import documents.
```

### Insurer Alert Narrative
```
**HIGH RISK: Claim Pattern Detected** (Confidence: 91%)

**Flag:** Same VIN claimed 3× in 14 months across 2 insurers
• Claim #1: 2024-01 — Insurer A — P45k — Front collision
• Claim #2: 2024-07 — Insurer B — P38k — Front collision  
• Claim #3: 2024-11 — This claim — P52k — Front collision

**Evidence:** Identical damage location, escalating amounts, short intervals
**Recommendation:** Request physical inspection. Verify repair history.
```

---

## UI Component Principles

| Component | Rule |
|-----------|------|
| **Buttons** | Primary: Navy fill, white text. Secondary: Navy border, navy text. Destructive: Red border/text only for irreversible actions. |
| **Forms** | Single column. Inline validation. Help text below field. Photo upload: drag-drop + camera access on mobile. |
| **Cards** | Subtle shadow, hover lift (2px), 12px radius. No heavy borders. |
| **Badges** | Verified: Gold on navy. Flag: Red on light red bg. Pending: Teal on light teal. |
| **Tables** | Striped rows, hover highlight, sticky header. Monospace for VINs/hashes. |
| **Modals** | Centered, max-width 560px, backdrop blur, focus trap. |
| **Toasts** | Top-right, auto-dismiss 5s (success/info), persist (error). |

---

## Accessibility (Non-Negotiable)

| Requirement | Standard |
|-------------|----------|
| **Contrast** | WCAG AA (4.5:1 text, 3:1 UI) — both light/dark modes |
| **Keyboard** | Full navigation, visible focus rings, logical tab order |
| **Screen Readers** | Semantic HTML, ARIA labels on icon buttons, live regions for toasts |
| **Language** | `lang="en-BW"` default; `tn` (Setswana) support planned |
| **Zoom** | Functional at 200% zoom, no horizontal scroll |

---

## Brand Application Checklist

| Touchpoint | Safe | Luxurious | Easy-Going |
|------------|------|-----------|------------|
| Landing page | ✅ Clear trust signals | ✅ Refined hero, motion | ✅ One search box |
| Buyer report | ✅ Honest verdict + gaps | ✅ Premium PDF layout | ✅ TL;DR first |
| Owner portal | ✅ Verification progress | ✅ Gold badge elegance | ✅ Simple claim flow |
| Partner forms | ✅ Secret code security | ✅ Clean mobile form | ✅ No dashboard |
| Admin dashboard | ✅ Conflict visibility | ✅ Data-dense but clean | ✅ One-click verify |
| Error states | ✅ Helpful, not scary | ✅ Polished empty states | ✅ Plain language |
| Emails | ✅ Verification links only | ✅ Branded, minimal | ✅ One action per email |

---

## Evolution Guardrails

| Change | Requirement |
|--------|-------------|
| **New colour** | Must pass contrast in both modes; documented in palette |
| **New font** | Variable font preferred; ≤ 2 font families total |
| **New component** | Follow spacing/motion/tokens; add to Storybook |
| **Tone shift** | Review against 5 core attributes; test with 3+ users |
| **Verdict wording** | Legal + UX review; A/B test before changing |

---

> **Brand North Star**: *A buyer in Gaborone opens the report, sees "VERIFIED" in gold, reads three sentences that make sense, downloads the PDF, sends it on WhatsApp, and feels confident — without ever doubting the platform's motives.*