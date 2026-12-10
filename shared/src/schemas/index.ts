/**
 * AutoArchives Shared Zod Schemas
 * Single source of truth for validation - used by frontend, backend, and AI service contracts.
 */

import { z } from 'zod';

// Re-export constants as Zod enums for validation
export const SadcCountrySchema = z.enum([
  'BW', 'ZA', 'NA', 'ZM', 'ZW', 'MZ', 'MW', 'LS', 'SZ', 'MU', 'SC', 'KM', 'AO', 'CD', 'TZ',
]);

export const UserRoleSchema = z.enum(['BUYER', 'OWNER', 'INSURER', 'MECHANIC', 'ADMIN']);
export const PartnerTypeSchema = z.enum(['INSURER', 'GARAGE', 'DEALERSHIP', 'GOVT']);
export const EventTypeSchema = z.enum([
  'SERVICE', 'ACCIDENT', 'TRANSFER', 'INSPECTION', 'CLAIM', 'IMPORT', 'THEFT_FLAG', 'VERIFICATION',
]);
export const VerdictSchema = z.enum(['VERIFIED', 'REVIEW_RECOMMENDED', 'HIGH_RISK']);
export const VerificationStatusSchema = z.enum(['PENDING', 'GOLD_VERIFIED', 'REJECTED', 'FAKE']);
export const VehicleStatusSchema = z.enum(['ACTIVE', 'STOLEN', 'SCRAPPED', 'EXPORTED', 'UNKNOWN']);
export const PaymentMethodSchema = z.enum(['ORANGE_MONEY', 'MYZAKA', 'CARD']);
export const PaymentStatusSchema = z.enum(['PENDING', 'COMPLETED', 'FAILED', 'REFUNDED', 'EXPIRED']);
export const RiskLevelSchema = z.enum(['LOW', 'MEDIUM', 'HIGH']);
export const FraudFlagTypeSchema = z.enum([
  'ODOMETER_ROLLBACK',
  'OWNERSHIP_CHURN',
  'CLAIM_PATTERN',
  'IMPORT_MISMATCH',
  'CONFLICTING_RECORDS',
  'MILEAGE_FLATLINE',
  'IMPOSSIBLE_MILEAGE_JUMP',
]);
export const ValueDriverSchema = z.enum([
  'verified_dealer_service',
  'independent_service',
  'single_owner',
  'low_mileage_for_age',
  'high_mileage_for_age',
  'minor_accident_repaired',
  'major_accident_repaired',
  'structural_damage',
  'theft_recovery',
  'imported_vehicle',
  'missing_history_gap',
  'consistent_mileage',
  'inconsistent_mileage',
  'multiple_claims',
  'verified_inspection',
]);
export const DocumentTypeSchema = z.enum([
  'INVOICE',
  'INSPECTION_REPORT',
  'REGISTRATION_CERTIFICATE',
  'INSURANCE_CLAIM',
  'POLICE_REPORT',
  'CUSTOMS_CLEARANCE',
  'BLUE_BOOK',
  'OMANG',
]);

// Base schemas
export const UuidSchema = z.string().uuid();
export const IsoDateSchema = z.string().datetime({ offset: true });
export const IsoDateOnlySchema = z.string().regex(/^\d{4}-\d{2}-\d{2}$/);
export const VinSchema = z.string().length(17).regex(/^[A-HJ-NPR-Z0-9]{17}$/i);
export const ThebeSchema = z.number().int().nonnegative(); // Amounts in thebe (1 BWP = 100 thebe)
export const HashSchema = z.string().length(64).regex(/^[a-f0-9]{64}$/i);
export const EmailSchema = z.string().email();
export const PhoneSchema = z.string().regex(/^\+?[0-9\s\-]{8,20}$/);

// Pagination
export const PaginationQuerySchema = z.object({
  page: z.coerce.number().int().positive().default(1),
  limit: z.coerce.number().int().positive().max(100).default(20),
});
export type PaginationQuery = z.infer<typeof PaginationQuerySchema>;

export const PaginatedResponseSchema = <T extends z.ZodTypeAny>(itemSchema: T) =>
  z.object({
    data: z.array(itemSchema),
    pagination: z.object({
      page: z.number().int().positive(),
      limit: z.number().int().positive(),
      total: z.number().int().nonnegative(),
      totalPages: z.number().int().nonnegative(),
    }),
  });

// Vehicle
export const ImportRecordSchema = z.object({
  date: IsoDateOnlySchema,
  port: z.string().min(1).max(100),
  clearanceCert: z.string().optional(),
  country: SadcCountrySchema,
  customsValue: ThebeSchema.optional(),
});

export const VehicleSchema = z.object({
  id: UuidSchema,
  vin: VinSchema,
  make: z.string().min(1).max(50),
  model: z.string().min(1).max(50),
  year: z.number().int().min(1900).max(new Date().getFullYear() + 1),
  trim: z.string().max(50).optional(),
  engine: z.string().max(50).optional(),
  color: z.string().max(30).optional(),
  bodyType: z.string().max(30).optional(),
  firstRegistrationDate: IsoDateOnlySchema.optional(),
  firstRegistrationCountry: SadcCountrySchema.optional(),
  importHistory: z.array(ImportRecordSchema).optional(),
  status: VehicleStatusSchema,
  createdAt: IsoDateSchema,
  updatedAt: IsoDateSchema,
});
export type Vehicle = z.infer<typeof VehicleSchema>;

export const CreateVehicleSchema = VehicleSchema.omit({ id: true, createdAt: true, updatedAt: true });
export type CreateVehicle = z.infer<typeof CreateVehicleSchema>;

// User
export const UserSchema = z.object({
  id: UuidSchema,
  email: EmailSchema,
  phone: PhoneSchema.optional(),
  omangHash: HashSchema.optional(),
  role: UserRoleSchema,
  verified: z.boolean(),
  lastLoginAt: IsoDateSchema.optional(),
  createdAt: IsoDateSchema,
  updatedAt: IsoDateSchema,
});
export type User = z.infer<typeof UserSchema>;

// Partner
export const PartnerSchema = z.object({
  id: UuidSchema,
  name: z.string().min(1).max(100),
  type: PartnerTypeSchema,
  secretCodeHash: HashSchema,
  contactEmail: EmailSchema,
  contactPhone: PhoneSchema.optional(),
  status: z.enum(['ACTIVE', 'SUSPENDED', 'REVOKED']),
  verifiedByAdminId: UuidSchema.optional(),
  createdAt: IsoDateSchema,
  updatedAt: IsoDateSchema,
});
export type Partner = z.infer<typeof PartnerSchema>;

export const CreatePartnerSchema = PartnerSchema.omit({ id: true, createdAt: true, updatedAt: true, secretCodeHash: true })
  .extend({ secretCode: z.string().min(8).max(64) });
export type CreatePartner = z.infer<typeof CreatePartnerSchema>;

// Event Actor
export const EventActorSchema = z.object({
  role: z.union([UserRoleSchema, PartnerTypeSchema]),
  userId: UuidSchema.optional(),
  partnerId: UuidSchema.optional(),
  verifiedByAdminId: UuidSchema.optional(),
});
export type EventActor = z.infer<typeof EventActorSchema>;

// Event Payloads
export const ServicePayloadSchema = z.object({
  date: IsoDateOnlySchema,
  mileage: z.number().int().nonnegative(),
  description: z.string().min(1).max(1000),
  parts: z.array(z.string().max(100)).optional(),
  labourHours: z.number().positive().optional(),
  cost: ThebeSchema.optional(),
  photos: z.array(z.string().url()).max(10),
  documents: z.array(z.string().url()).max(10),
  garageId: UuidSchema.optional(),
  garageName: z.string().max(100).optional(),
  country: SadcCountrySchema,
});

export const AccidentPayloadSchema = z.object({
  date: IsoDateOnlySchema,
  description: z.string().min(1).max(1000),
  damageAmount: ThebeSchema.optional(),
  photos: z.array(z.string().url()).max(10),
  documents: z.array(z.string().url()).max(10),
  location: z.string().max(200).optional(),
  policeReportNumber: z.string().max(50).optional(),
  country: SadcCountrySchema,
});

export const TransferPayloadSchema = z.object({
  date: IsoDateOnlySchema,
  fromOwnerId: UuidSchema.optional(),
  toOwnerId: UuidSchema.optional(),
  fromPartnerId: UuidSchema.optional(),
  toPartnerId: UuidSchema.optional(),
  salePrice: ThebeSchema.optional(),
  documents: z.array(z.string().url()).max(10),
  country: SadcCountrySchema,
});

export const InspectionPayloadSchema = z.object({
  date: IsoDateOnlySchema,
  mileage: z.number().int().nonnegative(),
  result: z.enum(['PASS', 'FAIL', 'CONDITIONAL']),
  notes: z.string().max(1000).optional(),
  photos: z.array(z.string().url()).max(10),
  documents: z.array(z.string().url()).max(10),
  inspectorId: UuidSchema.optional(),
  inspectionCenter: z.string().max(100).optional(),
  country: SadcCountrySchema,
});

export const ClaimPayloadSchema = z.object({
  date: IsoDateOnlySchema,
  claimNumber: z.string().min(1).max(50),
  damageAmount: ThebeSchema,
  description: z.string().min(1).max(1000),
  photos: z.array(z.string().url()).max(10),
  documents: z.array(z.string().url()).max(10),
  insurerId: UuidSchema,
  status: z.enum(['SUBMITTED', 'ASSESSED', 'PAID', 'DENIED']),
  country: SadcCountrySchema,
});

export const ImportPayloadSchema = z.object({
  date: IsoDateOnlySchema,
  port: z.string().min(1).max(100),
  clearanceCert: z.string().min(1).max(100),
  customsValue: ThebeSchema,
  originCountry: SadcCountrySchema,
  destinationCountry: SadcCountrySchema,
  documents: z.array(z.string().url()).max(10),
});

export const TheftFlagPayloadSchema = z.object({
  date: IsoDateOnlySchema,
  policeReportNumber: z.string().min(1).max(50),
  status: z.enum(['STOLEN', 'RECOVERED', 'SCRAPPED']),
  documents: z.array(z.string().url()).max(10),
  country: SadcCountrySchema,
});

export const VerificationPayloadSchema = z.object({
  originalEventId: UuidSchema,
  verdict: VerificationStatusSchema,
  notes: z.string().max(1000).optional(),
  adminId: UuidSchema,
});

export const EventPayloadSchema = z.discriminatedUnion('eventType', [
  ServicePayloadSchema.extend({ eventType: z.literal('SERVICE') }),
  AccidentPayloadSchema.extend({ eventType: z.literal('ACCIDENT') }),
  TransferPayloadSchema.extend({ eventType: z.literal('TRANSFER') }),
  InspectionPayloadSchema.extend({ eventType: z.literal('INSPECTION') }),
  ClaimPayloadSchema.extend({ eventType: z.literal('CLAIM') }),
  ImportPayloadSchema.extend({ eventType: z.literal('IMPORT') }),
  TheftFlagPayloadSchema.extend({ eventType: z.literal('THEFT_FLAG') }),
  VerificationPayloadSchema.extend({ eventType: z.literal('VERIFICATION') }),
]);
export type EventPayload = z.infer<typeof EventPayloadSchema>;

// Vehicle Event (Ledger Record)
export const VehicleEventSchema = z.object({
  id: UuidSchema,
  vin: VinSchema,
  eventType: EventTypeSchema,
  actor: EventActorSchema,
  payload: EventPayloadSchema,
  prevHash: HashSchema,
  currentHash: HashSchema,
  batchAnchorHash: HashSchema.optional(),
  verifiedByAdminId: UuidSchema.optional(),
  verificationStatus: VerificationStatusSchema,
  verificationNotes: z.string().max(1000).optional(),
  createdAt: IsoDateSchema,
  updatedAt: IsoDateSchema,
});
export type VehicleEvent = z.infer<typeof VehicleEventSchema>;

export const CreateVehicleEventSchema = VehicleEventSchema.omit({
  id: true,
  currentHash: true,
  batchAnchorHash: true,
  verifiedByAdminId: true,
  verificationStatus: true,
  verificationNotes: true,
  createdAt: true,
  updatedAt: true,
});
export type CreateVehicleEvent = z.infer<typeof CreateVehicleEventSchema>;

// Payment
export const PaymentSchema = z.object({
  id: UuidSchema,
  userId: UuidSchema,
  vin: VinSchema,
  amount: ThebeSchema,
  method: PaymentMethodSchema,
  status: PaymentStatusSchema,
  providerRef: z.string().max(100).optional(),
  webhookData: z.record(z.unknown()).optional(),
  completedAt: IsoDateSchema.optional(),
  createdAt: IsoDateSchema,
  updatedAt: IsoDateSchema,
});
export type Payment = z.infer<typeof PaymentSchema>;

export const InitiatePaymentSchema = z.object({
  vin: VinSchema,
  method: PaymentMethodSchema,
  userId: UuidSchema.optional(), // For logged-in users
});
export type InitiatePayment = z.infer<typeof InitiatePaymentSchema>;

// Report
export const ReportFlagSchema = z.object({
  type: z.union([FraudFlagTypeSchema, z.literal('DATA_GAP'), z.literal('UNVERIFIED_EVENT')]),
  severity: z.enum(['INFO', 'WARNING', 'CRITICAL']),
  message: z.string().min(1).max(500),
  evidence: z.array(UuidSchema).optional(),
});

export const AppraisalDriverSchema = z.object({
  factor: ValueDriverSchema,
  impactThebe: z.number().int(), // Can be negative
  direction: z.enum(['POSITIVE', 'NEGATIVE']),
  description: z.string().min(1).max(200),
});

export const AppraisalSummarySchema = z.object({
  valueRange: z.object({
    min: ThebeSchema,
    max: ThebeSchema,
    currency: z.literal('BWP'),
  }),
  confidence: z.number().min(0).max(1),
  drivers: z.array(AppraisalDriverSchema),
  blindSpots: z.array(z.string()),
  narrative: z.string().min(1).max(2000),
  modelVersion: z.string().min(1).max(50),
});

export const ReportSummarySchema = z.object({
  vehicle: VehicleSchema,
  eventCount: z.number().int().nonnegative(),
  ownershipCount: z.number().int().nonnegative(),
  lastMileage: z.number().int().nonnegative().optional(),
  lastServiceDate: IsoDateOnlySchema.optional(),
  accidentCount: z.number().int().nonnegative(),
  claimCount: z.number().int().nonnegative(),
  theftFlagged: z.boolean(),
  importCount: z.number().int().nonnegative(),
  flags: z.array(ReportFlagSchema),
  appraisal: AppraisalSummarySchema.optional(),
});

export const ReportSchema = z.object({
  id: UuidSchema,
  vin: VinSchema,
  paymentId: UuidSchema,
  verdict: VerdictSchema,
  summary: ReportSummarySchema,
  pdfUrl: z.string().url().optional(),
  expiresAt: IsoDateSchema,
  createdAt: IsoDateSchema,
  updatedAt: IsoDateSchema,
});
export type Report = z.infer<typeof ReportSchema>;

// AI Service Contracts
export const FraudFlagSchema = z.object({
  type: FraudFlagTypeSchema,
  confidence: z.number().min(0).max(1),
  evidence: z.array(UuidSchema),
  explanation: z.string().min(1).max(500),
});

export const FraudAssessmentSchema = z.object({
  riskLevel: RiskLevelSchema,
  riskScore: z.number().min(0).max(1),
  flags: z.array(FraudFlagSchema),
  modelVersion: z.string().min(1).max(50),
  assessedAt: IsoDateSchema,
});
export type FraudAssessment = z.infer<typeof FraudAssessmentSchema>;

export const AppraisalAssessmentSchema = z.object({
  valueRange: z.object({
    min: ThebeSchema,
    max: ThebeSchema,
    currency: z.literal('BWP'),
  }),
  confidence: z.number().min(0).max(1),
  drivers: z.array(AppraisalDriverSchema),
  blindSpots: z.array(z.string()),
  narrative: z.string().min(1).max(2000),
  modelVersion: z.string().min(1).max(50),
  assessedAt: IsoDateSchema,
});
export type AppraisalAssessment = z.infer<typeof AppraisalAssessmentSchema>;

export const OcrExtractionSchema = z.object({
  extracted: z.object({
    vin: VinSchema.optional(),
    date: IsoDateOnlySchema.optional(),
    mileage: z.number().int().nonnegative().optional(),
    parts: z.array(z.string()).optional(),
    labourHours: z.number().positive().optional(),
    garageName: z.string().optional(),
    garageStampDetected: z.boolean().optional(),
  }).passthrough(),
  confidence: z.number().min(0).max(1),
  modelVersion: z.string().min(1).max(50),
});
export type OcrExtraction = z.infer<typeof OcrExtractionSchema>;

// API Request/Response
export const ApiErrorSchema = z.object({
  code: z.string().min(1).max(50),
  message: z.string().min(1).max(500),
  details: z.record(z.unknown()).optional(),
  requestId: UuidSchema,
});
export type ApiError = z.infer<typeof ApiErrorSchema>;

export const HealthCheckSchema = z.object({
  status: z.enum(['ok', 'degraded', 'down']),
  timestamp: IsoDateSchema,
  services: z.object({
    database: z.enum(['connected', 'disconnected']),
    ledger: z.enum(['verified', 'unverified']),
    ai: z.enum(['loaded', 'loading', 'error']).optional(),
    storage: z.enum(['available', 'unavailable']).optional(),
  }),
  version: z.string(),
});
export type HealthCheck = z.infer<typeof HealthCheckSchema>;

// VIN Lookup Request
export const VinLookupQuerySchema = z.object({
  vin: VinSchema,
  plate: z.string().max(20).optional(),
});
export type VinLookupQuery = z.infer<typeof VinLookupQuerySchema>;

// Owner Claim Request
export const OwnerClaimSchema = z.object({
  vin: VinSchema,
  omangNumber: z.string().min(1).max(20), // Will be hashed server-side
  blueBookNumber: z.string().min(1).max(50).optional(),
  documents: z.array(z.string().url()).max(5), // Photos of Omang/Blue Book
});
export type OwnerClaim = z.infer<typeof OwnerClaimSchema>;

// Secret Code Auth (Partner Forms)
export const SecretCodeAuthSchema = z.object({
  secretCode: z.string().min(8).max(64),
  vin: VinSchema,
});
export type SecretCodeAuth = z.infer<typeof SecretCodeAuthSchema>;

// Admin Verification
export const AdminVerifySchema = z.object({
  eventId: UuidSchema,
  verdict: VerificationStatusSchema,
  notes: z.string().max(1000).optional(),
});
export type AdminVerify = z.infer<typeof AdminVerifySchema>;

// AI Service Requests
export const AssessFraudRequestSchema = z.object({
  vin: VinSchema,
  events: z.array(VehicleEventSchema),
  vehicle: VehicleSchema,
});
export type AssessFraudRequest = z.infer<typeof AssessFraudRequestSchema>;

export const AssessAppraisalRequestSchema = z.object({
  vin: VinSchema,
  events: z.array(VehicleEventSchema),
  vehicle: VehicleSchema,
  marketContext: z.object({
    country: SadcCountrySchema,
    region: z.string().max(100).optional(),
  }).optional(),
});
export type AssessAppraisalRequest = z.infer<typeof AssessAppraisalRequestSchema>;

export const ExtractOcrRequestSchema = z.object({
  documentUrl: z.string().url(),
  documentType: DocumentTypeSchema,
});
export type ExtractOcrRequest = z.infer<typeof ExtractOcrRequestSchema>;