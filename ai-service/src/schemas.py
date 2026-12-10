"""
AI Service Pydantic Schemas
Request/response contracts matching shared Zod schemas
"""

from pydantic import BaseModel, Field, field_validator
from typing import List, Optional, Dict, Any, Literal
from datetime import datetime
from enum import Enum


# Enums matching shared constants
class EventType(str, Enum):
    SERVICE = "SERVICE"
    ACCIDENT = "ACCIDENT"
    TRANSFER = "TRANSFER"
    INSPECTION = "INSPECTION"
    CLAIM = "CLAIM"
    IMPORT = "IMPORT"
    THEFT_FLAG = "THEFT_FLAG"
    VERIFICATION = "VERIFICATION"


class UserRole(str, Enum):
    BUYER = "BUYER"
    OWNER = "OWNER"
    INSURER = "INSURER"
    MECHANIC = "MECHANIC"
    ADMIN = "ADMIN"


class PartnerType(str, Enum):
    INSURER = "INSURER"
    GARAGE = "GARAGE"
    DEALERSHIP = "DEALERSHIP"
    GOVT = "GOVT"


class RiskLevel(str, Enum):
    LOW = "LOW"
    MEDIUM = "MEDIUM"
    HIGH = "HIGH"


class FraudFlagType(str, Enum):
    ODOMETER_ROLLBACK = "ODOMETER_ROLLBACK"
    OWNERSHIP_CHURN = "OWNERSHIP_CHURN"
    CLAIM_PATTERN = "CLAIM_PATTERN"
    IMPORT_MISMATCH = "IMPORT_MISMATCH"
    CONFLICTING_RECORDS = "CONFLICTING_RECORDS"
    MILEAGE_FLATLINE = "MILEAGE_FLATLINE"
    IMPOSSIBLE_MILEAGE_JUMP = "IMPOSSIBLE_MILEAGE_JUMP"


class ValueDriver(str, Enum):
    VERIFIED_DEALER_SERVICE = "verified_dealer_service"
    INDEPENDENT_SERVICE = "independent_service"
    SINGLE_OWNER = "single_owner"
    LOW_MILEAGE_FOR_AGE = "low_mileage_for_age"
    HIGH_MILEAGE_FOR_AGE = "high_mileage_for_age"
    MINOR_ACCIDENT_REPAIRED = "minor_accident_repaired"
    MAJOR_ACCIDENT_REPAIRED = "major_accident_repaired"
    STRUCTURAL_DAMAGE = "structural_damage"
    THEFT_RECOVERY = "theft_recovery"
    IMPORTED_VEHICLE = "imported_vehicle"
    MISSING_HISTORY_GAP = "missing_history_gap"
    CONSISTENT_MILEAGE = "consistent_mileage"
    INCONSISTENT_MILEAGE = "inconsistent_mileage"
    MULTIPLE_CLAIMS = "multiple_claims"
    VERIFIED_INSPECTION = "verified_inspection"


class VerificationStatus(str, Enum):
    PENDING = "PENDING"
    GOLD_VERIFIED = "GOLD_VERIFIED"
    REJECTED = "REJECTED"
    FAKE = "FAKE"


class SadcCountry(str, Enum):
    BW = "BW"
    ZA = "ZA"
    NA = "NA"
    ZM = "ZM"
    ZW = "ZW"
    MZ = "MZ"
    MW = "MW"
    LS = "LS"
    SZ = "SZ"
    MU = "MU"
    SC = "SC"
    KM = "KM"
    AO = "AO"
    CD = "CD"
    TZ = "TZ"


# Actor
class EventActor(BaseModel):
    role: UserRole | PartnerType
    user_id: Optional[str] = None
    partner_id: Optional[str] = None
    verified_by_admin_id: Optional[str] = None


# Event Payloads
class ServicePayload(BaseModel):
    date: str  # ISO date
    mileage: int
    description: str
    parts: Optional[List[str]] = None
    labour_hours: Optional[float] = None
    cost: Optional[int] = None
    photos: List[str] = []
    documents: List[str] = []
    garage_id: Optional[str] = None
    garage_name: Optional[str] = None
    country: SadcCountry


class AccidentPayload(BaseModel):
    date: str
    description: str
    damage_amount: Optional[int] = None
    photos: List[str] = []
    documents: List[str] = []
    location: Optional[str] = None
    police_report_number: Optional[str] = None
    country: SadcCountry


class TransferPayload(BaseModel):
    date: str
    from_owner_id: Optional[str] = None
    to_owner_id: Optional[str] = None
    from_partner_id: Optional[str] = None
    to_partner_id: Optional[str] = None
    sale_price: Optional[int] = None
    documents: List[str] = []
    country: SadcCountry


class InspectionPayload(BaseModel):
    date: str
    mileage: int
    result: Literal["PASS", "FAIL", "CONDITIONAL"]
    notes: Optional[str] = None
    photos: List[str] = []
    documents: List[str] = []
    inspector_id: Optional[str] = None
    inspection_center: Optional[str] = None
    country: SadcCountry


class ClaimPayload(BaseModel):
    date: str
    claim_number: str
    damage_amount: int
    description: str
    photos: List[str] = []
    documents: List[str] = []
    insurer_id: str
    status: Literal["SUBMITTED", "ASSESSED", "PAID", "DENIED"]
    country: SadcCountry


class ImportPayload(BaseModel):
    date: str
    port: str
    clearance_cert: str
    customs_value: int
    origin_country: SadcCountry
    destination_country: SadcCountry
    documents: List[str] = []


class TheftFlagPayload(BaseModel):
    date: str
    police_report_number: str
    status: Literal["STOLEN", "RECOVERED", "SCRAPPED"]
    documents: List[str] = []
    country: SadcCountry


class VerificationPayload(BaseModel):
    original_event_id: str
    verdict: VerificationStatus
    notes: Optional[str] = None
    admin_id: str


EventPayload = ServicePayload | AccidentPayload | TransferPayload | InspectionPayload | ClaimPayload | ImportPayload | TheftFlagPayload | VerificationPayload


# Vehicle Event
class VehicleEvent(BaseModel):
    id: str
    vin: str
    event_type: EventType
    actor: EventActor
    payload: EventPayload
    prev_hash: str
    current_hash: str
    batch_anchor_hash: Optional[str] = None
    verified_by_admin_id: Optional[str] = None
    verification_status: VerificationStatus
    verification_notes: Optional[str] = None
    created_at: str
    updated_at: str


# Vehicle
class ImportRecord(BaseModel):
    date: str
    port: str
    clearance_cert: Optional[str] = None
    country: SadcCountry
    customs_value: Optional[int] = None


class Vehicle(BaseModel):
    id: str
    vin: str
    make: str
    model: str
    year: int
    trim: Optional[str] = None
    engine: Optional[str] = None
    color: Optional[str] = None
    body_type: Optional[str] = None
    first_registration_date: Optional[str] = None
    first_registration_country: Optional[SadcCountry] = None
    import_history: Optional[List[ImportRecord]] = None
    status: str


# Fraud Assessment
class FraudFlag(BaseModel):
    type: FraudFlagType
    confidence: float = Field(ge=0, le=1)
    evidence: List[str] = []
    explanation: str


class FraudAssessment(BaseModel):
    risk_level: RiskLevel
    risk_score: float = Field(ge=0, le=1)
    flags: List[FraudFlag] = []
    model_version: str
    assessed_at: str = Field(default_factory=lambda: datetime.utcnow().isoformat())


# Appraisal
class AppraisalDriver(BaseModel):
    factor: ValueDriver
    impact_thebe: int
    direction: Literal["POSITIVE", "NEGATIVE"]
    description: str


class AppraisalAssessment(BaseModel):
    value_range: Dict[str, Any]  # {min, max, currency}
    confidence: float = Field(ge=0, le=1)
    drivers: List[AppraisalDriver] = []
    blind_spots: List[str] = []
    narrative: str
    model_version: str
    assessed_at: str = Field(default_factory=lambda: datetime.utcnow().isoformat())


# OCR
class OcrExtraction(BaseModel):
    extracted: Dict[str, Any]
    confidence: float = Field(ge=0, le=1)
    model_version: str


# Request/Response Models
class AssessFraudRequest(BaseModel):
    vin: str
    events: List[VehicleEvent]
    vehicle: Vehicle


class AssessAppraisalRequest(BaseModel):
    vin: str
    events: List[VehicleEvent]
    vehicle: Vehicle
    market_context: Optional[Dict[str, Any]] = None


class ExtractOcrRequest(BaseModel):
    document_url: str
    document_type: Literal[
        "INVOICE", "INSPECTION_REPORT", "REGISTRATION_CERTIFICATE",
        "INSURANCE_CLAIM", "POLICE_REPORT", "CUSTOMS_CLEARANCE",
        "BLUE_BOOK", "OMANG"
    ]


class HealthCheck(BaseModel):
    status: Literal["ok", "degraded", "down"]
    timestamp: str
    services: Dict[str, str]
    version: str