/**
 * AutoArchives Shared TypeScript Types
 * Core domain types used across frontend, backend, and AI service.
 */
import type { SadcCountry, UserRole, PartnerType, EventType, Verdict, VerificationStatus, VehicleStatus, PaymentMethod, PaymentStatus, RiskLevel, FraudFlagType, ValueDriver } from '../constants';
/** Base entity with common fields */
export interface BaseEntity {
    id: string;
    createdAt: string;
    updatedAt: string;
}
/** Vehicle - core entity */
export interface Vehicle extends BaseEntity {
    vin: string;
    make: string;
    model: string;
    year: number;
    trim?: string;
    engine?: string;
    color?: string;
    bodyType?: string;
    firstRegistrationDate?: string;
    firstRegistrationCountry?: SadcCountry;
    importHistory?: ImportRecord[];
    status: VehicleStatus;
}
/** Import/customs record for cross-border vehicles */
export interface ImportRecord {
    date: string;
    port: string;
    clearanceCert?: string;
    country: SadcCountry;
    customsValue?: number;
}
/** User - buyers, owners, admins */
export interface User extends BaseEntity {
    email: string;
    phone?: string;
    omangHash?: string;
    role: UserRole;
    verified: boolean;
    lastLoginAt?: string;
}
/** Partner - insurers, garages, dealerships, govt */
export interface Partner extends BaseEntity {
    name: string;
    type: PartnerType;
    secretCodeHash: string;
    contactEmail: string;
    contactPhone?: string;
    status: 'ACTIVE' | 'SUSPENDED' | 'REVOKED';
    verifiedByAdminId?: string;
}
/** Vehicle Event - the core ledger record */
export interface VehicleEvent extends BaseEntity {
    vin: string;
    eventType: EventType;
    actor: EventActor;
    payload: EventPayload;
    prevHash: string;
    currentHash: string;
    batchAnchorHash?: string;
    verifiedByAdminId?: string;
    verificationStatus: VerificationStatus;
    verificationNotes?: string;
}
/** Actor who created the event */
export interface EventActor {
    role: UserRole | PartnerType;
    userId?: string;
    partnerId?: string;
    verifiedByAdminId?: string;
}
/** Event payload - structure varies by eventType */
export type EventPayload = ServicePayload | AccidentPayload | TransferPayload | InspectionPayload | ClaimPayload | ImportPayload | TheftFlagPayload | VerificationPayload;
/** Service event payload */
export interface ServicePayload {
    date: string;
    mileage: number;
    description: string;
    parts?: string[];
    labourHours?: number;
    cost?: number;
    photos: string[];
    documents: string[];
    garageId?: string;
    garageName?: string;
    country: SadcCountry;
}
/** Accident event payload */
export interface AccidentPayload {
    date: string;
    description: string;
    damageAmount?: number;
    photos: string[];
    documents: string[];
    location?: string;
    policeReportNumber?: string;
    country: SadcCountry;
}
/** Ownership transfer payload */
export interface TransferPayload {
    date: string;
    fromOwnerId?: string;
    toOwnerId?: string;
    fromPartnerId?: string;
    toPartnerId?: string;
    salePrice?: number;
    documents: string[];
    country: SadcCountry;
}
/** Inspection payload */
export interface InspectionPayload {
    date: string;
    mileage: number;
    result: 'PASS' | 'FAIL' | 'CONDITIONAL';
    notes?: string;
    photos: string[];
    documents: string[];
    inspectorId?: string;
    inspectionCenter?: string;
    country: SadcCountry;
}
/** Insurance claim payload */
export interface ClaimPayload {
    date: string;
    claimNumber: string;
    damageAmount: number;
    description: string;
    photos: string[];
    documents: string[];
    insurerId: string;
    status: 'SUBMITTED' | 'ASSESSED' | 'PAID' | 'DENIED';
    country: SadcCountry;
}
/** Import event payload */
export interface ImportPayload {
    date: string;
    port: string;
    clearanceCert: string;
    customsValue: number;
    originCountry: SadcCountry;
    destinationCountry: SadcCountry;
    documents: string[];
}
/** Theft flag payload */
export interface TheftFlagPayload {
    date: string;
    policeReportNumber: string;
    status: 'STOLEN' | 'RECOVERED' | 'SCRAPPED';
    documents: string[];
    country: SadcCountry;
}
/** Admin verification payload */
export interface VerificationPayload {
    originalEventId: string;
    verdict: VerificationStatus;
    notes?: string;
    adminId: string;
}
/** Payment record */
export interface Payment extends BaseEntity {
    userId: string;
    vin: string;
    amount: number;
    method: PaymentMethod;
    status: PaymentStatus;
    providerRef?: string;
    webhookData?: Record<string, unknown>;
    completedAt?: string;
}
/** Buyer report - generated after payment */
export interface Report extends BaseEntity {
    vin: string;
    paymentId: string;
    verdict: Verdict;
    summary: ReportSummary;
    pdfUrl?: string;
    expiresAt: string;
}
/** Report summary shown to buyer */
export interface ReportSummary {
    vehicle: Vehicle;
    eventCount: number;
    ownershipCount: number;
    lastMileage?: number;
    lastServiceDate?: string;
    accidentCount: number;
    claimCount: number;
    theftFlagged: boolean;
    importCount: number;
    flags: ReportFlag[];
    appraisal?: AppraisalSummary;
}
/** Flag shown in report */
export interface ReportFlag {
    type: FraudFlagType | 'DATA_GAP' | 'UNVERIFIED_EVENT';
    severity: 'INFO' | 'WARNING' | 'CRITICAL';
    message: string;
    evidence?: string[];
}
/** Appraisal summary for report */
export interface AppraisalSummary {
    valueRange: {
        min: number;
        max: number;
        currency: string;
    };
    confidence: number;
    drivers: AppraisalDriver[];
    blindSpots: string[];
    narrative: string;
    modelVersion: string;
}
/** Single value driver */
export interface AppraisalDriver {
    factor: ValueDriver;
    impactThebe: number;
    direction: 'POSITIVE' | 'NEGATIVE';
    description: string;
}
/** AI Fraud Assessment Response */
export interface FraudAssessment {
    riskLevel: RiskLevel;
    riskScore: number;
    flags: FraudFlag[];
    modelVersion: string;
    assessedAt: string;
}
/** Individual fraud flag */
export interface FraudFlag {
    type: FraudFlagType;
    confidence: number;
    evidence: string[];
    explanation: string;
}
/** AI Appraisal Assessment Response */
export interface AppraisalAssessment {
    valueRange: {
        min: number;
        max: number;
        currency: string;
    };
    confidence: number;
    drivers: AppraisalDriver[];
    blindSpots: string[];
    narrative: string;
    modelVersion: string;
    assessedAt: string;
}
/** OCR Extraction Response */
export interface OcrExtraction {
    extracted: {
        vin?: string;
        date?: string;
        mileage?: number;
        parts?: string[];
        labourHours?: number;
        garageName?: string;
        garageStampDetected?: boolean;
        [key: string]: unknown;
    };
    confidence: number;
    modelVersion: string;
}
/** API Error Response */
export interface ApiError {
    code: string;
    message: string;
    details?: Record<string, unknown>;
    requestId: string;
}
/** Paginated Response */
export interface PaginatedResponse<T> {
    data: T[];
    pagination: {
        page: number;
        limit: number;
        total: number;
        totalPages: number;
    };
}
/** Health Check Response */
export interface HealthCheck {
    status: 'ok' | 'degraded' | 'down';
    timestamp: string;
    services: {
        database: 'connected' | 'disconnected';
        ledger: 'verified' | 'unverified';
        ai?: 'loaded' | 'loading' | 'error';
        storage?: 'available' | 'unavailable';
    };
    version: string;
}
//# sourceMappingURL=index.d.ts.map