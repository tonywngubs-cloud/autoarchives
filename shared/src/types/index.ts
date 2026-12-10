/**
 * AutoArchives Shared TypeScript Types
 * Core domain types used across frontend, backend, and AI service.
 */

import type {
  SadcCountry,
  UserRole,
  PartnerType,
  EventType,
  Verdict,
  VerificationStatus,
  VehicleStatus,
  PaymentMethod,
  PaymentStatus,
  RiskLevel,
  FraudFlagType,
  ValueDriver,
} from '../constants';

/** Base entity with common fields */
export interface BaseEntity {
  id: string; // UUID v4
  createdAt: string; // ISO 8601
  updatedAt: string; // ISO 8601
}

/** Vehicle - core entity */
export interface Vehicle extends BaseEntity {
  vin: string; // 17-char VIN
  make: string;
  model: string;
  year: number;
  trim?: string;
  engine?: string;
  color?: string;
  bodyType?: string;
  firstRegistrationDate?: string; // ISO date
  firstRegistrationCountry?: SadcCountry;
  importHistory?: ImportRecord[];
  status: VehicleStatus;
}

/** Import/customs record for cross-border vehicles */
export interface ImportRecord {
  date: string; // ISO date
  port: string;
  clearanceCert?: string;
  country: SadcCountry;
  customsValue?: number; // in thebe
}

/** User - buyers, owners, admins */
export interface User extends BaseEntity {
  email: string;
  phone?: string;
  omangHash?: string; // Hashed Omang for verification
  role: UserRole;
  verified: boolean;
  lastLoginAt?: string;
}

/** Partner - insurers, garages, dealerships, govt */
export interface Partner extends BaseEntity {
  name: string;
  type: PartnerType;
  secretCodeHash: string; // For form authentication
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
  prevHash: string; // SHA-256 hex
  currentHash: string; // SHA-256 hex
  batchAnchorHash?: string; // Merkle root hash when batched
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
export type EventPayload =
  | ServicePayload
  | AccidentPayload
  | TransferPayload
  | InspectionPayload
  | ClaimPayload
  | ImportPayload
  | TheftFlagPayload
  | VerificationPayload;

/** Service event payload */
export interface ServicePayload {
  date: string; // ISO date
  mileage: number;
  description: string;
  parts?: string[];
  labourHours?: number;
  cost?: number; // in thebe
  photos: string[]; // S3/IPFS URLs
  documents: string[]; // S3/IPFS URLs
  garageId?: string;
  garageName?: string;
  country: SadcCountry;
}

/** Accident event payload */
export interface AccidentPayload {
  date: string; // ISO date
  description: string;
  damageAmount?: number; // in thebe
  photos: string[];
  documents: string[];
  location?: string;
  policeReportNumber?: string;
  country: SadcCountry;
}

/** Ownership transfer payload */
export interface TransferPayload {
  date: string; // ISO date
  fromOwnerId?: string;
  toOwnerId?: string;
  fromPartnerId?: string; // If dealership
  toPartnerId?: string;
  salePrice?: number; // in thebe
  documents: string[];
  country: SadcCountry;
}

/** Inspection payload */
export interface InspectionPayload {
  date: string; // ISO date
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
  date: string; // ISO date
  claimNumber: string;
  damageAmount: number; // in thebe
  description: string;
  photos: string[];
  documents: string[];
  insurerId: string;
  status: 'SUBMITTED' | 'ASSESSED' | 'PAID' | 'DENIED';
  country: SadcCountry;
}

/** Import event payload */
export interface ImportPayload {
  date: string; // ISO date
  port: string;
  clearanceCert: string;
  customsValue: number; // in thebe
  originCountry: SadcCountry;
  destinationCountry: SadcCountry;
  documents: string[];
}

/** Theft flag payload */
export interface TheftFlagPayload {
  date: string; // ISO date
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
  amount: number; // in thebe
  method: PaymentMethod;
  status: PaymentStatus;
  providerRef?: string; // Orange Money/MyZaka transaction ID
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
  expiresAt: string; // ISO 8601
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
  evidence?: string[]; // Event IDs
}

/** Appraisal summary for report */
export interface AppraisalSummary {
  valueRange: { min: number; max: number; currency: string };
  confidence: number; // 0-1
  drivers: AppraisalDriver[];
  blindSpots: string[];
  narrative: string;
  modelVersion: string;
}

/** Single value driver */
export interface AppraisalDriver {
  factor: ValueDriver;
  impactThebe: number; // positive or negative
  direction: 'POSITIVE' | 'NEGATIVE';
  description: string;
}

/** AI Fraud Assessment Response */
export interface FraudAssessment {
  riskLevel: RiskLevel;
  riskScore: number; // 0-1
  flags: FraudFlag[];
  modelVersion: string;
  assessedAt: string;
}

/** Individual fraud flag */
export interface FraudFlag {
  type: FraudFlagType;
  confidence: number; // 0-1
  evidence: string[]; // Event IDs
  explanation: string;
}

/** AI Appraisal Assessment Response */
export interface AppraisalAssessment {
  valueRange: { min: number; max: number; currency: string };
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