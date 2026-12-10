/**
 * AutoArchives Shared Constants
 * Single source of truth for enums, codes, and fixed values used across packages.
 */
/** ISO 3166-1 alpha-2 country codes for SADC region */
export declare const SADC_COUNTRIES: readonly ["BW", "ZA", "NA", "ZM", "ZW", "MZ", "MW", "LS", "SZ", "MU", "SC", "KM", "AO", "CD", "TZ"];
export type SadcCountry = (typeof SADC_COUNTRIES)[number];
/** User roles in the system */
export declare const USER_ROLES: readonly ["BUYER", "OWNER", "INSURER", "MECHANIC", "ADMIN"];
export type UserRole = (typeof USER_ROLES)[number];
/** Partner types for secret-code authentication */
export declare const PARTNER_TYPES: readonly ["INSURER", "GARAGE", "DEALERSHIP", "GOVT"];
export type PartnerType = (typeof PARTNER_TYPES)[number];
/** Vehicle event types that can be recorded in the ledger */
export declare const EVENT_TYPES: readonly ["SERVICE", "ACCIDENT", "TRANSFER", "INSPECTION", "CLAIM", "IMPORT", "THEFT_FLAG", "VERIFICATION"];
export type EventType = (typeof EVENT_TYPES)[number];
/** Report verdicts for buyer-facing reports */
export declare const VERDICTS: readonly ["VERIFIED", "REVIEW_RECOMMENDED", "HIGH_RISK"];
export type Verdict = (typeof VERDICTS)[number];
/** Verification status for admin-verified events */
export declare const VERIFICATION_STATUS: readonly ["PENDING", "GOLD_VERIFIED", "REJECTED", "FAKE"];
export type VerificationStatus = (typeof VERIFICATION_STATUS)[number];
/** Vehicle status in the registry */
export declare const VEHICLE_STATUS: readonly ["ACTIVE", "STOLEN", "SCRAPPED", "EXPORTED", "UNKNOWN"];
export type VehicleStatus = (typeof VEHICLE_STATUS)[number];
/** Payment methods supported */
export declare const PAYMENT_METHODS: readonly ["ORANGE_MONEY", "MYZAKA", "CARD"];
export type PaymentMethod = (typeof PAYMENT_METHODS)[number];
/** Payment status */
export declare const PAYMENT_STATUS: readonly ["PENDING", "COMPLETED", "FAILED", "REFUNDED", "EXPIRED"];
export type PaymentStatus = (typeof PAYMENT_STATUS)[number];
/** AI risk levels */
export declare const RISK_LEVELS: readonly ["LOW", "MEDIUM", "HIGH"];
export type RiskLevel = (typeof RISK_LEVELS)[number];
/** AI fraud flag types */
export declare const FRAUD_FLAG_TYPES: readonly ["ODOMETER_ROLLBACK", "OWNERSHIP_CHURN", "CLAIM_PATTERN", "IMPORT_MISMATCH", "CONFLICTING_RECORDS", "MILEAGE_FLATLINE", "IMPOSSIBLE_MILEAGE_JUMP"];
export type FraudFlagType = (typeof FRAUD_FLAG_TYPES)[number];
/** Appraisal value drivers */
export declare const VALUE_DRIVERS: readonly ["verified_dealer_service", "independent_service", "single_owner", "low_mileage_for_age", "high_mileage_for_age", "minor_accident_repaired", "major_accident_repaired", "structural_damage", "theft_recovery", "imported_vehicle", "missing_history_gap", "consistent_mileage", "inconsistent_mileage", "multiple_claims", "verified_inspection"];
export type ValueDriver = (typeof VALUE_DRIVERS)[number];
/** Document types for OCR extraction */
export declare const DOCUMENT_TYPES: readonly ["INVOICE", "INSPECTION_REPORT", "REGISTRATION_CERTIFICATE", "INSURANCE_CLAIM", "POLICE_REPORT", "CUSTOMS_CLEARANCE", "BLUE_BOOK", "OMANG"];
export type DocumentType = (typeof DOCUMENT_TYPES)[number];
/** Currency */
export declare const CURRENCY: "BWP";
/** Pagination defaults */
export declare const PAGINATION_DEFAULTS: {
    readonly page: 1;
    readonly limit: 20;
    readonly maxLimit: 100;
};
/** Report price in BWP (thebe) - P49 = 4900 thebe */
export declare const REPORT_PRICE_THEBE = 4900;
/** Ledger constants */
export declare const LEDGER: {
    readonly HASH_ALGORITHM: "SHA-256";
    readonly GENESIS_PREV_HASH: string;
    readonly BATCH_ANCHOR_INTERVAL: 100;
};
/** API versioning */
export declare const API_VERSION: "v1";
export declare const API_PREFIX: "/api/v1";
//# sourceMappingURL=index.d.ts.map