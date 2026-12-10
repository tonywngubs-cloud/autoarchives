# Product Vision — MVP Interfaces

> **Purpose**: Define the five core interfaces for MVP. Each serves a distinct role with minimal friction.

---

## 3.1 Buyer Interface — *The Money Maker*
**Goal**: Frictionless, transactional vehicle check — no login, no browsing.

| Feature | Detail |
|---------|--------|
| **Search** | Single box: VIN or Number Plate → one button |
| **Pay** | P49 per check via Orange Money / Card / MyZaka — no account needed |
| **Report** | 1-page PDF: VIN status, odometer, accident, ownership count, **VERDICT: VERIFIED or RED FLAG** |
| **Share** | Download PDF or send via WhatsApp |

---

## 3.2 Owner Interface — *The Truth Teller*
**Goal**: Owner proves car is clean to command premium price.

| Feature | Detail |
|---------|--------|
| **Claim My Car** | VIN + upload Omang (ID) / Blue Book (registration) |
| **Add Event** | "Crashed / Serviced / Sold" + date + photo proof |
| **Verified Link** | `autoarchives.co.bw/car/ABC123` — share with buyers |
| **Incentive** | Verified car sells for ~P10k more |

---

## 3.3 Insurance Interface — *The Corruption Killer*
**Goal**: Stop fraudulent claims at source — minimal UI, maximum impact.

| Feature | Detail |
|---------|--------|
| **Report Accident** | VIN + date + damage amount + assessment photo |
| **Confirm Claim** | "Yes, we paid" + staff name + timestamp |
| **History Check** | See if car already claimed 3× (fraud signal) |
| **MVP Trick** | **One form + secret code per insurer — no dashboard needed** |

---

## 3.4 Mechanic/Service Centre Interface — *The Mileage Guard*
**Goal**: Prevent odometer rollback by logging true mileage at service.

| Feature | Detail |
|---------|--------|
| **Log Service** | VIN + mileage + work done + dashboard photo |
| **Log Inspection** | "Inspected on date, mileage was X" |
| **Quick Check** | Scan VIN → see if mileage makes sense before ordering parts |
| **MVP Trick** | **Same as insurance — one form, secret code, mobile-friendly link** |

---

## 3.5 Admin Interface — *You, The Judge*
**Goal**: Single pane of truth for platform integrity.

| Feature | Detail |
|---------|--------|
| **See All Reports** | Unified list of every car, every event |
| **Auto-Flag Conflicts** | "Owner says no accident, Insurance says accident → CONFLICT" |
| **Verify/Reject** | Approve as **GOLD VERIFIED** or mark **FAKE** |
| **Manage Users** | Issue secret codes to new partners, block bad actors |

---

## Interface Design Principles
1. **Zero friction for buyers** — pay, view, share, done
2. **Secret codes over dashboards** — partners get a link, not an app
3. **Mobile-first** — mechanics/insurers use phones on the floor
4. **Photo proof mandatory** — every event needs visual evidence
5. **Admin sees everything** — single source of truth for disputes