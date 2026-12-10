"""
Fraud Assessment Router
"""

from fastapi import APIRouter, HTTPException, status
from typing import List
import structlog

from ...schemas import (
    AssessFraudRequest,
    FraudAssessment,
    FraudFlag,
    FraudFlagType,
    RiskLevel,
    VehicleEvent,
    Vehicle,
)

router = APIRouter()
logger = structlog.get_logger()


@router.post("/fraud", response_model=FraudAssessment)
async def assess_fraud(request: AssessFraudRequest) -> FraudAssessment:
    """
    Assess fraud risk for a vehicle based on its event history.

    Returns risk level, score, and detailed flags with evidence.
    """
    logger.info("fraud_assessment_requested", vin=request.vin, event_count=len(request.events))

    try:
        # Run fraud detection models
        flags = await detect_fraud(request.events, request.vehicle)

        # Determine overall risk level
        risk_level, risk_score = calculate_risk_level(flags)

        assessment = FraudAssessment(
            risk_level=risk_level,
            risk_score=risk_score,
            flags=flags,
            model_version="fraud-v1.0.0",
        )

        logger.info("fraud_assessment_completed",
            vin=request.vin,
            risk_level=risk_level,
            risk_score=risk_score,
            flag_count=len(flags),
        )

        return assessment

    except Exception as e:
        logger.error("fraud_assessment_failed", vin=request.vin, error=str(e))
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Fraud assessment failed",
        )


async def detect_fraud(events: List[VehicleEvent], vehicle: Vehicle) -> List[FraudFlag]:
    """Run all fraud detection checks"""
    flags = []

    # Sort events by date
    sorted_events = sorted(events, key=lambda e: e.created_at)

    # 1. Odometer rollback detection
    odometer_flags = detect_odometer_rollback(sorted_events)
    flags.extend(odometer_flags)

    # 2. Ownership churn detection
    ownership_flags = detect_ownership_churn(sorted_events)
    flags.extend(ownership_flags)

    # 3. Claim pattern detection
    claim_flags = detect_claim_patterns(sorted_events)
    flags.extend(claim_flags)

    # 4. Import mismatch detection
    import_flags = detect_import_mismatch(sorted_events, vehicle)
    flags.extend(import_flags)

    # 5. Conflicting records detection
    conflict_flags = detect_conflicting_records(sorted_events)
    flags.extend(conflict_flags)

    # 6. Mileage flatline detection
    flatline_flags = detect_mileage_flatline(sorted_events)
    flags.extend(flatline_flags)

    # 7. Impossible mileage jump detection
    jump_flags = detect_impossible_mileage_jump(sorted_events)
    flags.extend(jump_flags)

    return flags


def detect_odometer_rollback(events: List[VehicleEvent]) -> List[FraudFlag]:
    """Detect mileage decreases over time"""
    flags = []

    service_events = [e for e in events if e.event_type.value == "SERVICE"]
    mileages = []

    for event in service_events:
        payload = event.payload
        if isinstance(payload, dict) and payload.get("mileage") is not None:
            mileages.append({
                "date": event.created_at,
                "mileage": payload["mileage"],
                "event_id": event.id,
            })

    for i in range(1, len(mileages)):
        prev = mileages[i - 1]
        curr = mileages[i]

        if curr["mileage"] < prev["mileage"]:
            drop = prev["mileage"] - curr["mileage"]
            flags.append(FraudFlag(
                type=FraudFlagType.ODOMETER_ROLLBACK,
                confidence=min(0.95, 0.7 + (drop / 100000) * 0.25),
                evidence=[prev["event_id"], curr["event_id"]],
                explanation=f"Mileage dropped from {prev['mileage']:,} km to {curr['mileage']:,} km "
                           f"({drop:,} km decrease) between {prev['date'][:10]} and {curr['date'][:10]}",
            ))

    return flags


def detect_ownership_churn(events: List[VehicleEvent]) -> List[FraudFlag]:
    """Detect unusually fast ownership turnover"""
    flags = []

    transfers = [e for e in events if e.event_type.value == "TRANSFER"]

    if len(transfers) >= 2:
        # Check time between transfers
        for i in range(1, len(transfers)):
            prev_date = transfers[i - 1].created_at
            curr_date = transfers[i].created_at

            days_diff = (datetime.fromisoformat(curr_date.replace('Z', '+00:00')) -
                        datetime.fromisoformat(prev_date.replace('Z', '+00:00'))).days

            if days_diff < 90:  # Less than 3 months between transfers
                flags.append(FraudFlag(
                    type=FraudFlagType.OWNERSHIP_CHURN,
                    confidence=min(0.9, 0.6 + (90 - days_diff) / 90 * 0.3),
                    evidence=[transfers[i - 1].id, transfers[i].id],
                    explanation=f"Ownership transferred twice within {days_diff} days "
                               f"(possible flipping or cloning)",
                ))

    # Check total ownership count
    if len(transfers) > 5:
        flags.append(FraudFlag(
            type=FraudFlagType.OWNERSHIP_CHURN,
            confidence=0.75,
            evidence=[t.id for t in transfers],
            explanation=f"Vehicle has {len(transfers) + 1} owners - unusually high turnover",
        ))

    return flags


def detect_claim_patterns(events: List[VehicleEvent]) -> List[FraudFlag]:
    """Detect suspicious claim patterns"""
    flags = []

    claims = [e for e in events if e.event_type.value == "CLAIM"]

    if len(claims) >= 2:
        # Check for claims in short succession
        for i in range(1, len(claims)):
            prev_date = claims[i - 1].created_at
            curr_date = claims[i].created_at

            days_diff = (datetime.fromisoformat(curr_date.replace('Z', '+00:00')) -
                        datetime.fromisoformat(prev_date.replace('Z', '+00:00'))).days

            if days_diff < 180:  # Less than 6 months
                flags.append(FraudFlag(
                    type=FraudFlagType.CLAIM_PATTERN,
                    confidence=min(0.9, 0.65 + (180 - days_diff) / 180 * 0.25),
                    evidence=[claims[i - 1].id, claims[i].id],
                    explanation=f"Multiple insurance claims within {days_diff} days "
                               f"- possible fraud ring or staged accidents",
                ))

        # Check for same damage location
        damage_locations = []
        for claim in claims:
            payload = claim.payload
            if isinstance(payload, dict):
                loc = payload.get("location") or payload.get("description", "")
                damage_locations.append(loc.lower())

        # Simple similarity check
        for i in range(len(damage_locations)):
            for j in range(i + 1, len(damage_locations)):
                if damage_locations[i] and damage_locations[j]:
                    common_words = set(damage_locations[i].split()) & set(damage_locations[j].split())
                    if len(common_words) >= 2:
                        flags.append(FraudFlag(
                            type=FraudFlagType.CLAIM_PATTERN,
                            confidence=0.8,
                            evidence=[claims[i].id, claims[j].id],
                            explanation=f"Similar damage descriptions across claims: "
                                       f"'{damage_locations[i][:50]}...' and "
                                       f"'{damage_locations[j][:50]}...'",
                        ))

    if len(claims) >= 3:
        flags.append(FraudFlag(
            type=FraudFlagType.CLAIM_PATTERN,
            confidence=0.85,
            evidence=[c.id for c in claims],
            explanation=f"Vehicle has {len(claims)} insurance claims - high frequency "
                       f"suggests possible fraud",
        ))

    return flags


def detect_import_mismatch(events: List[VehicleEvent], vehicle: Vehicle) -> List[FraudFlag]:
    """Detect inconsistencies in import/registration timeline"""
    flags = []

    imports = [e for e in events if e.event_type.value == "IMPORT"]
    first_registration = vehicle.first_registration_date

    if imports and first_registration:
        import_date = imports[0].created_at[:10]
        reg_date = first_registration

        # Import should be before or same as first registration
        if import_date > reg_date:
            flags.append(FraudFlag(
                type=FraudFlagType.IMPORT_MISMATCH,
                confidence=0.9,
                evidence=[imports[0].id],
                explanation=f"Import date ({import_date}) is after first registration ({reg_date}) - "
                           f"possible documentation error or fraud",
            ))

    # Check for gap between manufacture and first local event
    if vehicle.year:
        first_local = events[0].created_at[:4] if events else None
        if first_local:
            gap = int(first_local) - vehicle.year
            if gap > 3:
                flags.append(FraudFlag(
                    type=FraudFlagType.IMPORT_MISMATCH,
                    confidence=min(0.8, 0.5 + (gap - 3) * 0.05),
                    evidence=[e.id for e in events[:3]],
                    explanation=f"{gap}-year gap between manufacture ({vehicle.year}) and "
                               f"first local record ({first_local}) - vehicle likely imported",
                ))

    return flags


def detect_conflicting_records(events: List[VehicleEvent]) -> List[FraudFlag]:
    """Detect contradictory information from different sources"""
    flags = []

    # Group events by type and actor
    by_type_actor = {}
    for event in events:
        key = (event.event_type.value, event.actor.role)
        if key not in by_type_actor:
            by_type_actor[key] = []
        by_type_actor[key].append(event)

    # Check for conflicting accident reports
    owner_accidents = by_type_actor.get(("ACCIDENT", "OWNER"), [])
    insurer_claims = by_type_actor.get(("CLAIM", "INSURER"), [])

    if not owner_accidents and insurer_claims:
        flags.append(FraudFlag(
            type=FraudFlagType.CONFLICTING_RECORDS,
            confidence=0.85,
            evidence=[c.id for c in insurer_claims],
            explanation="Insurer reports accident claims but owner has never reported an accident",
        ))

    # Check for conflicting service records
    garage_services = by_type_actor.get(("SERVICE", "MECHANIC"), [])
    owner_services = by_type_actor.get(("SERVICE", "OWNER"), [])

    if garage_services and owner_services:
        # Compare mileages at similar dates
        for gs in garage_services:
            gs_mileage = gs.payload.get("mileage") if isinstance(gs.payload, dict) else None
            gs_date = gs.created_at[:10]

            for os in owner_services:
                os_mileage = os.payload.get("mileage") if isinstance(os.payload, dict) else None
                os_date = os.created_at[:10]

                if gs_date == os_date and gs_mileage and os_mileage:
                    diff = abs(gs_mileage - os_mileage)
                    if diff > 1000:  # More than 1000km difference same day
                        flags.append(FraudFlag(
                            type=FraudFlagType.CONFLICTING_RECORDS,
                            confidence=0.8,
                            evidence=[gs.id, os.id],
                            explanation=f"Garage and owner report different mileages "
                                       f"({gs_mileage:,} vs {os_mileage:,} km) on same date",
                        ))

    return flags


def detect_mileage_flatline(events: List[VehicleEvent]) -> List[FraudFlag]:
    """Detect suspiciously constant mileage over long periods"""
    flags = []

    service_events = [e for e in events if e.event_type.value == "SERVICE"]
    mileages = []

    for event in service_events:
        payload = event.payload
        if isinstance(payload, dict) and payload.get("mileage") is not None:
            mileages.append({
                "date": event.created_at,
                "mileage": payload["mileage"],
                "event_id": event.id,
            })

    # Check for same mileage reported multiple times
    from collections import Counter
    mileage_counts = Counter(m["mileage"] for m in mileages)

    for mileage, count in mileage_counts.items():
        if count >= 3 and mileage > 10000:
            # Find the events with this mileage
            matching = [m for m in mileages if m["mileage"] == mileage]
            date_span = (datetime.fromisoformat(matching[-1]["date"].replace('Z', '+00:00')) -
                        datetime.fromisoformat(matching[0]["date"].replace('Z', '+00:00'))).days

            if date_span > 180:
                flags.append(FraudFlag(
                    type=FraudFlagType.MILEAGE_FLATLINE,
                    confidence=min(0.85, 0.6 + min(date_span / 365, 1) * 0.25),
                    evidence=[m["event_id"] for m in matching],
                    explanation=f"Mileage reported as {mileage:,} km across {count} services "
                               f"over {date_span} days - possible odometer tampering or reporting error",
                ))

    return flags


def detect_impossible_mileage_jump(events: List[VehicleEvent]) -> List[FraudFlag]:
    """Detect physically impossible mileage increases"""
    flags = []

    service_events = [e for e in events if e.event_type.value == "SERVICE"]
    mileages = []

    for event in service_events:
        payload = event.payload
        if isinstance(payload, dict) and payload.get("mileage") is not None:
            mileages.append({
                "date": event.created_at,
                "mileage": payload["mileage"],
                "event_id": event.id,
            })

    for i in range(1, len(mileages)):
        prev = mileages[i - 1]
        curr = mileages[i]

        days_diff = (datetime.fromisoformat(curr["date"].replace('Z', '+00:00')) -
                    datetime.fromisoformat(prev["date"].replace('Z', '+00:00'))).days

        if days_diff <= 0:
            continue

        km_diff = curr["mileage"] - prev["mileage"]
        km_per_day = km_diff / days_diff

        # Flag if > 500 km/day average (extremely high)
        if km_per_day > 500 and km_diff > 5000:
            flags.append(FraudFlag(
                type=FraudFlagType.IMPOSSIBLE_MILEAGE_JUMP,
                confidence=min(0.9, 0.7 + min(km_per_day / 1000, 1) * 0.2),
                evidence=[prev["event_id"], curr["event_id"]],
                explanation=f"Mileage increased {km_diff:,} km in {days_diff} days "
                           f"({km_per_day:.0f} km/day average) - physically implausible for normal use",
            ))

    return flags


def calculate_risk_level(flags: List[FraudFlag]) -> tuple[RiskLevel, float]:
    """Calculate overall risk level from flags"""
    if not flags:
        return RiskLevel.LOW, 0.05

    # Weight by confidence and severity
    severity_weights = {
        FraudFlagType.ODOMETER_ROLLBACK: 1.0,
        FraudFlagType.CLAIM_PATTERN: 0.9,
        FraudFlagType.CONFLICTING_RECORDS: 0.85,
        FraudFlagType.IMPOSSIBLE_MILEAGE_JUMP: 0.85,
        FraudFlagType.OWNERSHIP_CHURN: 0.7,
        FraudFlagType.IMPORT_MISMATCH: 0.6,
        FraudFlagType.MILEAGE_FLATLINE: 0.6,
    }

    weighted_sum = sum(
        severity_weights.get(f.type, 0.5) * f.confidence
        for f in flags
    )

    max_possible = sum(severity_weights.get(f.type, 0.5) for f in flags)
    risk_score = min(1.0, weighted_sum / max_possible if max_possible > 0 else 0)

    if risk_score >= 0.7:
        return RiskLevel.HIGH, risk_score
    elif risk_score >= 0.4:
        return RiskLevel.MEDIUM, risk_score
    else:
        return RiskLevel.LOW, risk_score


from datetime import datetime