/**
 * AutoArchives Shared Constants
 * Single source of truth for enums, codes, and fixed values used across packages.
 */

/** ISO 3166-1 alpha-2 country codes for SADC region */
export const SADC_COUNTRIES = [
  'BW', // Botswana
  'ZA', // South Africa
  'NA', // Namibia
  'ZM', // Zambia
  'ZW', // Zimbabwe
  'MZ', // Mozambique
  'MW', // Malawi
  'LS', // Lesotho
  'SZ', // Eswatini
  'MU', // Mauritius
  'SC', // Seychelles
  'KM', // Comoros
  'AO', // Angola
  'CD', // DRC
  'TZ', // Tanzania
] as const;

export type SadcCountry = (typeof SADC_COUNTRIES)[number];

/** User roles in the system */
export const USER_ROLES = [
  'BUYER',
  'OWNER',
  'INSURER',
  'MECHANIC',
  'ADMIN',
] as const;

export type UserRole = (typeof USER_ROLES)[number];

/** Partner types for secret-code authentication */
export const PARTNER_TYPES = [
  'INSURER',
  'GARAGE',
  'DEALERSHIP',
  'GOVT',
] as const;

export type PartnerType = (typeof PARTNER_TYPES)[number];

/** Vehicle event types that can be recorded in the ledger */
export const EVENT_TYPES = [
  'SERVICE',
  'ACCIDENT',
  'TRANSFER',
  'INSPECTION',
  'CLAIM',
  'IMPORT',
  'THEFT_FLAG',
  'VERIFICATION',
] as const;

export type EventType = (typeof EVENT_TYPES)[number];

/** Report verdicts for buyer-facing reports */
export const VERDICTS = [
  'VERIFIED',
  'REVIEW_RECOMMENDED',
  'HIGH_RISK',
] as const;

export type Verdict = (typeof VERDICTS)[number];

/** Verification status for admin-verified events */
export const VERIFICATION_STATUS = [
  'PENDING',
  'GOLD_VERIFIED',
  'REJECTED',
  'FAKE',
] as const;

export type VerificationStatus = (typeof VERIFICATION_STATUS)[number];

/** Vehicle status in the registry */
export const VEHICLE_STATUS = [
  'ACTIVE',
  'STOLEN',
  'SCRAPPED',
  'EXPORTED',
  'UNKNOWN',
] as const;

export type VehicleStatus = (typeof VEHICLE_STATUS)[number];

/** Payment methods supported */
export const PAYMENT_METHODS = [
  'ORANGE_MONEY',
  'MYZAKA',
  'CARD',
] as const;

export type PaymentMethod = (typeof PAYMENT_METHODS)[number];

/** Payment status */
export const PAYMENT_STATUS = [
  'PENDING',
  'COMPLETED',
  'FAILED',
  'REFUNDED',
  'EXPIRED',
] as const;

export type PaymentStatus = (typeof PAYMENT_STATUS)[number];

/** AI risk levels */
export const RISK_LEVELS = [
  'LOW',
  'MEDIUM',
  'HIGH',
] as const;

export type RiskLevel = (typeof RISK_LEVELS)[number];

/** AI fraud flag types */
export const FRAUD_FLAG_TYPES = [
  'ODOMETER_ROLLBACK',
  'OWNERSHIP_CHURN',
  'CLAIM_PATTERN',
  'IMPORT_MISMATCH',
  'CONFLICTING_RECORDS',
  'MILEAGE_FLATLINE',
  'IMPOSSIBLE_MILEAGE_JUMP',
] as const;

export type FraudFlagType = (typeof FRAUD_FLAG_TYPES)[number];

/** Appraisal value drivers */
export const VALUE_DRIVERS = [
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
] as const;

export type ValueDriver = (typeof VALUE_DRIVERS)[number];

/** Document types for OCR extraction */
export const DOCUMENT_TYPES = [
  'INVOICE',
  'INSPECTION_REPORT',
  'REGISTRATION_CERTIFICATE',
  'INSURANCE_CLAIM',
  'POLICE_REPORT',
  'CUSTOMS_CLEARANCE',
  'BLUE_BOOK',
  'OMANG',
] as const;

export type DocumentType = (typeof DOCUMENT_TYPES)[number];

/** Currency */
export const CURRENCY = 'BWP' as const;

/** Pagination defaults */
export const PAGINATION_DEFAULTS = {
  page: 1,
  limit: 20,
  maxLimit: 100,
} as const;

/** Report price in BWP (thebe) - P49 = 4900 thebe */
export const REPORT_PRICE_THEBE = 4900;

/** Ledger constants */
export const LEDGER = {
  HASH_ALGORITHM: 'SHA-256',
  GENESIS_PREV_HASH: '0'.repeat(64),
  BATCH_ANCHOR_INTERVAL: 100, // events per batch anchor
} as const;

/** API versioning */
export const API_VERSION = 'v1' as const;
export const API_PREFIX = `/api/${API_VERSION}` as const;