"""
Vehicle Appraisal Router
"""

from fastapi import APIRouter, HTTPException, status
from typing import List, Dict, Any
import structlog

from ...schemas import (
    AssessAppraisalRequest,
    AppraisalAssessment,
    AppraisalDriver,
    ValueDriver,
    VehicleEvent,
    Vehicle,
)

router = APIRouter()
logger = structlog.get_logger()


# Base values by make/model/year (simplified - in production use market data)
BASE_VALUES: Dict[str, Dict[str, Dict[int, int]]] = {
    "TOYOTA": {
        "COROLLA": {2019: 2500000, 2020: 2700000, 2021: 2900000, 2022: 3200000, 2023: 3500000},
        "HILUX": {2019: 3500000, 2020: 3800000, 2021: 4200000, 2022: 4600000, 2023: 5000000},
        "PRADO": {2019: 5500000, 2020: 6000000, 2021: 6500000, 2022: 7000000, 2023: 7500000},
    },
    "BMW": {
        "3 SERIES": {2019: 3500000, 2020: 3800000, 2021: 4200000, 2022: 4600000, 2023: 5000000},
        "5 SERIES": {2019: 5000000, 2020: 5500000, 2021: 6000000, 2022: 6500000, 2023: 7000000},
        "X5": {2019: 6500000, 2020: 7000000, 2021: 7500000, 2022: 8000000, 2023: 8500000},
    },
    "MERCEDES-BENZ": {
        "C-CLASS": {2019: 3800000, 2020: 4200000, 2021: 4600000, 2022: 5000000, 2023: 5500000},
        "E-CLASS": {2019: 5500000, 2020: 6000000, 2021: 6500000, 2022: 7000000, 2023: 7500000},
        "GLE": {2019: 7000000, 2020: 7500000, 2021: 8000000, 2022: 8500000, 2023: 9000000},
    },
    "VOLKSWAGEN": {
        "POLO": {2019: 2000000, 2020: 2200000, 2021: 2400000, 2022: 2600000, 2023: 2800000},
        "GOLF": {2019: 2800000, 2020: 3000000, 2021: 3300000, 2022: 3600000, 2023: 3900000},
        "TIGUAN": {2019: 3800000, 2020: 4100000, 2021: 4400000, 2022: 4700000, 2023: 5000000},
    },
    "FORD": {
        "RANGER": {2019: 3200000, 2020: 3500000, 2021: 3800000, 2022: 4100000, 2023: 4400000},
        "EVEREST": {2019: 4500000, 2020: 4800000, 2021: 5200000, 2022: 5600000, 2023: 6000000},
    },
    "NISSAN": {
        "NAVARA": {2019: 3000000, 2020: 3300000, 2021: 3600000, 2022: 3900000, 2023: 4200000},
        "X-TRAIL": {2019: 3500000, 2020: 3800000, 2021: 4100000, 2022: 4400000, 2023: 4700000},
    },
    "ISUZU": {
        "D-MAX": {2019: 3100000, 2020: 3400000, 2021: 3700000, 2022: 4000000, 2023: 4300000},
        "MU-X": {2019: 4200000, 2020: 4500000, 2021: 4800000, 2022: 5100000, 2023: 5400000},
    },
    "MAZDA": {
        "CX-5": {2019: 3200000, 2020: 3500000, 2021: 3800000, 2022: 4100000, 2023: 4400000},
        "BT-50": {2019: 3000000, 2020: 3300000, 2021: 3600000, 2022: 3900000, 2023: 4200000},
    },
}


def get_base_value(vehicle: Vehicle) -> int:
    """Get base market value for vehicle"""
    make = vehicle.make.upper()
    model = vehicle.model.upper()
    year = vehicle.year

    make_data = BASE_VALUES.get(make, {})
    model_data = make_data.get(model, {})

    # Find closest year
    if year in model_data:
        return model_data[year]

    years = sorted(model_data.keys())
    if not years:
        # Generic fallback
        return estimate_generic_value(vehicle)

    closest_year = min(years, key=lambda y: abs(y - year))
    base = model_data[closest_year]

    # Adjust for year difference
    year_diff = year - closest_year
    return int(base * (1 + year_diff * 0.05))  # ~5% per year


def estimate_generic_value(vehicle: Vehicle) -> int:
    """Rough estimate for unknown makes/models"""
    # Very rough: ~P150k per year of age, adjusted for segment
    age = 2024 - vehicle.year
    base = 4000000 - (age * 150000)

    # Body type adjustments
    body_type = (vehicle.body_type or "").lower()
    if "suv" in body_type or "4x4" in body_type or "pickup" in body_type:
        base *= 1.3
    elif "sedan" in body_type:
        base *= 1.0
    elif "hatchback" in body_type:
        base *= 0.85

    return max(base, 500000)  # Floor at P5,000


@router.post("/appraisal", response_model=AppraisalAssessment)
async def assess_appraisal(request: AssessAppraisalRequest) -> AppraisalAssessment:
    """
    Generate vehicle appraisal with value range, drivers, and narrative.
    """
    logger.info("appraisal_requested", vin=request.vin, event_count=len(request.events))

    try:
        # Get base value
        base_value = get_base_value(request.vehicle)

        # Calculate adjustments
        drivers = calculate_value_drivers(request.events, request.vehicle)
        total_adjustment = sum(d.impact_thebe for d in drivers)

        # Calculate value range
        adjusted_value = base_value + total_adjustment
        confidence = calculate_confidence(request.events, request.vehicle, drivers)

        # Wider range for lower confidence
        range_pct = max(0.10, 0.25 - confidence * 0.15)
        min_value = int(adjusted_value * (1 - range_pct))
        max_value = int(adjusted_value * (1 + range_pct))

        # Identify blind spots
        blind_spots = identify_blind_spots(request.events, request.vehicle)

        # Generate narrative
        narrative = generate_narrative(
            request.vehicle,
            base_value,
            drivers,
            blind_spots,
            confidence,
            min_value,
            max_value,
        )

        assessment = AppraisalAssessment(
            value_range={
                "min": min_value,
                "max": max_value,
                "currency": "BWP",
            },
            confidence=confidence,
            drivers=drivers,
            blind_spots=blind_spots,
            narrative=narrative,
            model_version="appraisal-v1.0.0",
        )

        logger.info("appraisal_completed",
            vin=request.vin,
            base_value=base_value,
            adjusted_value=adjusted_value,
            confidence=confidence,
            driver_count=len(drivers),
        )

        return assessment

    except Exception as e:
        logger.error("appraisal_failed", vin=request.vin, error=str(e))
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Appraisal assessment failed",
        )


def calculate_value_drivers(events: List[VehicleEvent], vehicle: Vehicle) -> List[AppraisalDriver]:
    """Calculate value drivers from event history"""
    drivers = []

    # 1. Service history quality
    services = [e for e in events if e.event_type.value == "SERVICE"]
    dealer_services = [s for s in services if is_dealer_service(s)]
    independent_services = [s for s in services if not is_dealer_service(s)]

    if dealer_services:
        drivers.append(AppraisalDriver(
            factor=ValueDriver.VERIFIED_DEALER_SERVICE,
            impact_thebe=min(80000, len(dealer_services) * 15000),
            direction="POSITIVE",
            description=f"{len(dealer_services)} verified dealer service(s) on record",
        ))

    if independent_services:
        drivers.append(AppraisalDriver(
            factor=ValueDriver.INDEPENDENT_SERVICE,
            impact_thebe=min(30000, len(independent_services) * 5000),
            direction="POSITIVE",
            description=f"{len(independent_services)} independent service record(s)",
        ))

    # 2. Mileage vs age
    expected_mileage = (2024 - vehicle.year) * 15000
    last_mileage = get_last_mileage(events)

    if last_mileage:
        if last_mileage < expected_mileage * 0.7:
            drivers.append(AppraisalDriver(
                factor=ValueDriver.LOW_MILEAGE_FOR_AGE,
                impact_thebe=min(100000, int((expected_mileage - last_mileage) * 2)),
                direction="POSITIVE",
                description=f"Low mileage ({last_mileage:,} km vs expected ~{expected_mileage:,} km)",
            ))
        elif last_mileage > expected_mileage * 1.5:
            drivers.append(AppraisalDriver(
                factor=ValueDriver.HIGH_MILEAGE_FOR_AGE,
                impact_thebe=-min(150000, int((last_mileage - expected_mileage) * 3)),
                direction="NEGATIVE",
                description=f"High mileage ({last_mileage:,} km vs expected ~{expected_mileage:,} km)",
            ))
        else:
            drivers.append(AppraisalDriver(
                factor=ValueDriver.CONSISTENT_MILEAGE,
                impact_thebe=20000,
                direction="POSITIVE",
                description=f"Mileage ({last_mileage:,} km) consistent with vehicle age",
            ))

    # 3. Accidents
    accidents = [e for e in events if e.event_type.value == "ACCIDENT"]
    claims = [e for e in events if e.event_type.value == "CLAIM"]

    if accidents:
        major_accidents = [a for a in accidents if is_major_accident(a)]
        minor_accidents = [a for a in accidents if not is_major_accident(a)]

        if major_accidents:
            drivers.append(AppraisalDriver(
                factor=ValueDriver.MAJOR_ACCIDENT_REPAIRED,
                impact_thebe=-min(200000, len(major_accidents) * 80000),
                direction="NEGATIVE",
                description=f"{len(major_accidents)} major accident(s) on record",
            ))

        if minor_accidents:
            drivers.append(AppraisalDriver(
                factor=ValueDriver.MINOR_ACCIDENT_REPAIRED,
                impact_thebe=-min(60000, len(minor_accidents) * 20000),
                direction="NEGATIVE",
                description=f"{len(minor_accidents)} minor accident(s) repaired",
            ))

    if claims:
        drivers.append(AppraisalDriver(
            factor=ValueDriver.MULTIPLE_CLAIMS,
            impact_thebe=-min(100000, len(claims) * 30000),
            direction="NEGATIVE",
            description=f"{len(claims)} insurance claim(s) recorded",
        ))

    # 4. Ownership count
    transfers = [e for e in events if e.event_type.value == "TRANSFER"]
    ownership_count = len(transfers) + 1

    if ownership_count == 1:
        drivers.append(AppraisalDriver(
            factor=ValueDriver.SINGLE_OWNER,
            impact_thebe=40000,
            direction="POSITIVE",
            description="Single owner since new",
        ))
    elif ownership_count > 4:
        drivers.append(AppraisalDriver(
            factor=ValueDriver.OWNERSHIP_CHURN,  # Reusing this driver
            impact_thebe=-min(50000, (ownership_count - 3) * 15000),
            direction="NEGATIVE",
            description=f"{ownership_count} owners - high turnover",
        ))

    # 5. Inspections
    inspections = [e for e in events if e.event_type.value == "INSPECTION"]
    passed_inspections = [i for i in inspections if i.payload.get("result") == "PASS"]

    if passed_inspections:
        drivers.append(AppraisalDriver(
            factor=ValueDriver.VERIFIED_INSPECTION,
            impact_thebe=min(30000, len(passed_inspections) * 10000),
            direction="POSITIVE",
            description=f"{len(passed_inspections)} passed inspection(s)",
        ))

    # 6. Import status
    imports = [e for e in events if e.event_type.value == "IMPORT"]
    if imports:
        drivers.append(AppraisalDriver(
            factor=ValueDriver.IMPORTED_VEHICLE,
            impact_thebe=-30000,
            direction="NEGATIVE",
            description="Imported vehicle - verify compliance and history",
        ))

    # 7. Theft recovery
    theft_flags = [e for e in events if e.event_type.value == "THEFT_FLAG"]
    recovered = [t for t in theft_flags if t.payload.get("status") == "RECOVERED"]

    if recovered:
        drivers.append(AppraisalDriver(
            factor=ValueDriver.THEFT_RECOVERY,
            impact_thebe=-100000,
            direction="NEGATIVE",
            description="Vehicle was stolen and recovered",
        ))

    # 8. Structural damage check
    for accident in accidents:
        desc = str(accident.payload.get("description", "")).lower()
        if any(kw in desc for kw in ["structural", "chassis", "frame", "pillar", "unibody"]):
            drivers.append(AppraisalDriver(
                factor=ValueDriver.STRUCTURAL_DAMAGE,
                impact_thebe=-200000,
                direction="NEGATIVE",
                description="Structural damage reported - safety concern",
            ))
            break

    return drivers


def calculate_confidence(
    events: List[VehicleEvent],
    vehicle: Vehicle,
    drivers: List[AppraisalDriver]
) -> float:
    """Calculate confidence score for appraisal"""
    confidence = 0.5  # Base

    # More events = more confidence
    event_count = len(events)
    if event_count >= 10:
        confidence += 0.2
    elif event_count >= 5:
        confidence += 0.1
    elif event_count >= 2:
        confidence += 0.05

    # Verified events boost confidence
    verified = sum(1 for e in events if e.verification_status == "GOLD_VERIFIED")
    confidence += min(0.15, verified * 0.02)

    # Dealer services boost confidence
    dealer_services = sum(1 for d in drivers if d.factor == ValueDriver.VERIFIED_DEALER_SERVICE)
    confidence += min(0.1, dealer_services * 0.03)

    # Data gaps reduce confidence
    first_event_year = get_first_event_year(events)
    if first_event_year and vehicle.year:
        gap = first_event_year - vehicle.year
        if gap > 2:
            confidence -= min(0.2, gap * 0.03)

    # Import reduces confidence slightly
    imports = [e for e in events if e.event_type.value == "IMPORT"]
    if imports:
        confidence -= 0.05

    # Theft flag reduces confidence
    theft = [e for e in events if e.event_type.value == "THEFT_FLAG"]
    if theft:
        confidence -= 0.15

    return max(0.15, min(0.95, confidence))


def identify_blind_spots(events: List[VehicleEvent], vehicle: Vehicle) -> List[str]:
    """Identify data gaps and uncertainties"""
    blind_spots = []

    # Check for pre-registration history
    first_event_year = get_first_event_year(events)
    if first_event_year and vehicle.year:
        gap = first_event_year - vehicle.year
        if gap > 1:
            blind_spots.append(f"no_record_{vehicle.year}_{first_event_year - 1}_likely_imported")

    # Check for recent gap
    if events:
        last_event = max(events, key=lambda e: e.created_at)
        last_date = last_event.created_at[:10]
        # In production, compare with current date
        # For now, assume if last event > 1 year ago
        from datetime import datetime
        last_year = int(last_date[:4])
        if 2024 - last_year > 1:
            blind_spots.append(f"no_recent_records_since_{last_year}")

    # Check for missing service intervals
    services = [e for e in events if e.event_type.value == "SERVICE"]
    if len(services) < (2024 - vehicle.year) * 0.5:
        blind_spots.append("incomplete_service_history")

    # No inspections
    inspections = [e for e in events if e.event_type.value == "INSPECTION"]
    if not inspections:
        blind_spots.append("no_formal_inspections")

    # Cross-border gaps
    imports = [e for e in events if e.event_type.value == "IMPORT"]
    if imports:
        blind_spots.append("cross_border_history_unverified")

    return blind_spots


def generate_narrative(
    vehicle: Vehicle,
    base_value: int,
    drivers: List[AppraisalDriver],
    blind_spots: List[str],
    confidence: float,
    min_value: int,
    max_value: int,
) -> str:
    """Generate plain-language appraisal narrative"""
    lines = []

    # Opening
    lines.append(f"This {vehicle.year} {vehicle.make} {vehicle.model} shows a "
                 f"{'clean' if not any(d.direction == 'NEGATIVE' for d in drivers) else 'mixed'} history.")

    # Ownership
    transfers = sum(1 for d in drivers if d.factor.value in ["single_owner", "ownership_churn"])
    if any(d.factor == ValueDriver.SINGLE_OWNER for d in drivers):
        lines.append("Single owner since new — a strong positive for resale value.")
    elif any(d.factor.value == "ownership_churn" and d.direction == "NEGATIVE" for d in drivers):
        lines.append("High owner turnover detected — may indicate issues or commercial use.")

    # Service history
    dealer_services = [d for d in drivers if d.factor == ValueDriver.VERIFIED_DEALER_SERVICE]
    if dealer_services:
        lines.append(f"Full dealer service history ({dealer_services[0].description}) — adds confidence in mechanical condition.")
    else:
        independent = [d for d in drivers if d.factor == ValueDriver.INDEPENDENT_SERVICE]
        if independent:
            lines.append(f"Independent service records present ({independent[0].description}) — adequate but less verifiable than dealer records.")
        else:
            lines.append("Limited service history — recommend thorough mechanical inspection.")

    # Mileage
    mileage_driver = next((d for d in drivers if d.factor in [ValueDriver.LOW_MILEAGE_FOR_AGE, ValueDriver.HIGH_MILEAGE_FOR_AGE, ValueDriver.CONSISTENT_MILEAGE]), None)
    if mileage_driver:
        if mileage_driver.direction == "POSITIVE":
            lines.append(f"Low mileage for age ({mileage_driver.description}) — positive for longevity.")
        elif mileage_driver.direction == "NEGATIVE":
            lines.append(f"High mileage for age ({mileage_driver.description}) — expect more wear.")
        else:
            lines.append(f"Mileage progression is logical and consistent with vehicle age.")

    # Accidents
    accidents = [d for d in drivers if d.factor in [ValueDriver.MAJOR_ACCIDENT_REPAIRED, ValueDriver.MINOR_ACCIDENT_REPAIRED]]
    if accidents:
        major = [d for d in accidents if d.factor == ValueDriver.MAJOR_ACCIDENT_REPAIRED]
        minor = [d for d in accidents if d.factor == ValueDriver.MINOR_ACCIDENT_REPAIRED]
        if major:
            lines.append(f"⚠️ Major accident(s) recorded ({major[0].description}) — verify repair quality and structural integrity.")
        if minor:
            lines.append(f"Minor accident(s) repaired ({minor[0].description}) — cosmetic impact only if properly fixed.")

    # Claims
    claims = [d for d in drivers if d.factor == ValueDriver.MULTIPLE_CLAIMS]
    if claims:
        lines.append(f"Multiple insurance claims ({claims[0].description}) — review claim details carefully.")

    # Import
    imported = [d for d in drivers if d.factor == ValueDriver.IMPORTED_VEHICLE]
    if imported:
        lines.append("⚠️ Imported vehicle — verify customs clearance, compliance, and pre-import history.")

    # Theft
    theft = [d for d in drivers if d.factor == ValueDriver.THEFT_RECOVERY]
    if theft:
        lines.append("⚠️ Vehicle was stolen and recovered — verify no hidden damage and proper re-registration.")

    # Structural
    structural = [d for d in drivers if d.factor == ValueDriver.STRUCTURAL_DAMAGE]
    if structural:
        lines.append("🚨 STRUCTURAL DAMAGE REPORTED — this significantly affects safety and value. Physical inspection mandatory.")

    # Value summary
    lines.append(f"\nFair market value range: P{min_value:,}–P{max_value:,} (confidence: {int(confidence * 100)}%).")

    # Key drivers
    pos_drivers = [d for d in drivers if d.direction == "POSITIVE"]
    neg_drivers = [d for d in drivers if d.direction == "NEGATIVE"]

    if pos_drivers:
        top_pos = sorted(pos_drivers, key=lambda d: d.impact_thebe, reverse=True)[:2]
        lines.append(f"Value drivers: {', '.join(f'+P{d.impact_thebe:,} ({d.description})' for d in top_pos)}.")

    if neg_drivers:
        top_neg = sorted(neg_drivers, key=lambda d: abs(d.impact_thebe), reverse=True)[:2]
        lines.append(f"Value detractors: {', '.join(f'P{d.impact_thebe:,} ({d.description})' for d in top_neg)}.")

    # Blind spots
    if blind_spots:
        lines.append(f"\nData gaps: {', '.join(blind_spots)}. Recommend physical verification for these areas.")

    return " ".join(lines)


def is_dealer_service(event: VehicleEvent) -> bool:
    """Check if service was at a dealer"""
    payload = event.payload
    if isinstance(payload, dict):
        garage = payload.get("garage_name", "").lower()
        dealer_keywords = ["dealer", "official", "authorised", "authorized", "bmw", "toyota", "mercedes", "vw", "volkswagen", "ford", "nissan", "isuzu", "mazda"]
        return any(kw in garage for kw in dealer_keywords)
    return False


def is_major_accident(event: VehicleEvent) -> bool:
    """Check if accident was major"""
    payload = event.payload
    if isinstance(payload, dict):
        damage = payload.get("damage_amount", 0)
        desc = str(payload.get("description", "")).lower()
        major_keywords = ["major", "severe", "total", "write.off", "structural", "chassis", "frame"]
        return damage > 50000 or any(kw in desc for kw in major_keywords)
    return False


def get_last_mileage(events: List[VehicleEvent]) -> int | None:
    """Get most recent mileage from service/inspection events"""
    mileage_events = [
        e for e in events
        if e.event_type.value in ["SERVICE", "INSPECTION"]
        and isinstance(e.payload, dict)
        and e.payload.get("mileage") is not None
    ]
    if not mileage_events:
        return None
    latest = max(mileage_events, key=lambda e: e.created_at)
    return latest.payload["mileage"]


def get_first_event_year(events: List[VehicleEvent]) -> int | None:
    """Get year of first recorded event"""
    if not events:
        return None
    first = min(events, key=lambda e: e.created_at)
    return int(first.created_at[:4])