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
];
/** User roles in the system */
export const USER_ROLES = [
    'BUYER',
    'OWNER',
    'INSURER',
    'MECHANIC',
    'ADMIN',
];
/** Partner types for secret-code authentication */
export const PARTNER_TYPES = [
    'INSURER',
    'GARAGE',
    'DEALERSHIP',
    'GOVT',
];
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
];
/** Report verdicts for buyer-facing reports */
export const VERDICTS = [
    'VERIFIED',
    'REVIEW_RECOMMENDED',
    'HIGH_RISK',
];
/** Verification status for admin-verified events */
export const VERIFICATION_STATUS = [
    'PENDING',
    'GOLD_VERIFIED',
    'REJECTED',
    'FAKE',
];
/** Vehicle status in the registry */
export const VEHICLE_STATUS = [
    'ACTIVE',
    'STOLEN',
    'SCRAPPED',
    'EXPORTED',
    'UNKNOWN',
];
/** Payment methods supported */
export const PAYMENT_METHODS = [
    'ORANGE_MONEY',
    'MYZAKA',
    'CARD',
];
/** Payment status */
export const PAYMENT_STATUS = [
    'PENDING',
    'COMPLETED',
    'FAILED',
    'REFUNDED',
    'EXPIRED',
];
/** AI risk levels */
export const RISK_LEVELS = [
    'LOW',
    'MEDIUM',
    'HIGH',
];
/** AI fraud flag types */
export const FRAUD_FLAG_TYPES = [
    'ODOMETER_ROLLBACK',
    'OWNERSHIP_CHURN',
    'CLAIM_PATTERN',
    'IMPORT_MISMATCH',
    'CONFLICTING_RECORDS',
    'MILEAGE_FLATLINE',
    'IMPOSSIBLE_MILEAGE_JUMP',
];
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
];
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
];
/** Currency */
export const CURRENCY = 'BWP';
/** Pagination defaults */
export const PAGINATION_DEFAULTS = {
    page: 1,
    limit: 20,
    maxLimit: 100,
};
/** Report price in BWP (thebe) - P49 = 4900 thebe */
export const REPORT_PRICE_THEBE = 4900;
/** Ledger constants */
export const LEDGER = {
    HASH_ALGORITHM: 'SHA-256',
    GENESIS_PREV_HASH: '0'.repeat(64),
    BATCH_ANCHOR_INTERVAL: 100, // events per batch anchor
};
/** API versioning */
export const API_VERSION = 'v1';
export const API_PREFIX = `/api/${API_VERSION}`;
