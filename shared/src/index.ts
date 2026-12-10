/**
 * AutoArchives Shared Package
 * Main entry point - re-exports all public APIs
 */

// Constants
export * from './constants';

// Types
export * from './types';

// Schemas (Zod) - only export schema validators, not inferred types
export {
  // Schema validators
  SadcCountrySchema,
  UserRoleSchema,
  PartnerTypeSchema,
  EventTypeSchema,
  VerdictSchema,
  VerificationStatusSchema,
  VehicleStatusSchema,
  PaymentMethodSchema,
  PaymentStatusSchema,
  RiskLevelSchema,
  FraudFlagTypeSchema,
  ValueDriverSchema,
  DocumentTypeSchema,
  // Base schemas
  UuidSchema,
  IsoDateSchema,
  IsoDateOnlySchema,
  VinSchema,
  ThebeSchema,
  HashSchema,
  EmailSchema,
  PhoneSchema,
  // Pagination
  PaginationQuerySchema,
  PaginatedResponseSchema,
  // Vehicles
  VehicleSchema,
  CreateVehicleSchema,
  ImportRecordSchema,
  // Users/Partners
  UserSchema,
  PartnerSchema,
  CreatePartnerSchema,
  // Events
  EventActorSchema,
  ServicePayloadSchema,
  AccidentPayloadSchema,
  TransferPayloadSchema,
  InspectionPayloadSchema,
  ClaimPayloadSchema,
  ImportPayloadSchema,
  TheftFlagPayloadSchema,
  VerificationPayloadSchema,
  EventPayloadSchema,
  VehicleEventSchema,
  CreateVehicleEventSchema,
  // Payments/Reports
  PaymentSchema,
  InitiatePaymentSchema,
  ReportSchema,
  ReportSummarySchema,
  ReportFlagSchema,
  AppraisalSummarySchema,
  AppraisalDriverSchema,
  // AI Service
  FraudFlagSchema,
  FraudAssessmentSchema,
  AppraisalAssessmentSchema,
  OcrExtractionSchema,
  // API
  ApiErrorSchema,
  HealthCheckSchema,
  VinLookupQuerySchema,
  OwnerClaimSchema,
  SecretCodeAuthSchema,
  AdminVerifySchema,
  AssessFraudRequestSchema,
  AssessAppraisalRequestSchema,
  ExtractOcrRequestSchema,
} from './schemas';

// Utilities
export * from './utils';