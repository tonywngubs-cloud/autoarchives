/**
 * AutoArchives Shared Zod Schemas
 * Single source of truth for validation - used by frontend, backend, and AI service contracts.
 */
import { z } from 'zod';
export declare const SadcCountrySchema: z.ZodEnum<["BW", "ZA", "NA", "ZM", "ZW", "MZ", "MW", "LS", "SZ", "MU", "SC", "KM", "AO", "CD", "TZ"]>;
export declare const UserRoleSchema: z.ZodEnum<["BUYER", "OWNER", "INSURER", "MECHANIC", "ADMIN"]>;
export declare const PartnerTypeSchema: z.ZodEnum<["INSURER", "GARAGE", "DEALERSHIP", "GOVT"]>;
export declare const EventTypeSchema: z.ZodEnum<["SERVICE", "ACCIDENT", "TRANSFER", "INSPECTION", "CLAIM", "IMPORT", "THEFT_FLAG", "VERIFICATION"]>;
export declare const VerdictSchema: z.ZodEnum<["VERIFIED", "REVIEW_RECOMMENDED", "HIGH_RISK"]>;
export declare const VerificationStatusSchema: z.ZodEnum<["PENDING", "GOLD_VERIFIED", "REJECTED", "FAKE"]>;
export declare const VehicleStatusSchema: z.ZodEnum<["ACTIVE", "STOLEN", "SCRAPPED", "EXPORTED", "UNKNOWN"]>;
export declare const PaymentMethodSchema: z.ZodEnum<["ORANGE_MONEY", "MYZAKA", "CARD"]>;
export declare const PaymentStatusSchema: z.ZodEnum<["PENDING", "COMPLETED", "FAILED", "REFUNDED", "EXPIRED"]>;
export declare const RiskLevelSchema: z.ZodEnum<["LOW", "MEDIUM", "HIGH"]>;
export declare const FraudFlagTypeSchema: z.ZodEnum<["ODOMETER_ROLLBACK", "OWNERSHIP_CHURN", "CLAIM_PATTERN", "IMPORT_MISMATCH", "CONFLICTING_RECORDS", "MILEAGE_FLATLINE", "IMPOSSIBLE_MILEAGE_JUMP"]>;
export declare const ValueDriverSchema: z.ZodEnum<["verified_dealer_service", "independent_service", "single_owner", "low_mileage_for_age", "high_mileage_for_age", "minor_accident_repaired", "major_accident_repaired", "structural_damage", "theft_recovery", "imported_vehicle", "missing_history_gap", "consistent_mileage", "inconsistent_mileage", "multiple_claims", "verified_inspection"]>;
export declare const DocumentTypeSchema: z.ZodEnum<["INVOICE", "INSPECTION_REPORT", "REGISTRATION_CERTIFICATE", "INSURANCE_CLAIM", "POLICE_REPORT", "CUSTOMS_CLEARANCE", "BLUE_BOOK", "OMANG"]>;
export declare const UuidSchema: z.ZodString;
export declare const IsoDateSchema: z.ZodString;
export declare const IsoDateOnlySchema: z.ZodString;
export declare const VinSchema: z.ZodString;
export declare const ThebeSchema: z.ZodNumber;
export declare const HashSchema: z.ZodString;
export declare const EmailSchema: z.ZodString;
export declare const PhoneSchema: z.ZodString;
export declare const PaginationQuerySchema: z.ZodObject<{
    page: z.ZodDefault<z.ZodNumber>;
    limit: z.ZodDefault<z.ZodNumber>;
}, "strip", z.ZodTypeAny, {
    page: number;
    limit: number;
}, {
    page?: number | undefined;
    limit?: number | undefined;
}>;
export type PaginationQuery = z.infer<typeof PaginationQuerySchema>;
export declare const PaginatedResponseSchema: <T extends z.ZodTypeAny>(itemSchema: T) => z.ZodObject<{
    data: z.ZodArray<T, "many">;
    pagination: z.ZodObject<{
        page: z.ZodNumber;
        limit: z.ZodNumber;
        total: z.ZodNumber;
        totalPages: z.ZodNumber;
    }, "strip", z.ZodTypeAny, {
        page: number;
        limit: number;
        total: number;
        totalPages: number;
    }, {
        page: number;
        limit: number;
        total: number;
        totalPages: number;
    }>;
}, "strip", z.ZodTypeAny, {
    data: T["_output"][];
    pagination: {
        page: number;
        limit: number;
        total: number;
        totalPages: number;
    };
}, {
    data: T["_input"][];
    pagination: {
        page: number;
        limit: number;
        total: number;
        totalPages: number;
    };
}>;
export declare const ImportRecordSchema: z.ZodObject<{
    date: z.ZodString;
    port: z.ZodString;
    clearanceCert: z.ZodOptional<z.ZodString>;
    country: z.ZodEnum<["BW", "ZA", "NA", "ZM", "ZW", "MZ", "MW", "LS", "SZ", "MU", "SC", "KM", "AO", "CD", "TZ"]>;
    customsValue: z.ZodOptional<z.ZodNumber>;
}, "strip", z.ZodTypeAny, {
    date: string;
    port: string;
    country: "BW" | "ZA" | "NA" | "ZM" | "ZW" | "MZ" | "MW" | "LS" | "SZ" | "MU" | "SC" | "KM" | "AO" | "CD" | "TZ";
    clearanceCert?: string | undefined;
    customsValue?: number | undefined;
}, {
    date: string;
    port: string;
    country: "BW" | "ZA" | "NA" | "ZM" | "ZW" | "MZ" | "MW" | "LS" | "SZ" | "MU" | "SC" | "KM" | "AO" | "CD" | "TZ";
    clearanceCert?: string | undefined;
    customsValue?: number | undefined;
}>;
export declare const VehicleSchema: z.ZodObject<{
    id: z.ZodString;
    vin: z.ZodString;
    make: z.ZodString;
    model: z.ZodString;
    year: z.ZodNumber;
    trim: z.ZodOptional<z.ZodString>;
    engine: z.ZodOptional<z.ZodString>;
    color: z.ZodOptional<z.ZodString>;
    bodyType: z.ZodOptional<z.ZodString>;
    firstRegistrationDate: z.ZodOptional<z.ZodString>;
    firstRegistrationCountry: z.ZodOptional<z.ZodEnum<["BW", "ZA", "NA", "ZM", "ZW", "MZ", "MW", "LS", "SZ", "MU", "SC", "KM", "AO", "CD", "TZ"]>>;
    importHistory: z.ZodOptional<z.ZodArray<z.ZodObject<{
        date: z.ZodString;
        port: z.ZodString;
        clearanceCert: z.ZodOptional<z.ZodString>;
        country: z.ZodEnum<["BW", "ZA", "NA", "ZM", "ZW", "MZ", "MW", "LS", "SZ", "MU", "SC", "KM", "AO", "CD", "TZ"]>;
        customsValue: z.ZodOptional<z.ZodNumber>;
    }, "strip", z.ZodTypeAny, {
        date: string;
        port: string;
        country: "BW" | "ZA" | "NA" | "ZM" | "ZW" | "MZ" | "MW" | "LS" | "SZ" | "MU" | "SC" | "KM" | "AO" | "CD" | "TZ";
        clearanceCert?: string | undefined;
        customsValue?: number | undefined;
    }, {
        date: string;
        port: string;
        country: "BW" | "ZA" | "NA" | "ZM" | "ZW" | "MZ" | "MW" | "LS" | "SZ" | "MU" | "SC" | "KM" | "AO" | "CD" | "TZ";
        clearanceCert?: string | undefined;
        customsValue?: number | undefined;
    }>, "many">>;
    status: z.ZodEnum<["ACTIVE", "STOLEN", "SCRAPPED", "EXPORTED", "UNKNOWN"]>;
    createdAt: z.ZodString;
    updatedAt: z.ZodString;
}, "strip", z.ZodTypeAny, {
    vin: string;
    status: "ACTIVE" | "STOLEN" | "SCRAPPED" | "EXPORTED" | "UNKNOWN";
    id: string;
    make: string;
    model: string;
    year: number;
    createdAt: string;
    updatedAt: string;
    trim?: string | undefined;
    engine?: string | undefined;
    color?: string | undefined;
    bodyType?: string | undefined;
    firstRegistrationDate?: string | undefined;
    firstRegistrationCountry?: "BW" | "ZA" | "NA" | "ZM" | "ZW" | "MZ" | "MW" | "LS" | "SZ" | "MU" | "SC" | "KM" | "AO" | "CD" | "TZ" | undefined;
    importHistory?: {
        date: string;
        port: string;
        country: "BW" | "ZA" | "NA" | "ZM" | "ZW" | "MZ" | "MW" | "LS" | "SZ" | "MU" | "SC" | "KM" | "AO" | "CD" | "TZ";
        clearanceCert?: string | undefined;
        customsValue?: number | undefined;
    }[] | undefined;
}, {
    vin: string;
    status: "ACTIVE" | "STOLEN" | "SCRAPPED" | "EXPORTED" | "UNKNOWN";
    id: string;
    make: string;
    model: string;
    year: number;
    createdAt: string;
    updatedAt: string;
    trim?: string | undefined;
    engine?: string | undefined;
    color?: string | undefined;
    bodyType?: string | undefined;
    firstRegistrationDate?: string | undefined;
    firstRegistrationCountry?: "BW" | "ZA" | "NA" | "ZM" | "ZW" | "MZ" | "MW" | "LS" | "SZ" | "MU" | "SC" | "KM" | "AO" | "CD" | "TZ" | undefined;
    importHistory?: {
        date: string;
        port: string;
        country: "BW" | "ZA" | "NA" | "ZM" | "ZW" | "MZ" | "MW" | "LS" | "SZ" | "MU" | "SC" | "KM" | "AO" | "CD" | "TZ";
        clearanceCert?: string | undefined;
        customsValue?: number | undefined;
    }[] | undefined;
}>;
export type Vehicle = z.infer<typeof VehicleSchema>;
export declare const CreateVehicleSchema: z.ZodObject<Omit<{
    id: z.ZodString;
    vin: z.ZodString;
    make: z.ZodString;
    model: z.ZodString;
    year: z.ZodNumber;
    trim: z.ZodOptional<z.ZodString>;
    engine: z.ZodOptional<z.ZodString>;
    color: z.ZodOptional<z.ZodString>;
    bodyType: z.ZodOptional<z.ZodString>;
    firstRegistrationDate: z.ZodOptional<z.ZodString>;
    firstRegistrationCountry: z.ZodOptional<z.ZodEnum<["BW", "ZA", "NA", "ZM", "ZW", "MZ", "MW", "LS", "SZ", "MU", "SC", "KM", "AO", "CD", "TZ"]>>;
    importHistory: z.ZodOptional<z.ZodArray<z.ZodObject<{
        date: z.ZodString;
        port: z.ZodString;
        clearanceCert: z.ZodOptional<z.ZodString>;
        country: z.ZodEnum<["BW", "ZA", "NA", "ZM", "ZW", "MZ", "MW", "LS", "SZ", "MU", "SC", "KM", "AO", "CD", "TZ"]>;
        customsValue: z.ZodOptional<z.ZodNumber>;
    }, "strip", z.ZodTypeAny, {
        date: string;
        port: string;
        country: "BW" | "ZA" | "NA" | "ZM" | "ZW" | "MZ" | "MW" | "LS" | "SZ" | "MU" | "SC" | "KM" | "AO" | "CD" | "TZ";
        clearanceCert?: string | undefined;
        customsValue?: number | undefined;
    }, {
        date: string;
        port: string;
        country: "BW" | "ZA" | "NA" | "ZM" | "ZW" | "MZ" | "MW" | "LS" | "SZ" | "MU" | "SC" | "KM" | "AO" | "CD" | "TZ";
        clearanceCert?: string | undefined;
        customsValue?: number | undefined;
    }>, "many">>;
    status: z.ZodEnum<["ACTIVE", "STOLEN", "SCRAPPED", "EXPORTED", "UNKNOWN"]>;
    createdAt: z.ZodString;
    updatedAt: z.ZodString;
}, "id" | "createdAt" | "updatedAt">, "strip", z.ZodTypeAny, {
    vin: string;
    status: "ACTIVE" | "STOLEN" | "SCRAPPED" | "EXPORTED" | "UNKNOWN";
    make: string;
    model: string;
    year: number;
    trim?: string | undefined;
    engine?: string | undefined;
    color?: string | undefined;
    bodyType?: string | undefined;
    firstRegistrationDate?: string | undefined;
    firstRegistrationCountry?: "BW" | "ZA" | "NA" | "ZM" | "ZW" | "MZ" | "MW" | "LS" | "SZ" | "MU" | "SC" | "KM" | "AO" | "CD" | "TZ" | undefined;
    importHistory?: {
        date: string;
        port: string;
        country: "BW" | "ZA" | "NA" | "ZM" | "ZW" | "MZ" | "MW" | "LS" | "SZ" | "MU" | "SC" | "KM" | "AO" | "CD" | "TZ";
        clearanceCert?: string | undefined;
        customsValue?: number | undefined;
    }[] | undefined;
}, {
    vin: string;
    status: "ACTIVE" | "STOLEN" | "SCRAPPED" | "EXPORTED" | "UNKNOWN";
    make: string;
    model: string;
    year: number;
    trim?: string | undefined;
    engine?: string | undefined;
    color?: string | undefined;
    bodyType?: string | undefined;
    firstRegistrationDate?: string | undefined;
    firstRegistrationCountry?: "BW" | "ZA" | "NA" | "ZM" | "ZW" | "MZ" | "MW" | "LS" | "SZ" | "MU" | "SC" | "KM" | "AO" | "CD" | "TZ" | undefined;
    importHistory?: {
        date: string;
        port: string;
        country: "BW" | "ZA" | "NA" | "ZM" | "ZW" | "MZ" | "MW" | "LS" | "SZ" | "MU" | "SC" | "KM" | "AO" | "CD" | "TZ";
        clearanceCert?: string | undefined;
        customsValue?: number | undefined;
    }[] | undefined;
}>;
export type CreateVehicle = z.infer<typeof CreateVehicleSchema>;
export declare const UserSchema: z.ZodObject<{
    id: z.ZodString;
    email: z.ZodString;
    phone: z.ZodOptional<z.ZodString>;
    omangHash: z.ZodOptional<z.ZodString>;
    role: z.ZodEnum<["BUYER", "OWNER", "INSURER", "MECHANIC", "ADMIN"]>;
    verified: z.ZodBoolean;
    lastLoginAt: z.ZodOptional<z.ZodString>;
    createdAt: z.ZodString;
    updatedAt: z.ZodString;
}, "strip", z.ZodTypeAny, {
    verified: boolean;
    id: string;
    createdAt: string;
    updatedAt: string;
    email: string;
    role: "BUYER" | "OWNER" | "INSURER" | "MECHANIC" | "ADMIN";
    phone?: string | undefined;
    omangHash?: string | undefined;
    lastLoginAt?: string | undefined;
}, {
    verified: boolean;
    id: string;
    createdAt: string;
    updatedAt: string;
    email: string;
    role: "BUYER" | "OWNER" | "INSURER" | "MECHANIC" | "ADMIN";
    phone?: string | undefined;
    omangHash?: string | undefined;
    lastLoginAt?: string | undefined;
}>;
export type User = z.infer<typeof UserSchema>;
export declare const PartnerSchema: z.ZodObject<{
    id: z.ZodString;
    name: z.ZodString;
    type: z.ZodEnum<["INSURER", "GARAGE", "DEALERSHIP", "GOVT"]>;
    secretCodeHash: z.ZodString;
    contactEmail: z.ZodString;
    contactPhone: z.ZodOptional<z.ZodString>;
    status: z.ZodEnum<["ACTIVE", "SUSPENDED", "REVOKED"]>;
    verifiedByAdminId: z.ZodOptional<z.ZodString>;
    createdAt: z.ZodString;
    updatedAt: z.ZodString;
}, "strip", z.ZodTypeAny, {
    type: "INSURER" | "GARAGE" | "DEALERSHIP" | "GOVT";
    status: "ACTIVE" | "SUSPENDED" | "REVOKED";
    id: string;
    createdAt: string;
    updatedAt: string;
    name: string;
    secretCodeHash: string;
    contactEmail: string;
    contactPhone?: string | undefined;
    verifiedByAdminId?: string | undefined;
}, {
    type: "INSURER" | "GARAGE" | "DEALERSHIP" | "GOVT";
    status: "ACTIVE" | "SUSPENDED" | "REVOKED";
    id: string;
    createdAt: string;
    updatedAt: string;
    name: string;
    secretCodeHash: string;
    contactEmail: string;
    contactPhone?: string | undefined;
    verifiedByAdminId?: string | undefined;
}>;
export type Partner = z.infer<typeof PartnerSchema>;
export declare const CreatePartnerSchema: z.ZodObject<Omit<{
    id: z.ZodString;
    name: z.ZodString;
    type: z.ZodEnum<["INSURER", "GARAGE", "DEALERSHIP", "GOVT"]>;
    secretCodeHash: z.ZodString;
    contactEmail: z.ZodString;
    contactPhone: z.ZodOptional<z.ZodString>;
    status: z.ZodEnum<["ACTIVE", "SUSPENDED", "REVOKED"]>;
    verifiedByAdminId: z.ZodOptional<z.ZodString>;
    createdAt: z.ZodString;
    updatedAt: z.ZodString;
}, "id" | "createdAt" | "updatedAt" | "secretCodeHash"> & {
    secretCode: z.ZodString;
}, "strip", z.ZodTypeAny, {
    type: "INSURER" | "GARAGE" | "DEALERSHIP" | "GOVT";
    status: "ACTIVE" | "SUSPENDED" | "REVOKED";
    name: string;
    contactEmail: string;
    secretCode: string;
    contactPhone?: string | undefined;
    verifiedByAdminId?: string | undefined;
}, {
    type: "INSURER" | "GARAGE" | "DEALERSHIP" | "GOVT";
    status: "ACTIVE" | "SUSPENDED" | "REVOKED";
    name: string;
    contactEmail: string;
    secretCode: string;
    contactPhone?: string | undefined;
    verifiedByAdminId?: string | undefined;
}>;
export type CreatePartner = z.infer<typeof CreatePartnerSchema>;
export declare const EventActorSchema: z.ZodObject<{
    role: z.ZodUnion<[z.ZodEnum<["BUYER", "OWNER", "INSURER", "MECHANIC", "ADMIN"]>, z.ZodEnum<["INSURER", "GARAGE", "DEALERSHIP", "GOVT"]>]>;
    userId: z.ZodOptional<z.ZodString>;
    partnerId: z.ZodOptional<z.ZodString>;
    verifiedByAdminId: z.ZodOptional<z.ZodString>;
}, "strip", z.ZodTypeAny, {
    role: "BUYER" | "OWNER" | "INSURER" | "MECHANIC" | "ADMIN" | "GARAGE" | "DEALERSHIP" | "GOVT";
    verifiedByAdminId?: string | undefined;
    userId?: string | undefined;
    partnerId?: string | undefined;
}, {
    role: "BUYER" | "OWNER" | "INSURER" | "MECHANIC" | "ADMIN" | "GARAGE" | "DEALERSHIP" | "GOVT";
    verifiedByAdminId?: string | undefined;
    userId?: string | undefined;
    partnerId?: string | undefined;
}>;
export type EventActor = z.infer<typeof EventActorSchema>;
export declare const ServicePayloadSchema: z.ZodObject<{
    date: z.ZodString;
    mileage: z.ZodNumber;
    description: z.ZodString;
    parts: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
    labourHours: z.ZodOptional<z.ZodNumber>;
    cost: z.ZodOptional<z.ZodNumber>;
    photos: z.ZodArray<z.ZodString, "many">;
    documents: z.ZodArray<z.ZodString, "many">;
    garageId: z.ZodOptional<z.ZodString>;
    garageName: z.ZodOptional<z.ZodString>;
    country: z.ZodEnum<["BW", "ZA", "NA", "ZM", "ZW", "MZ", "MW", "LS", "SZ", "MU", "SC", "KM", "AO", "CD", "TZ"]>;
}, "strip", z.ZodTypeAny, {
    date: string;
    mileage: number;
    country: "BW" | "ZA" | "NA" | "ZM" | "ZW" | "MZ" | "MW" | "LS" | "SZ" | "MU" | "SC" | "KM" | "AO" | "CD" | "TZ";
    description: string;
    photos: string[];
    documents: string[];
    parts?: string[] | undefined;
    labourHours?: number | undefined;
    garageName?: string | undefined;
    cost?: number | undefined;
    garageId?: string | undefined;
}, {
    date: string;
    mileage: number;
    country: "BW" | "ZA" | "NA" | "ZM" | "ZW" | "MZ" | "MW" | "LS" | "SZ" | "MU" | "SC" | "KM" | "AO" | "CD" | "TZ";
    description: string;
    photos: string[];
    documents: string[];
    parts?: string[] | undefined;
    labourHours?: number | undefined;
    garageName?: string | undefined;
    cost?: number | undefined;
    garageId?: string | undefined;
}>;
export declare const AccidentPayloadSchema: z.ZodObject<{
    date: z.ZodString;
    description: z.ZodString;
    damageAmount: z.ZodOptional<z.ZodNumber>;
    photos: z.ZodArray<z.ZodString, "many">;
    documents: z.ZodArray<z.ZodString, "many">;
    location: z.ZodOptional<z.ZodString>;
    policeReportNumber: z.ZodOptional<z.ZodString>;
    country: z.ZodEnum<["BW", "ZA", "NA", "ZM", "ZW", "MZ", "MW", "LS", "SZ", "MU", "SC", "KM", "AO", "CD", "TZ"]>;
}, "strip", z.ZodTypeAny, {
    date: string;
    country: "BW" | "ZA" | "NA" | "ZM" | "ZW" | "MZ" | "MW" | "LS" | "SZ" | "MU" | "SC" | "KM" | "AO" | "CD" | "TZ";
    description: string;
    photos: string[];
    documents: string[];
    damageAmount?: number | undefined;
    location?: string | undefined;
    policeReportNumber?: string | undefined;
}, {
    date: string;
    country: "BW" | "ZA" | "NA" | "ZM" | "ZW" | "MZ" | "MW" | "LS" | "SZ" | "MU" | "SC" | "KM" | "AO" | "CD" | "TZ";
    description: string;
    photos: string[];
    documents: string[];
    damageAmount?: number | undefined;
    location?: string | undefined;
    policeReportNumber?: string | undefined;
}>;
export declare const TransferPayloadSchema: z.ZodObject<{
    date: z.ZodString;
    fromOwnerId: z.ZodOptional<z.ZodString>;
    toOwnerId: z.ZodOptional<z.ZodString>;
    fromPartnerId: z.ZodOptional<z.ZodString>;
    toPartnerId: z.ZodOptional<z.ZodString>;
    salePrice: z.ZodOptional<z.ZodNumber>;
    documents: z.ZodArray<z.ZodString, "many">;
    country: z.ZodEnum<["BW", "ZA", "NA", "ZM", "ZW", "MZ", "MW", "LS", "SZ", "MU", "SC", "KM", "AO", "CD", "TZ"]>;
}, "strip", z.ZodTypeAny, {
    date: string;
    country: "BW" | "ZA" | "NA" | "ZM" | "ZW" | "MZ" | "MW" | "LS" | "SZ" | "MU" | "SC" | "KM" | "AO" | "CD" | "TZ";
    documents: string[];
    fromOwnerId?: string | undefined;
    toOwnerId?: string | undefined;
    fromPartnerId?: string | undefined;
    toPartnerId?: string | undefined;
    salePrice?: number | undefined;
}, {
    date: string;
    country: "BW" | "ZA" | "NA" | "ZM" | "ZW" | "MZ" | "MW" | "LS" | "SZ" | "MU" | "SC" | "KM" | "AO" | "CD" | "TZ";
    documents: string[];
    fromOwnerId?: string | undefined;
    toOwnerId?: string | undefined;
    fromPartnerId?: string | undefined;
    toPartnerId?: string | undefined;
    salePrice?: number | undefined;
}>;
export declare const InspectionPayloadSchema: z.ZodObject<{
    date: z.ZodString;
    mileage: z.ZodNumber;
    result: z.ZodEnum<["PASS", "FAIL", "CONDITIONAL"]>;
    notes: z.ZodOptional<z.ZodString>;
    photos: z.ZodArray<z.ZodString, "many">;
    documents: z.ZodArray<z.ZodString, "many">;
    inspectorId: z.ZodOptional<z.ZodString>;
    inspectionCenter: z.ZodOptional<z.ZodString>;
    country: z.ZodEnum<["BW", "ZA", "NA", "ZM", "ZW", "MZ", "MW", "LS", "SZ", "MU", "SC", "KM", "AO", "CD", "TZ"]>;
}, "strip", z.ZodTypeAny, {
    date: string;
    mileage: number;
    country: "BW" | "ZA" | "NA" | "ZM" | "ZW" | "MZ" | "MW" | "LS" | "SZ" | "MU" | "SC" | "KM" | "AO" | "CD" | "TZ";
    photos: string[];
    documents: string[];
    result: "PASS" | "FAIL" | "CONDITIONAL";
    notes?: string | undefined;
    inspectorId?: string | undefined;
    inspectionCenter?: string | undefined;
}, {
    date: string;
    mileage: number;
    country: "BW" | "ZA" | "NA" | "ZM" | "ZW" | "MZ" | "MW" | "LS" | "SZ" | "MU" | "SC" | "KM" | "AO" | "CD" | "TZ";
    photos: string[];
    documents: string[];
    result: "PASS" | "FAIL" | "CONDITIONAL";
    notes?: string | undefined;
    inspectorId?: string | undefined;
    inspectionCenter?: string | undefined;
}>;
export declare const ClaimPayloadSchema: z.ZodObject<{
    date: z.ZodString;
    claimNumber: z.ZodString;
    damageAmount: z.ZodNumber;
    description: z.ZodString;
    photos: z.ZodArray<z.ZodString, "many">;
    documents: z.ZodArray<z.ZodString, "many">;
    insurerId: z.ZodString;
    status: z.ZodEnum<["SUBMITTED", "ASSESSED", "PAID", "DENIED"]>;
    country: z.ZodEnum<["BW", "ZA", "NA", "ZM", "ZW", "MZ", "MW", "LS", "SZ", "MU", "SC", "KM", "AO", "CD", "TZ"]>;
}, "strip", z.ZodTypeAny, {
    date: string;
    status: "SUBMITTED" | "ASSESSED" | "PAID" | "DENIED";
    country: "BW" | "ZA" | "NA" | "ZM" | "ZW" | "MZ" | "MW" | "LS" | "SZ" | "MU" | "SC" | "KM" | "AO" | "CD" | "TZ";
    description: string;
    photos: string[];
    documents: string[];
    damageAmount: number;
    claimNumber: string;
    insurerId: string;
}, {
    date: string;
    status: "SUBMITTED" | "ASSESSED" | "PAID" | "DENIED";
    country: "BW" | "ZA" | "NA" | "ZM" | "ZW" | "MZ" | "MW" | "LS" | "SZ" | "MU" | "SC" | "KM" | "AO" | "CD" | "TZ";
    description: string;
    photos: string[];
    documents: string[];
    damageAmount: number;
    claimNumber: string;
    insurerId: string;
}>;
export declare const ImportPayloadSchema: z.ZodObject<{
    date: z.ZodString;
    port: z.ZodString;
    clearanceCert: z.ZodString;
    customsValue: z.ZodNumber;
    originCountry: z.ZodEnum<["BW", "ZA", "NA", "ZM", "ZW", "MZ", "MW", "LS", "SZ", "MU", "SC", "KM", "AO", "CD", "TZ"]>;
    destinationCountry: z.ZodEnum<["BW", "ZA", "NA", "ZM", "ZW", "MZ", "MW", "LS", "SZ", "MU", "SC", "KM", "AO", "CD", "TZ"]>;
    documents: z.ZodArray<z.ZodString, "many">;
}, "strip", z.ZodTypeAny, {
    date: string;
    port: string;
    clearanceCert: string;
    customsValue: number;
    documents: string[];
    originCountry: "BW" | "ZA" | "NA" | "ZM" | "ZW" | "MZ" | "MW" | "LS" | "SZ" | "MU" | "SC" | "KM" | "AO" | "CD" | "TZ";
    destinationCountry: "BW" | "ZA" | "NA" | "ZM" | "ZW" | "MZ" | "MW" | "LS" | "SZ" | "MU" | "SC" | "KM" | "AO" | "CD" | "TZ";
}, {
    date: string;
    port: string;
    clearanceCert: string;
    customsValue: number;
    documents: string[];
    originCountry: "BW" | "ZA" | "NA" | "ZM" | "ZW" | "MZ" | "MW" | "LS" | "SZ" | "MU" | "SC" | "KM" | "AO" | "CD" | "TZ";
    destinationCountry: "BW" | "ZA" | "NA" | "ZM" | "ZW" | "MZ" | "MW" | "LS" | "SZ" | "MU" | "SC" | "KM" | "AO" | "CD" | "TZ";
}>;
export declare const TheftFlagPayloadSchema: z.ZodObject<{
    date: z.ZodString;
    policeReportNumber: z.ZodString;
    status: z.ZodEnum<["STOLEN", "RECOVERED", "SCRAPPED"]>;
    documents: z.ZodArray<z.ZodString, "many">;
    country: z.ZodEnum<["BW", "ZA", "NA", "ZM", "ZW", "MZ", "MW", "LS", "SZ", "MU", "SC", "KM", "AO", "CD", "TZ"]>;
}, "strip", z.ZodTypeAny, {
    date: string;
    status: "STOLEN" | "SCRAPPED" | "RECOVERED";
    country: "BW" | "ZA" | "NA" | "ZM" | "ZW" | "MZ" | "MW" | "LS" | "SZ" | "MU" | "SC" | "KM" | "AO" | "CD" | "TZ";
    documents: string[];
    policeReportNumber: string;
}, {
    date: string;
    status: "STOLEN" | "SCRAPPED" | "RECOVERED";
    country: "BW" | "ZA" | "NA" | "ZM" | "ZW" | "MZ" | "MW" | "LS" | "SZ" | "MU" | "SC" | "KM" | "AO" | "CD" | "TZ";
    documents: string[];
    policeReportNumber: string;
}>;
export declare const VerificationPayloadSchema: z.ZodObject<{
    originalEventId: z.ZodString;
    verdict: z.ZodEnum<["PENDING", "GOLD_VERIFIED", "REJECTED", "FAKE"]>;
    notes: z.ZodOptional<z.ZodString>;
    adminId: z.ZodString;
}, "strip", z.ZodTypeAny, {
    originalEventId: string;
    verdict: "PENDING" | "GOLD_VERIFIED" | "REJECTED" | "FAKE";
    adminId: string;
    notes?: string | undefined;
}, {
    originalEventId: string;
    verdict: "PENDING" | "GOLD_VERIFIED" | "REJECTED" | "FAKE";
    adminId: string;
    notes?: string | undefined;
}>;
export declare const EventPayloadSchema: z.ZodDiscriminatedUnion<"eventType", [z.ZodObject<{
    date: z.ZodString;
    mileage: z.ZodNumber;
    description: z.ZodString;
    parts: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
    labourHours: z.ZodOptional<z.ZodNumber>;
    cost: z.ZodOptional<z.ZodNumber>;
    photos: z.ZodArray<z.ZodString, "many">;
    documents: z.ZodArray<z.ZodString, "many">;
    garageId: z.ZodOptional<z.ZodString>;
    garageName: z.ZodOptional<z.ZodString>;
    country: z.ZodEnum<["BW", "ZA", "NA", "ZM", "ZW", "MZ", "MW", "LS", "SZ", "MU", "SC", "KM", "AO", "CD", "TZ"]>;
} & {
    eventType: z.ZodLiteral<"SERVICE">;
}, "strip", z.ZodTypeAny, {
    date: string;
    mileage: number;
    country: "BW" | "ZA" | "NA" | "ZM" | "ZW" | "MZ" | "MW" | "LS" | "SZ" | "MU" | "SC" | "KM" | "AO" | "CD" | "TZ";
    description: string;
    photos: string[];
    documents: string[];
    eventType: "SERVICE";
    parts?: string[] | undefined;
    labourHours?: number | undefined;
    garageName?: string | undefined;
    cost?: number | undefined;
    garageId?: string | undefined;
}, {
    date: string;
    mileage: number;
    country: "BW" | "ZA" | "NA" | "ZM" | "ZW" | "MZ" | "MW" | "LS" | "SZ" | "MU" | "SC" | "KM" | "AO" | "CD" | "TZ";
    description: string;
    photos: string[];
    documents: string[];
    eventType: "SERVICE";
    parts?: string[] | undefined;
    labourHours?: number | undefined;
    garageName?: string | undefined;
    cost?: number | undefined;
    garageId?: string | undefined;
}>, z.ZodObject<{
    date: z.ZodString;
    description: z.ZodString;
    damageAmount: z.ZodOptional<z.ZodNumber>;
    photos: z.ZodArray<z.ZodString, "many">;
    documents: z.ZodArray<z.ZodString, "many">;
    location: z.ZodOptional<z.ZodString>;
    policeReportNumber: z.ZodOptional<z.ZodString>;
    country: z.ZodEnum<["BW", "ZA", "NA", "ZM", "ZW", "MZ", "MW", "LS", "SZ", "MU", "SC", "KM", "AO", "CD", "TZ"]>;
} & {
    eventType: z.ZodLiteral<"ACCIDENT">;
}, "strip", z.ZodTypeAny, {
    date: string;
    country: "BW" | "ZA" | "NA" | "ZM" | "ZW" | "MZ" | "MW" | "LS" | "SZ" | "MU" | "SC" | "KM" | "AO" | "CD" | "TZ";
    description: string;
    photos: string[];
    documents: string[];
    eventType: "ACCIDENT";
    damageAmount?: number | undefined;
    location?: string | undefined;
    policeReportNumber?: string | undefined;
}, {
    date: string;
    country: "BW" | "ZA" | "NA" | "ZM" | "ZW" | "MZ" | "MW" | "LS" | "SZ" | "MU" | "SC" | "KM" | "AO" | "CD" | "TZ";
    description: string;
    photos: string[];
    documents: string[];
    eventType: "ACCIDENT";
    damageAmount?: number | undefined;
    location?: string | undefined;
    policeReportNumber?: string | undefined;
}>, z.ZodObject<{
    date: z.ZodString;
    fromOwnerId: z.ZodOptional<z.ZodString>;
    toOwnerId: z.ZodOptional<z.ZodString>;
    fromPartnerId: z.ZodOptional<z.ZodString>;
    toPartnerId: z.ZodOptional<z.ZodString>;
    salePrice: z.ZodOptional<z.ZodNumber>;
    documents: z.ZodArray<z.ZodString, "many">;
    country: z.ZodEnum<["BW", "ZA", "NA", "ZM", "ZW", "MZ", "MW", "LS", "SZ", "MU", "SC", "KM", "AO", "CD", "TZ"]>;
} & {
    eventType: z.ZodLiteral<"TRANSFER">;
}, "strip", z.ZodTypeAny, {
    date: string;
    country: "BW" | "ZA" | "NA" | "ZM" | "ZW" | "MZ" | "MW" | "LS" | "SZ" | "MU" | "SC" | "KM" | "AO" | "CD" | "TZ";
    documents: string[];
    eventType: "TRANSFER";
    fromOwnerId?: string | undefined;
    toOwnerId?: string | undefined;
    fromPartnerId?: string | undefined;
    toPartnerId?: string | undefined;
    salePrice?: number | undefined;
}, {
    date: string;
    country: "BW" | "ZA" | "NA" | "ZM" | "ZW" | "MZ" | "MW" | "LS" | "SZ" | "MU" | "SC" | "KM" | "AO" | "CD" | "TZ";
    documents: string[];
    eventType: "TRANSFER";
    fromOwnerId?: string | undefined;
    toOwnerId?: string | undefined;
    fromPartnerId?: string | undefined;
    toPartnerId?: string | undefined;
    salePrice?: number | undefined;
}>, z.ZodObject<{
    date: z.ZodString;
    mileage: z.ZodNumber;
    result: z.ZodEnum<["PASS", "FAIL", "CONDITIONAL"]>;
    notes: z.ZodOptional<z.ZodString>;
    photos: z.ZodArray<z.ZodString, "many">;
    documents: z.ZodArray<z.ZodString, "many">;
    inspectorId: z.ZodOptional<z.ZodString>;
    inspectionCenter: z.ZodOptional<z.ZodString>;
    country: z.ZodEnum<["BW", "ZA", "NA", "ZM", "ZW", "MZ", "MW", "LS", "SZ", "MU", "SC", "KM", "AO", "CD", "TZ"]>;
} & {
    eventType: z.ZodLiteral<"INSPECTION">;
}, "strip", z.ZodTypeAny, {
    date: string;
    mileage: number;
    country: "BW" | "ZA" | "NA" | "ZM" | "ZW" | "MZ" | "MW" | "LS" | "SZ" | "MU" | "SC" | "KM" | "AO" | "CD" | "TZ";
    photos: string[];
    documents: string[];
    result: "PASS" | "FAIL" | "CONDITIONAL";
    eventType: "INSPECTION";
    notes?: string | undefined;
    inspectorId?: string | undefined;
    inspectionCenter?: string | undefined;
}, {
    date: string;
    mileage: number;
    country: "BW" | "ZA" | "NA" | "ZM" | "ZW" | "MZ" | "MW" | "LS" | "SZ" | "MU" | "SC" | "KM" | "AO" | "CD" | "TZ";
    photos: string[];
    documents: string[];
    result: "PASS" | "FAIL" | "CONDITIONAL";
    eventType: "INSPECTION";
    notes?: string | undefined;
    inspectorId?: string | undefined;
    inspectionCenter?: string | undefined;
}>, z.ZodObject<{
    date: z.ZodString;
    claimNumber: z.ZodString;
    damageAmount: z.ZodNumber;
    description: z.ZodString;
    photos: z.ZodArray<z.ZodString, "many">;
    documents: z.ZodArray<z.ZodString, "many">;
    insurerId: z.ZodString;
    status: z.ZodEnum<["SUBMITTED", "ASSESSED", "PAID", "DENIED"]>;
    country: z.ZodEnum<["BW", "ZA", "NA", "ZM", "ZW", "MZ", "MW", "LS", "SZ", "MU", "SC", "KM", "AO", "CD", "TZ"]>;
} & {
    eventType: z.ZodLiteral<"CLAIM">;
}, "strip", z.ZodTypeAny, {
    date: string;
    status: "SUBMITTED" | "ASSESSED" | "PAID" | "DENIED";
    country: "BW" | "ZA" | "NA" | "ZM" | "ZW" | "MZ" | "MW" | "LS" | "SZ" | "MU" | "SC" | "KM" | "AO" | "CD" | "TZ";
    description: string;
    photos: string[];
    documents: string[];
    damageAmount: number;
    claimNumber: string;
    insurerId: string;
    eventType: "CLAIM";
}, {
    date: string;
    status: "SUBMITTED" | "ASSESSED" | "PAID" | "DENIED";
    country: "BW" | "ZA" | "NA" | "ZM" | "ZW" | "MZ" | "MW" | "LS" | "SZ" | "MU" | "SC" | "KM" | "AO" | "CD" | "TZ";
    description: string;
    photos: string[];
    documents: string[];
    damageAmount: number;
    claimNumber: string;
    insurerId: string;
    eventType: "CLAIM";
}>, z.ZodObject<{
    date: z.ZodString;
    port: z.ZodString;
    clearanceCert: z.ZodString;
    customsValue: z.ZodNumber;
    originCountry: z.ZodEnum<["BW", "ZA", "NA", "ZM", "ZW", "MZ", "MW", "LS", "SZ", "MU", "SC", "KM", "AO", "CD", "TZ"]>;
    destinationCountry: z.ZodEnum<["BW", "ZA", "NA", "ZM", "ZW", "MZ", "MW", "LS", "SZ", "MU", "SC", "KM", "AO", "CD", "TZ"]>;
    documents: z.ZodArray<z.ZodString, "many">;
} & {
    eventType: z.ZodLiteral<"IMPORT">;
}, "strip", z.ZodTypeAny, {
    date: string;
    port: string;
    clearanceCert: string;
    customsValue: number;
    documents: string[];
    originCountry: "BW" | "ZA" | "NA" | "ZM" | "ZW" | "MZ" | "MW" | "LS" | "SZ" | "MU" | "SC" | "KM" | "AO" | "CD" | "TZ";
    destinationCountry: "BW" | "ZA" | "NA" | "ZM" | "ZW" | "MZ" | "MW" | "LS" | "SZ" | "MU" | "SC" | "KM" | "AO" | "CD" | "TZ";
    eventType: "IMPORT";
}, {
    date: string;
    port: string;
    clearanceCert: string;
    customsValue: number;
    documents: string[];
    originCountry: "BW" | "ZA" | "NA" | "ZM" | "ZW" | "MZ" | "MW" | "LS" | "SZ" | "MU" | "SC" | "KM" | "AO" | "CD" | "TZ";
    destinationCountry: "BW" | "ZA" | "NA" | "ZM" | "ZW" | "MZ" | "MW" | "LS" | "SZ" | "MU" | "SC" | "KM" | "AO" | "CD" | "TZ";
    eventType: "IMPORT";
}>, z.ZodObject<{
    date: z.ZodString;
    policeReportNumber: z.ZodString;
    status: z.ZodEnum<["STOLEN", "RECOVERED", "SCRAPPED"]>;
    documents: z.ZodArray<z.ZodString, "many">;
    country: z.ZodEnum<["BW", "ZA", "NA", "ZM", "ZW", "MZ", "MW", "LS", "SZ", "MU", "SC", "KM", "AO", "CD", "TZ"]>;
} & {
    eventType: z.ZodLiteral<"THEFT_FLAG">;
}, "strip", z.ZodTypeAny, {
    date: string;
    status: "STOLEN" | "SCRAPPED" | "RECOVERED";
    country: "BW" | "ZA" | "NA" | "ZM" | "ZW" | "MZ" | "MW" | "LS" | "SZ" | "MU" | "SC" | "KM" | "AO" | "CD" | "TZ";
    documents: string[];
    policeReportNumber: string;
    eventType: "THEFT_FLAG";
}, {
    date: string;
    status: "STOLEN" | "SCRAPPED" | "RECOVERED";
    country: "BW" | "ZA" | "NA" | "ZM" | "ZW" | "MZ" | "MW" | "LS" | "SZ" | "MU" | "SC" | "KM" | "AO" | "CD" | "TZ";
    documents: string[];
    policeReportNumber: string;
    eventType: "THEFT_FLAG";
}>, z.ZodObject<{
    originalEventId: z.ZodString;
    verdict: z.ZodEnum<["PENDING", "GOLD_VERIFIED", "REJECTED", "FAKE"]>;
    notes: z.ZodOptional<z.ZodString>;
    adminId: z.ZodString;
} & {
    eventType: z.ZodLiteral<"VERIFICATION">;
}, "strip", z.ZodTypeAny, {
    originalEventId: string;
    verdict: "PENDING" | "GOLD_VERIFIED" | "REJECTED" | "FAKE";
    adminId: string;
    eventType: "VERIFICATION";
    notes?: string | undefined;
}, {
    originalEventId: string;
    verdict: "PENDING" | "GOLD_VERIFIED" | "REJECTED" | "FAKE";
    adminId: string;
    eventType: "VERIFICATION";
    notes?: string | undefined;
}>]>;
export type EventPayload = z.infer<typeof EventPayloadSchema>;
export declare const VehicleEventSchema: z.ZodObject<{
    id: z.ZodString;
    vin: z.ZodString;
    eventType: z.ZodEnum<["SERVICE", "ACCIDENT", "TRANSFER", "INSPECTION", "CLAIM", "IMPORT", "THEFT_FLAG", "VERIFICATION"]>;
    actor: z.ZodObject<{
        role: z.ZodUnion<[z.ZodEnum<["BUYER", "OWNER", "INSURER", "MECHANIC", "ADMIN"]>, z.ZodEnum<["INSURER", "GARAGE", "DEALERSHIP", "GOVT"]>]>;
        userId: z.ZodOptional<z.ZodString>;
        partnerId: z.ZodOptional<z.ZodString>;
        verifiedByAdminId: z.ZodOptional<z.ZodString>;
    }, "strip", z.ZodTypeAny, {
        role: "BUYER" | "OWNER" | "INSURER" | "MECHANIC" | "ADMIN" | "GARAGE" | "DEALERSHIP" | "GOVT";
        verifiedByAdminId?: string | undefined;
        userId?: string | undefined;
        partnerId?: string | undefined;
    }, {
        role: "BUYER" | "OWNER" | "INSURER" | "MECHANIC" | "ADMIN" | "GARAGE" | "DEALERSHIP" | "GOVT";
        verifiedByAdminId?: string | undefined;
        userId?: string | undefined;
        partnerId?: string | undefined;
    }>;
    payload: z.ZodDiscriminatedUnion<"eventType", [z.ZodObject<{
        date: z.ZodString;
        mileage: z.ZodNumber;
        description: z.ZodString;
        parts: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
        labourHours: z.ZodOptional<z.ZodNumber>;
        cost: z.ZodOptional<z.ZodNumber>;
        photos: z.ZodArray<z.ZodString, "many">;
        documents: z.ZodArray<z.ZodString, "many">;
        garageId: z.ZodOptional<z.ZodString>;
        garageName: z.ZodOptional<z.ZodString>;
        country: z.ZodEnum<["BW", "ZA", "NA", "ZM", "ZW", "MZ", "MW", "LS", "SZ", "MU", "SC", "KM", "AO", "CD", "TZ"]>;
    } & {
        eventType: z.ZodLiteral<"SERVICE">;
    }, "strip", z.ZodTypeAny, {
        date: string;
        mileage: number;
        country: "BW" | "ZA" | "NA" | "ZM" | "ZW" | "MZ" | "MW" | "LS" | "SZ" | "MU" | "SC" | "KM" | "AO" | "CD" | "TZ";
        description: string;
        photos: string[];
        documents: string[];
        eventType: "SERVICE";
        parts?: string[] | undefined;
        labourHours?: number | undefined;
        garageName?: string | undefined;
        cost?: number | undefined;
        garageId?: string | undefined;
    }, {
        date: string;
        mileage: number;
        country: "BW" | "ZA" | "NA" | "ZM" | "ZW" | "MZ" | "MW" | "LS" | "SZ" | "MU" | "SC" | "KM" | "AO" | "CD" | "TZ";
        description: string;
        photos: string[];
        documents: string[];
        eventType: "SERVICE";
        parts?: string[] | undefined;
        labourHours?: number | undefined;
        garageName?: string | undefined;
        cost?: number | undefined;
        garageId?: string | undefined;
    }>, z.ZodObject<{
        date: z.ZodString;
        description: z.ZodString;
        damageAmount: z.ZodOptional<z.ZodNumber>;
        photos: z.ZodArray<z.ZodString, "many">;
        documents: z.ZodArray<z.ZodString, "many">;
        location: z.ZodOptional<z.ZodString>;
        policeReportNumber: z.ZodOptional<z.ZodString>;
        country: z.ZodEnum<["BW", "ZA", "NA", "ZM", "ZW", "MZ", "MW", "LS", "SZ", "MU", "SC", "KM", "AO", "CD", "TZ"]>;
    } & {
        eventType: z.ZodLiteral<"ACCIDENT">;
    }, "strip", z.ZodTypeAny, {
        date: string;
        country: "BW" | "ZA" | "NA" | "ZM" | "ZW" | "MZ" | "MW" | "LS" | "SZ" | "MU" | "SC" | "KM" | "AO" | "CD" | "TZ";
        description: string;
        photos: string[];
        documents: string[];
        eventType: "ACCIDENT";
        damageAmount?: number | undefined;
        location?: string | undefined;
        policeReportNumber?: string | undefined;
    }, {
        date: string;
        country: "BW" | "ZA" | "NA" | "ZM" | "ZW" | "MZ" | "MW" | "LS" | "SZ" | "MU" | "SC" | "KM" | "AO" | "CD" | "TZ";
        description: string;
        photos: string[];
        documents: string[];
        eventType: "ACCIDENT";
        damageAmount?: number | undefined;
        location?: string | undefined;
        policeReportNumber?: string | undefined;
    }>, z.ZodObject<{
        date: z.ZodString;
        fromOwnerId: z.ZodOptional<z.ZodString>;
        toOwnerId: z.ZodOptional<z.ZodString>;
        fromPartnerId: z.ZodOptional<z.ZodString>;
        toPartnerId: z.ZodOptional<z.ZodString>;
        salePrice: z.ZodOptional<z.ZodNumber>;
        documents: z.ZodArray<z.ZodString, "many">;
        country: z.ZodEnum<["BW", "ZA", "NA", "ZM", "ZW", "MZ", "MW", "LS", "SZ", "MU", "SC", "KM", "AO", "CD", "TZ"]>;
    } & {
        eventType: z.ZodLiteral<"TRANSFER">;
    }, "strip", z.ZodTypeAny, {
        date: string;
        country: "BW" | "ZA" | "NA" | "ZM" | "ZW" | "MZ" | "MW" | "LS" | "SZ" | "MU" | "SC" | "KM" | "AO" | "CD" | "TZ";
        documents: string[];
        eventType: "TRANSFER";
        fromOwnerId?: string | undefined;
        toOwnerId?: string | undefined;
        fromPartnerId?: string | undefined;
        toPartnerId?: string | undefined;
        salePrice?: number | undefined;
    }, {
        date: string;
        country: "BW" | "ZA" | "NA" | "ZM" | "ZW" | "MZ" | "MW" | "LS" | "SZ" | "MU" | "SC" | "KM" | "AO" | "CD" | "TZ";
        documents: string[];
        eventType: "TRANSFER";
        fromOwnerId?: string | undefined;
        toOwnerId?: string | undefined;
        fromPartnerId?: string | undefined;
        toPartnerId?: string | undefined;
        salePrice?: number | undefined;
    }>, z.ZodObject<{
        date: z.ZodString;
        mileage: z.ZodNumber;
        result: z.ZodEnum<["PASS", "FAIL", "CONDITIONAL"]>;
        notes: z.ZodOptional<z.ZodString>;
        photos: z.ZodArray<z.ZodString, "many">;
        documents: z.ZodArray<z.ZodString, "many">;
        inspectorId: z.ZodOptional<z.ZodString>;
        inspectionCenter: z.ZodOptional<z.ZodString>;
        country: z.ZodEnum<["BW", "ZA", "NA", "ZM", "ZW", "MZ", "MW", "LS", "SZ", "MU", "SC", "KM", "AO", "CD", "TZ"]>;
    } & {
        eventType: z.ZodLiteral<"INSPECTION">;
    }, "strip", z.ZodTypeAny, {
        date: string;
        mileage: number;
        country: "BW" | "ZA" | "NA" | "ZM" | "ZW" | "MZ" | "MW" | "LS" | "SZ" | "MU" | "SC" | "KM" | "AO" | "CD" | "TZ";
        photos: string[];
        documents: string[];
        result: "PASS" | "FAIL" | "CONDITIONAL";
        eventType: "INSPECTION";
        notes?: string | undefined;
        inspectorId?: string | undefined;
        inspectionCenter?: string | undefined;
    }, {
        date: string;
        mileage: number;
        country: "BW" | "ZA" | "NA" | "ZM" | "ZW" | "MZ" | "MW" | "LS" | "SZ" | "MU" | "SC" | "KM" | "AO" | "CD" | "TZ";
        photos: string[];
        documents: string[];
        result: "PASS" | "FAIL" | "CONDITIONAL";
        eventType: "INSPECTION";
        notes?: string | undefined;
        inspectorId?: string | undefined;
        inspectionCenter?: string | undefined;
    }>, z.ZodObject<{
        date: z.ZodString;
        claimNumber: z.ZodString;
        damageAmount: z.ZodNumber;
        description: z.ZodString;
        photos: z.ZodArray<z.ZodString, "many">;
        documents: z.ZodArray<z.ZodString, "many">;
        insurerId: z.ZodString;
        status: z.ZodEnum<["SUBMITTED", "ASSESSED", "PAID", "DENIED"]>;
        country: z.ZodEnum<["BW", "ZA", "NA", "ZM", "ZW", "MZ", "MW", "LS", "SZ", "MU", "SC", "KM", "AO", "CD", "TZ"]>;
    } & {
        eventType: z.ZodLiteral<"CLAIM">;
    }, "strip", z.ZodTypeAny, {
        date: string;
        status: "SUBMITTED" | "ASSESSED" | "PAID" | "DENIED";
        country: "BW" | "ZA" | "NA" | "ZM" | "ZW" | "MZ" | "MW" | "LS" | "SZ" | "MU" | "SC" | "KM" | "AO" | "CD" | "TZ";
        description: string;
        photos: string[];
        documents: string[];
        damageAmount: number;
        claimNumber: string;
        insurerId: string;
        eventType: "CLAIM";
    }, {
        date: string;
        status: "SUBMITTED" | "ASSESSED" | "PAID" | "DENIED";
        country: "BW" | "ZA" | "NA" | "ZM" | "ZW" | "MZ" | "MW" | "LS" | "SZ" | "MU" | "SC" | "KM" | "AO" | "CD" | "TZ";
        description: string;
        photos: string[];
        documents: string[];
        damageAmount: number;
        claimNumber: string;
        insurerId: string;
        eventType: "CLAIM";
    }>, z.ZodObject<{
        date: z.ZodString;
        port: z.ZodString;
        clearanceCert: z.ZodString;
        customsValue: z.ZodNumber;
        originCountry: z.ZodEnum<["BW", "ZA", "NA", "ZM", "ZW", "MZ", "MW", "LS", "SZ", "MU", "SC", "KM", "AO", "CD", "TZ"]>;
        destinationCountry: z.ZodEnum<["BW", "ZA", "NA", "ZM", "ZW", "MZ", "MW", "LS", "SZ", "MU", "SC", "KM", "AO", "CD", "TZ"]>;
        documents: z.ZodArray<z.ZodString, "many">;
    } & {
        eventType: z.ZodLiteral<"IMPORT">;
    }, "strip", z.ZodTypeAny, {
        date: string;
        port: string;
        clearanceCert: string;
        customsValue: number;
        documents: string[];
        originCountry: "BW" | "ZA" | "NA" | "ZM" | "ZW" | "MZ" | "MW" | "LS" | "SZ" | "MU" | "SC" | "KM" | "AO" | "CD" | "TZ";
        destinationCountry: "BW" | "ZA" | "NA" | "ZM" | "ZW" | "MZ" | "MW" | "LS" | "SZ" | "MU" | "SC" | "KM" | "AO" | "CD" | "TZ";
        eventType: "IMPORT";
    }, {
        date: string;
        port: string;
        clearanceCert: string;
        customsValue: number;
        documents: string[];
        originCountry: "BW" | "ZA" | "NA" | "ZM" | "ZW" | "MZ" | "MW" | "LS" | "SZ" | "MU" | "SC" | "KM" | "AO" | "CD" | "TZ";
        destinationCountry: "BW" | "ZA" | "NA" | "ZM" | "ZW" | "MZ" | "MW" | "LS" | "SZ" | "MU" | "SC" | "KM" | "AO" | "CD" | "TZ";
        eventType: "IMPORT";
    }>, z.ZodObject<{
        date: z.ZodString;
        policeReportNumber: z.ZodString;
        status: z.ZodEnum<["STOLEN", "RECOVERED", "SCRAPPED"]>;
        documents: z.ZodArray<z.ZodString, "many">;
        country: z.ZodEnum<["BW", "ZA", "NA", "ZM", "ZW", "MZ", "MW", "LS", "SZ", "MU", "SC", "KM", "AO", "CD", "TZ"]>;
    } & {
        eventType: z.ZodLiteral<"THEFT_FLAG">;
    }, "strip", z.ZodTypeAny, {
        date: string;
        status: "STOLEN" | "SCRAPPED" | "RECOVERED";
        country: "BW" | "ZA" | "NA" | "ZM" | "ZW" | "MZ" | "MW" | "LS" | "SZ" | "MU" | "SC" | "KM" | "AO" | "CD" | "TZ";
        documents: string[];
        policeReportNumber: string;
        eventType: "THEFT_FLAG";
    }, {
        date: string;
        status: "STOLEN" | "SCRAPPED" | "RECOVERED";
        country: "BW" | "ZA" | "NA" | "ZM" | "ZW" | "MZ" | "MW" | "LS" | "SZ" | "MU" | "SC" | "KM" | "AO" | "CD" | "TZ";
        documents: string[];
        policeReportNumber: string;
        eventType: "THEFT_FLAG";
    }>, z.ZodObject<{
        originalEventId: z.ZodString;
        verdict: z.ZodEnum<["PENDING", "GOLD_VERIFIED", "REJECTED", "FAKE"]>;
        notes: z.ZodOptional<z.ZodString>;
        adminId: z.ZodString;
    } & {
        eventType: z.ZodLiteral<"VERIFICATION">;
    }, "strip", z.ZodTypeAny, {
        originalEventId: string;
        verdict: "PENDING" | "GOLD_VERIFIED" | "REJECTED" | "FAKE";
        adminId: string;
        eventType: "VERIFICATION";
        notes?: string | undefined;
    }, {
        originalEventId: string;
        verdict: "PENDING" | "GOLD_VERIFIED" | "REJECTED" | "FAKE";
        adminId: string;
        eventType: "VERIFICATION";
        notes?: string | undefined;
    }>]>;
    prevHash: z.ZodString;
    currentHash: z.ZodString;
    batchAnchorHash: z.ZodOptional<z.ZodString>;
    verifiedByAdminId: z.ZodOptional<z.ZodString>;
    verificationStatus: z.ZodEnum<["PENDING", "GOLD_VERIFIED", "REJECTED", "FAKE"]>;
    verificationNotes: z.ZodOptional<z.ZodString>;
    createdAt: z.ZodString;
    updatedAt: z.ZodString;
}, "strip", z.ZodTypeAny, {
    vin: string;
    id: string;
    createdAt: string;
    updatedAt: string;
    eventType: "SERVICE" | "ACCIDENT" | "TRANSFER" | "INSPECTION" | "CLAIM" | "IMPORT" | "THEFT_FLAG" | "VERIFICATION";
    actor: {
        role: "BUYER" | "OWNER" | "INSURER" | "MECHANIC" | "ADMIN" | "GARAGE" | "DEALERSHIP" | "GOVT";
        verifiedByAdminId?: string | undefined;
        userId?: string | undefined;
        partnerId?: string | undefined;
    };
    payload: {
        date: string;
        mileage: number;
        country: "BW" | "ZA" | "NA" | "ZM" | "ZW" | "MZ" | "MW" | "LS" | "SZ" | "MU" | "SC" | "KM" | "AO" | "CD" | "TZ";
        description: string;
        photos: string[];
        documents: string[];
        eventType: "SERVICE";
        parts?: string[] | undefined;
        labourHours?: number | undefined;
        garageName?: string | undefined;
        cost?: number | undefined;
        garageId?: string | undefined;
    } | {
        date: string;
        country: "BW" | "ZA" | "NA" | "ZM" | "ZW" | "MZ" | "MW" | "LS" | "SZ" | "MU" | "SC" | "KM" | "AO" | "CD" | "TZ";
        description: string;
        photos: string[];
        documents: string[];
        eventType: "ACCIDENT";
        damageAmount?: number | undefined;
        location?: string | undefined;
        policeReportNumber?: string | undefined;
    } | {
        date: string;
        country: "BW" | "ZA" | "NA" | "ZM" | "ZW" | "MZ" | "MW" | "LS" | "SZ" | "MU" | "SC" | "KM" | "AO" | "CD" | "TZ";
        documents: string[];
        eventType: "TRANSFER";
        fromOwnerId?: string | undefined;
        toOwnerId?: string | undefined;
        fromPartnerId?: string | undefined;
        toPartnerId?: string | undefined;
        salePrice?: number | undefined;
    } | {
        date: string;
        mileage: number;
        country: "BW" | "ZA" | "NA" | "ZM" | "ZW" | "MZ" | "MW" | "LS" | "SZ" | "MU" | "SC" | "KM" | "AO" | "CD" | "TZ";
        photos: string[];
        documents: string[];
        result: "PASS" | "FAIL" | "CONDITIONAL";
        eventType: "INSPECTION";
        notes?: string | undefined;
        inspectorId?: string | undefined;
        inspectionCenter?: string | undefined;
    } | {
        date: string;
        status: "SUBMITTED" | "ASSESSED" | "PAID" | "DENIED";
        country: "BW" | "ZA" | "NA" | "ZM" | "ZW" | "MZ" | "MW" | "LS" | "SZ" | "MU" | "SC" | "KM" | "AO" | "CD" | "TZ";
        description: string;
        photos: string[];
        documents: string[];
        damageAmount: number;
        claimNumber: string;
        insurerId: string;
        eventType: "CLAIM";
    } | {
        date: string;
        port: string;
        clearanceCert: string;
        customsValue: number;
        documents: string[];
        originCountry: "BW" | "ZA" | "NA" | "ZM" | "ZW" | "MZ" | "MW" | "LS" | "SZ" | "MU" | "SC" | "KM" | "AO" | "CD" | "TZ";
        destinationCountry: "BW" | "ZA" | "NA" | "ZM" | "ZW" | "MZ" | "MW" | "LS" | "SZ" | "MU" | "SC" | "KM" | "AO" | "CD" | "TZ";
        eventType: "IMPORT";
    } | {
        date: string;
        status: "STOLEN" | "SCRAPPED" | "RECOVERED";
        country: "BW" | "ZA" | "NA" | "ZM" | "ZW" | "MZ" | "MW" | "LS" | "SZ" | "MU" | "SC" | "KM" | "AO" | "CD" | "TZ";
        documents: string[];
        policeReportNumber: string;
        eventType: "THEFT_FLAG";
    } | {
        originalEventId: string;
        verdict: "PENDING" | "GOLD_VERIFIED" | "REJECTED" | "FAKE";
        adminId: string;
        eventType: "VERIFICATION";
        notes?: string | undefined;
    };
    prevHash: string;
    currentHash: string;
    verificationStatus: "PENDING" | "GOLD_VERIFIED" | "REJECTED" | "FAKE";
    verifiedByAdminId?: string | undefined;
    batchAnchorHash?: string | undefined;
    verificationNotes?: string | undefined;
}, {
    vin: string;
    id: string;
    createdAt: string;
    updatedAt: string;
    eventType: "SERVICE" | "ACCIDENT" | "TRANSFER" | "INSPECTION" | "CLAIM" | "IMPORT" | "THEFT_FLAG" | "VERIFICATION";
    actor: {
        role: "BUYER" | "OWNER" | "INSURER" | "MECHANIC" | "ADMIN" | "GARAGE" | "DEALERSHIP" | "GOVT";
        verifiedByAdminId?: string | undefined;
        userId?: string | undefined;
        partnerId?: string | undefined;
    };
    payload: {
        date: string;
        mileage: number;
        country: "BW" | "ZA" | "NA" | "ZM" | "ZW" | "MZ" | "MW" | "LS" | "SZ" | "MU" | "SC" | "KM" | "AO" | "CD" | "TZ";
        description: string;
        photos: string[];
        documents: string[];
        eventType: "SERVICE";
        parts?: string[] | undefined;
        labourHours?: number | undefined;
        garageName?: string | undefined;
        cost?: number | undefined;
        garageId?: string | undefined;
    } | {
        date: string;
        country: "BW" | "ZA" | "NA" | "ZM" | "ZW" | "MZ" | "MW" | "LS" | "SZ" | "MU" | "SC" | "KM" | "AO" | "CD" | "TZ";
        description: string;
        photos: string[];
        documents: string[];
        eventType: "ACCIDENT";
        damageAmount?: number | undefined;
        location?: string | undefined;
        policeReportNumber?: string | undefined;
    } | {
        date: string;
        country: "BW" | "ZA" | "NA" | "ZM" | "ZW" | "MZ" | "MW" | "LS" | "SZ" | "MU" | "SC" | "KM" | "AO" | "CD" | "TZ";
        documents: string[];
        eventType: "TRANSFER";
        fromOwnerId?: string | undefined;
        toOwnerId?: string | undefined;
        fromPartnerId?: string | undefined;
        toPartnerId?: string | undefined;
        salePrice?: number | undefined;
    } | {
        date: string;
        mileage: number;
        country: "BW" | "ZA" | "NA" | "ZM" | "ZW" | "MZ" | "MW" | "LS" | "SZ" | "MU" | "SC" | "KM" | "AO" | "CD" | "TZ";
        photos: string[];
        documents: string[];
        result: "PASS" | "FAIL" | "CONDITIONAL";
        eventType: "INSPECTION";
        notes?: string | undefined;
        inspectorId?: string | undefined;
        inspectionCenter?: string | undefined;
    } | {
        date: string;
        status: "SUBMITTED" | "ASSESSED" | "PAID" | "DENIED";
        country: "BW" | "ZA" | "NA" | "ZM" | "ZW" | "MZ" | "MW" | "LS" | "SZ" | "MU" | "SC" | "KM" | "AO" | "CD" | "TZ";
        description: string;
        photos: string[];
        documents: string[];
        damageAmount: number;
        claimNumber: string;
        insurerId: string;
        eventType: "CLAIM";
    } | {
        date: string;
        port: string;
        clearanceCert: string;
        customsValue: number;
        documents: string[];
        originCountry: "BW" | "ZA" | "NA" | "ZM" | "ZW" | "MZ" | "MW" | "LS" | "SZ" | "MU" | "SC" | "KM" | "AO" | "CD" | "TZ";
        destinationCountry: "BW" | "ZA" | "NA" | "ZM" | "ZW" | "MZ" | "MW" | "LS" | "SZ" | "MU" | "SC" | "KM" | "AO" | "CD" | "TZ";
        eventType: "IMPORT";
    } | {
        date: string;
        status: "STOLEN" | "SCRAPPED" | "RECOVERED";
        country: "BW" | "ZA" | "NA" | "ZM" | "ZW" | "MZ" | "MW" | "LS" | "SZ" | "MU" | "SC" | "KM" | "AO" | "CD" | "TZ";
        documents: string[];
        policeReportNumber: string;
        eventType: "THEFT_FLAG";
    } | {
        originalEventId: string;
        verdict: "PENDING" | "GOLD_VERIFIED" | "REJECTED" | "FAKE";
        adminId: string;
        eventType: "VERIFICATION";
        notes?: string | undefined;
    };
    prevHash: string;
    currentHash: string;
    verificationStatus: "PENDING" | "GOLD_VERIFIED" | "REJECTED" | "FAKE";
    verifiedByAdminId?: string | undefined;
    batchAnchorHash?: string | undefined;
    verificationNotes?: string | undefined;
}>;
export type VehicleEvent = z.infer<typeof VehicleEventSchema>;
export declare const CreateVehicleEventSchema: z.ZodObject<Omit<{
    id: z.ZodString;
    vin: z.ZodString;
    eventType: z.ZodEnum<["SERVICE", "ACCIDENT", "TRANSFER", "INSPECTION", "CLAIM", "IMPORT", "THEFT_FLAG", "VERIFICATION"]>;
    actor: z.ZodObject<{
        role: z.ZodUnion<[z.ZodEnum<["BUYER", "OWNER", "INSURER", "MECHANIC", "ADMIN"]>, z.ZodEnum<["INSURER", "GARAGE", "DEALERSHIP", "GOVT"]>]>;
        userId: z.ZodOptional<z.ZodString>;
        partnerId: z.ZodOptional<z.ZodString>;
        verifiedByAdminId: z.ZodOptional<z.ZodString>;
    }, "strip", z.ZodTypeAny, {
        role: "BUYER" | "OWNER" | "INSURER" | "MECHANIC" | "ADMIN" | "GARAGE" | "DEALERSHIP" | "GOVT";
        verifiedByAdminId?: string | undefined;
        userId?: string | undefined;
        partnerId?: string | undefined;
    }, {
        role: "BUYER" | "OWNER" | "INSURER" | "MECHANIC" | "ADMIN" | "GARAGE" | "DEALERSHIP" | "GOVT";
        verifiedByAdminId?: string | undefined;
        userId?: string | undefined;
        partnerId?: string | undefined;
    }>;
    payload: z.ZodDiscriminatedUnion<"eventType", [z.ZodObject<{
        date: z.ZodString;
        mileage: z.ZodNumber;
        description: z.ZodString;
        parts: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
        labourHours: z.ZodOptional<z.ZodNumber>;
        cost: z.ZodOptional<z.ZodNumber>;
        photos: z.ZodArray<z.ZodString, "many">;
        documents: z.ZodArray<z.ZodString, "many">;
        garageId: z.ZodOptional<z.ZodString>;
        garageName: z.ZodOptional<z.ZodString>;
        country: z.ZodEnum<["BW", "ZA", "NA", "ZM", "ZW", "MZ", "MW", "LS", "SZ", "MU", "SC", "KM", "AO", "CD", "TZ"]>;
    } & {
        eventType: z.ZodLiteral<"SERVICE">;
    }, "strip", z.ZodTypeAny, {
        date: string;
        mileage: number;
        country: "BW" | "ZA" | "NA" | "ZM" | "ZW" | "MZ" | "MW" | "LS" | "SZ" | "MU" | "SC" | "KM" | "AO" | "CD" | "TZ";
        description: string;
        photos: string[];
        documents: string[];
        eventType: "SERVICE";
        parts?: string[] | undefined;
        labourHours?: number | undefined;
        garageName?: string | undefined;
        cost?: number | undefined;
        garageId?: string | undefined;
    }, {
        date: string;
        mileage: number;
        country: "BW" | "ZA" | "NA" | "ZM" | "ZW" | "MZ" | "MW" | "LS" | "SZ" | "MU" | "SC" | "KM" | "AO" | "CD" | "TZ";
        description: string;
        photos: string[];
        documents: string[];
        eventType: "SERVICE";
        parts?: string[] | undefined;
        labourHours?: number | undefined;
        garageName?: string | undefined;
        cost?: number | undefined;
        garageId?: string | undefined;
    }>, z.ZodObject<{
        date: z.ZodString;
        description: z.ZodString;
        damageAmount: z.ZodOptional<z.ZodNumber>;
        photos: z.ZodArray<z.ZodString, "many">;
        documents: z.ZodArray<z.ZodString, "many">;
        location: z.ZodOptional<z.ZodString>;
        policeReportNumber: z.ZodOptional<z.ZodString>;
        country: z.ZodEnum<["BW", "ZA", "NA", "ZM", "ZW", "MZ", "MW", "LS", "SZ", "MU", "SC", "KM", "AO", "CD", "TZ"]>;
    } & {
        eventType: z.ZodLiteral<"ACCIDENT">;
    }, "strip", z.ZodTypeAny, {
        date: string;
        country: "BW" | "ZA" | "NA" | "ZM" | "ZW" | "MZ" | "MW" | "LS" | "SZ" | "MU" | "SC" | "KM" | "AO" | "CD" | "TZ";
        description: string;
        photos: string[];
        documents: string[];
        eventType: "ACCIDENT";
        damageAmount?: number | undefined;
        location?: string | undefined;
        policeReportNumber?: string | undefined;
    }, {
        date: string;
        country: "BW" | "ZA" | "NA" | "ZM" | "ZW" | "MZ" | "MW" | "LS" | "SZ" | "MU" | "SC" | "KM" | "AO" | "CD" | "TZ";
        description: string;
        photos: string[];
        documents: string[];
        eventType: "ACCIDENT";
        damageAmount?: number | undefined;
        location?: string | undefined;
        policeReportNumber?: string | undefined;
    }>, z.ZodObject<{
        date: z.ZodString;
        fromOwnerId: z.ZodOptional<z.ZodString>;
        toOwnerId: z.ZodOptional<z.ZodString>;
        fromPartnerId: z.ZodOptional<z.ZodString>;
        toPartnerId: z.ZodOptional<z.ZodString>;
        salePrice: z.ZodOptional<z.ZodNumber>;
        documents: z.ZodArray<z.ZodString, "many">;
        country: z.ZodEnum<["BW", "ZA", "NA", "ZM", "ZW", "MZ", "MW", "LS", "SZ", "MU", "SC", "KM", "AO", "CD", "TZ"]>;
    } & {
        eventType: z.ZodLiteral<"TRANSFER">;
    }, "strip", z.ZodTypeAny, {
        date: string;
        country: "BW" | "ZA" | "NA" | "ZM" | "ZW" | "MZ" | "MW" | "LS" | "SZ" | "MU" | "SC" | "KM" | "AO" | "CD" | "TZ";
        documents: string[];
        eventType: "TRANSFER";
        fromOwnerId?: string | undefined;
        toOwnerId?: string | undefined;
        fromPartnerId?: string | undefined;
        toPartnerId?: string | undefined;
        salePrice?: number | undefined;
    }, {
        date: string;
        country: "BW" | "ZA" | "NA" | "ZM" | "ZW" | "MZ" | "MW" | "LS" | "SZ" | "MU" | "SC" | "KM" | "AO" | "CD" | "TZ";
        documents: string[];
        eventType: "TRANSFER";
        fromOwnerId?: string | undefined;
        toOwnerId?: string | undefined;
        fromPartnerId?: string | undefined;
        toPartnerId?: string | undefined;
        salePrice?: number | undefined;
    }>, z.ZodObject<{
        date: z.ZodString;
        mileage: z.ZodNumber;
        result: z.ZodEnum<["PASS", "FAIL", "CONDITIONAL"]>;
        notes: z.ZodOptional<z.ZodString>;
        photos: z.ZodArray<z.ZodString, "many">;
        documents: z.ZodArray<z.ZodString, "many">;
        inspectorId: z.ZodOptional<z.ZodString>;
        inspectionCenter: z.ZodOptional<z.ZodString>;
        country: z.ZodEnum<["BW", "ZA", "NA", "ZM", "ZW", "MZ", "MW", "LS", "SZ", "MU", "SC", "KM", "AO", "CD", "TZ"]>;
    } & {
        eventType: z.ZodLiteral<"INSPECTION">;
    }, "strip", z.ZodTypeAny, {
        date: string;
        mileage: number;
        country: "BW" | "ZA" | "NA" | "ZM" | "ZW" | "MZ" | "MW" | "LS" | "SZ" | "MU" | "SC" | "KM" | "AO" | "CD" | "TZ";
        photos: string[];
        documents: string[];
        result: "PASS" | "FAIL" | "CONDITIONAL";
        eventType: "INSPECTION";
        notes?: string | undefined;
        inspectorId?: string | undefined;
        inspectionCenter?: string | undefined;
    }, {
        date: string;
        mileage: number;
        country: "BW" | "ZA" | "NA" | "ZM" | "ZW" | "MZ" | "MW" | "LS" | "SZ" | "MU" | "SC" | "KM" | "AO" | "CD" | "TZ";
        photos: string[];
        documents: string[];
        result: "PASS" | "FAIL" | "CONDITIONAL";
        eventType: "INSPECTION";
        notes?: string | undefined;
        inspectorId?: string | undefined;
        inspectionCenter?: string | undefined;
    }>, z.ZodObject<{
        date: z.ZodString;
        claimNumber: z.ZodString;
        damageAmount: z.ZodNumber;
        description: z.ZodString;
        photos: z.ZodArray<z.ZodString, "many">;
        documents: z.ZodArray<z.ZodString, "many">;
        insurerId: z.ZodString;
        status: z.ZodEnum<["SUBMITTED", "ASSESSED", "PAID", "DENIED"]>;
        country: z.ZodEnum<["BW", "ZA", "NA", "ZM", "ZW", "MZ", "MW", "LS", "SZ", "MU", "SC", "KM", "AO", "CD", "TZ"]>;
    } & {
        eventType: z.ZodLiteral<"CLAIM">;
    }, "strip", z.ZodTypeAny, {
        date: string;
        status: "SUBMITTED" | "ASSESSED" | "PAID" | "DENIED";
        country: "BW" | "ZA" | "NA" | "ZM" | "ZW" | "MZ" | "MW" | "LS" | "SZ" | "MU" | "SC" | "KM" | "AO" | "CD" | "TZ";
        description: string;
        photos: string[];
        documents: string[];
        damageAmount: number;
        claimNumber: string;
        insurerId: string;
        eventType: "CLAIM";
    }, {
        date: string;
        status: "SUBMITTED" | "ASSESSED" | "PAID" | "DENIED";
        country: "BW" | "ZA" | "NA" | "ZM" | "ZW" | "MZ" | "MW" | "LS" | "SZ" | "MU" | "SC" | "KM" | "AO" | "CD" | "TZ";
        description: string;
        photos: string[];
        documents: string[];
        damageAmount: number;
        claimNumber: string;
        insurerId: string;
        eventType: "CLAIM";
    }>, z.ZodObject<{
        date: z.ZodString;
        port: z.ZodString;
        clearanceCert: z.ZodString;
        customsValue: z.ZodNumber;
        originCountry: z.ZodEnum<["BW", "ZA", "NA", "ZM", "ZW", "MZ", "MW", "LS", "SZ", "MU", "SC", "KM", "AO", "CD", "TZ"]>;
        destinationCountry: z.ZodEnum<["BW", "ZA", "NA", "ZM", "ZW", "MZ", "MW", "LS", "SZ", "MU", "SC", "KM", "AO", "CD", "TZ"]>;
        documents: z.ZodArray<z.ZodString, "many">;
    } & {
        eventType: z.ZodLiteral<"IMPORT">;
    }, "strip", z.ZodTypeAny, {
        date: string;
        port: string;
        clearanceCert: string;
        customsValue: number;
        documents: string[];
        originCountry: "BW" | "ZA" | "NA" | "ZM" | "ZW" | "MZ" | "MW" | "LS" | "SZ" | "MU" | "SC" | "KM" | "AO" | "CD" | "TZ";
        destinationCountry: "BW" | "ZA" | "NA" | "ZM" | "ZW" | "MZ" | "MW" | "LS" | "SZ" | "MU" | "SC" | "KM" | "AO" | "CD" | "TZ";
        eventType: "IMPORT";
    }, {
        date: string;
        port: string;
        clearanceCert: string;
        customsValue: number;
        documents: string[];
        originCountry: "BW" | "ZA" | "NA" | "ZM" | "ZW" | "MZ" | "MW" | "LS" | "SZ" | "MU" | "SC" | "KM" | "AO" | "CD" | "TZ";
        destinationCountry: "BW" | "ZA" | "NA" | "ZM" | "ZW" | "MZ" | "MW" | "LS" | "SZ" | "MU" | "SC" | "KM" | "AO" | "CD" | "TZ";
        eventType: "IMPORT";
    }>, z.ZodObject<{
        date: z.ZodString;
        policeReportNumber: z.ZodString;
        status: z.ZodEnum<["STOLEN", "RECOVERED", "SCRAPPED"]>;
        documents: z.ZodArray<z.ZodString, "many">;
        country: z.ZodEnum<["BW", "ZA", "NA", "ZM", "ZW", "MZ", "MW", "LS", "SZ", "MU", "SC", "KM", "AO", "CD", "TZ"]>;
    } & {
        eventType: z.ZodLiteral<"THEFT_FLAG">;
    }, "strip", z.ZodTypeAny, {
        date: string;
        status: "STOLEN" | "SCRAPPED" | "RECOVERED";
        country: "BW" | "ZA" | "NA" | "ZM" | "ZW" | "MZ" | "MW" | "LS" | "SZ" | "MU" | "SC" | "KM" | "AO" | "CD" | "TZ";
        documents: string[];
        policeReportNumber: string;
        eventType: "THEFT_FLAG";
    }, {
        date: string;
        status: "STOLEN" | "SCRAPPED" | "RECOVERED";
        country: "BW" | "ZA" | "NA" | "ZM" | "ZW" | "MZ" | "MW" | "LS" | "SZ" | "MU" | "SC" | "KM" | "AO" | "CD" | "TZ";
        documents: string[];
        policeReportNumber: string;
        eventType: "THEFT_FLAG";
    }>, z.ZodObject<{
        originalEventId: z.ZodString;
        verdict: z.ZodEnum<["PENDING", "GOLD_VERIFIED", "REJECTED", "FAKE"]>;
        notes: z.ZodOptional<z.ZodString>;
        adminId: z.ZodString;
    } & {
        eventType: z.ZodLiteral<"VERIFICATION">;
    }, "strip", z.ZodTypeAny, {
        originalEventId: string;
        verdict: "PENDING" | "GOLD_VERIFIED" | "REJECTED" | "FAKE";
        adminId: string;
        eventType: "VERIFICATION";
        notes?: string | undefined;
    }, {
        originalEventId: string;
        verdict: "PENDING" | "GOLD_VERIFIED" | "REJECTED" | "FAKE";
        adminId: string;
        eventType: "VERIFICATION";
        notes?: string | undefined;
    }>]>;
    prevHash: z.ZodString;
    currentHash: z.ZodString;
    batchAnchorHash: z.ZodOptional<z.ZodString>;
    verifiedByAdminId: z.ZodOptional<z.ZodString>;
    verificationStatus: z.ZodEnum<["PENDING", "GOLD_VERIFIED", "REJECTED", "FAKE"]>;
    verificationNotes: z.ZodOptional<z.ZodString>;
    createdAt: z.ZodString;
    updatedAt: z.ZodString;
}, "id" | "createdAt" | "updatedAt" | "verifiedByAdminId" | "currentHash" | "batchAnchorHash" | "verificationStatus" | "verificationNotes">, "strip", z.ZodTypeAny, {
    vin: string;
    eventType: "SERVICE" | "ACCIDENT" | "TRANSFER" | "INSPECTION" | "CLAIM" | "IMPORT" | "THEFT_FLAG" | "VERIFICATION";
    actor: {
        role: "BUYER" | "OWNER" | "INSURER" | "MECHANIC" | "ADMIN" | "GARAGE" | "DEALERSHIP" | "GOVT";
        verifiedByAdminId?: string | undefined;
        userId?: string | undefined;
        partnerId?: string | undefined;
    };
    payload: {
        date: string;
        mileage: number;
        country: "BW" | "ZA" | "NA" | "ZM" | "ZW" | "MZ" | "MW" | "LS" | "SZ" | "MU" | "SC" | "KM" | "AO" | "CD" | "TZ";
        description: string;
        photos: string[];
        documents: string[];
        eventType: "SERVICE";
        parts?: string[] | undefined;
        labourHours?: number | undefined;
        garageName?: string | undefined;
        cost?: number | undefined;
        garageId?: string | undefined;
    } | {
        date: string;
        country: "BW" | "ZA" | "NA" | "ZM" | "ZW" | "MZ" | "MW" | "LS" | "SZ" | "MU" | "SC" | "KM" | "AO" | "CD" | "TZ";
        description: string;
        photos: string[];
        documents: string[];
        eventType: "ACCIDENT";
        damageAmount?: number | undefined;
        location?: string | undefined;
        policeReportNumber?: string | undefined;
    } | {
        date: string;
        country: "BW" | "ZA" | "NA" | "ZM" | "ZW" | "MZ" | "MW" | "LS" | "SZ" | "MU" | "SC" | "KM" | "AO" | "CD" | "TZ";
        documents: string[];
        eventType: "TRANSFER";
        fromOwnerId?: string | undefined;
        toOwnerId?: string | undefined;
        fromPartnerId?: string | undefined;
        toPartnerId?: string | undefined;
        salePrice?: number | undefined;
    } | {
        date: string;
        mileage: number;
        country: "BW" | "ZA" | "NA" | "ZM" | "ZW" | "MZ" | "MW" | "LS" | "SZ" | "MU" | "SC" | "KM" | "AO" | "CD" | "TZ";
        photos: string[];
        documents: string[];
        result: "PASS" | "FAIL" | "CONDITIONAL";
        eventType: "INSPECTION";
        notes?: string | undefined;
        inspectorId?: string | undefined;
        inspectionCenter?: string | undefined;
    } | {
        date: string;
        status: "SUBMITTED" | "ASSESSED" | "PAID" | "DENIED";
        country: "BW" | "ZA" | "NA" | "ZM" | "ZW" | "MZ" | "MW" | "LS" | "SZ" | "MU" | "SC" | "KM" | "AO" | "CD" | "TZ";
        description: string;
        photos: string[];
        documents: string[];
        damageAmount: number;
        claimNumber: string;
        insurerId: string;
        eventType: "CLAIM";
    } | {
        date: string;
        port: string;
        clearanceCert: string;
        customsValue: number;
        documents: string[];
        originCountry: "BW" | "ZA" | "NA" | "ZM" | "ZW" | "MZ" | "MW" | "LS" | "SZ" | "MU" | "SC" | "KM" | "AO" | "CD" | "TZ";
        destinationCountry: "BW" | "ZA" | "NA" | "ZM" | "ZW" | "MZ" | "MW" | "LS" | "SZ" | "MU" | "SC" | "KM" | "AO" | "CD" | "TZ";
        eventType: "IMPORT";
    } | {
        date: string;
        status: "STOLEN" | "SCRAPPED" | "RECOVERED";
        country: "BW" | "ZA" | "NA" | "ZM" | "ZW" | "MZ" | "MW" | "LS" | "SZ" | "MU" | "SC" | "KM" | "AO" | "CD" | "TZ";
        documents: string[];
        policeReportNumber: string;
        eventType: "THEFT_FLAG";
    } | {
        originalEventId: string;
        verdict: "PENDING" | "GOLD_VERIFIED" | "REJECTED" | "FAKE";
        adminId: string;
        eventType: "VERIFICATION";
        notes?: string | undefined;
    };
    prevHash: string;
}, {
    vin: string;
    eventType: "SERVICE" | "ACCIDENT" | "TRANSFER" | "INSPECTION" | "CLAIM" | "IMPORT" | "THEFT_FLAG" | "VERIFICATION";
    actor: {
        role: "BUYER" | "OWNER" | "INSURER" | "MECHANIC" | "ADMIN" | "GARAGE" | "DEALERSHIP" | "GOVT";
        verifiedByAdminId?: string | undefined;
        userId?: string | undefined;
        partnerId?: string | undefined;
    };
    payload: {
        date: string;
        mileage: number;
        country: "BW" | "ZA" | "NA" | "ZM" | "ZW" | "MZ" | "MW" | "LS" | "SZ" | "MU" | "SC" | "KM" | "AO" | "CD" | "TZ";
        description: string;
        photos: string[];
        documents: string[];
        eventType: "SERVICE";
        parts?: string[] | undefined;
        labourHours?: number | undefined;
        garageName?: string | undefined;
        cost?: number | undefined;
        garageId?: string | undefined;
    } | {
        date: string;
        country: "BW" | "ZA" | "NA" | "ZM" | "ZW" | "MZ" | "MW" | "LS" | "SZ" | "MU" | "SC" | "KM" | "AO" | "CD" | "TZ";
        description: string;
        photos: string[];
        documents: string[];
        eventType: "ACCIDENT";
        damageAmount?: number | undefined;
        location?: string | undefined;
        policeReportNumber?: string | undefined;
    } | {
        date: string;
        country: "BW" | "ZA" | "NA" | "ZM" | "ZW" | "MZ" | "MW" | "LS" | "SZ" | "MU" | "SC" | "KM" | "AO" | "CD" | "TZ";
        documents: string[];
        eventType: "TRANSFER";
        fromOwnerId?: string | undefined;
        toOwnerId?: string | undefined;
        fromPartnerId?: string | undefined;
        toPartnerId?: string | undefined;
        salePrice?: number | undefined;
    } | {
        date: string;
        mileage: number;
        country: "BW" | "ZA" | "NA" | "ZM" | "ZW" | "MZ" | "MW" | "LS" | "SZ" | "MU" | "SC" | "KM" | "AO" | "CD" | "TZ";
        photos: string[];
        documents: string[];
        result: "PASS" | "FAIL" | "CONDITIONAL";
        eventType: "INSPECTION";
        notes?: string | undefined;
        inspectorId?: string | undefined;
        inspectionCenter?: string | undefined;
    } | {
        date: string;
        status: "SUBMITTED" | "ASSESSED" | "PAID" | "DENIED";
        country: "BW" | "ZA" | "NA" | "ZM" | "ZW" | "MZ" | "MW" | "LS" | "SZ" | "MU" | "SC" | "KM" | "AO" | "CD" | "TZ";
        description: string;
        photos: string[];
        documents: string[];
        damageAmount: number;
        claimNumber: string;
        insurerId: string;
        eventType: "CLAIM";
    } | {
        date: string;
        port: string;
        clearanceCert: string;
        customsValue: number;
        documents: string[];
        originCountry: "BW" | "ZA" | "NA" | "ZM" | "ZW" | "MZ" | "MW" | "LS" | "SZ" | "MU" | "SC" | "KM" | "AO" | "CD" | "TZ";
        destinationCountry: "BW" | "ZA" | "NA" | "ZM" | "ZW" | "MZ" | "MW" | "LS" | "SZ" | "MU" | "SC" | "KM" | "AO" | "CD" | "TZ";
        eventType: "IMPORT";
    } | {
        date: string;
        status: "STOLEN" | "SCRAPPED" | "RECOVERED";
        country: "BW" | "ZA" | "NA" | "ZM" | "ZW" | "MZ" | "MW" | "LS" | "SZ" | "MU" | "SC" | "KM" | "AO" | "CD" | "TZ";
        documents: string[];
        policeReportNumber: string;
        eventType: "THEFT_FLAG";
    } | {
        originalEventId: string;
        verdict: "PENDING" | "GOLD_VERIFIED" | "REJECTED" | "FAKE";
        adminId: string;
        eventType: "VERIFICATION";
        notes?: string | undefined;
    };
    prevHash: string;
}>;
export type CreateVehicleEvent = z.infer<typeof CreateVehicleEventSchema>;
export declare const PaymentSchema: z.ZodObject<{
    id: z.ZodString;
    userId: z.ZodString;
    vin: z.ZodString;
    amount: z.ZodNumber;
    method: z.ZodEnum<["ORANGE_MONEY", "MYZAKA", "CARD"]>;
    status: z.ZodEnum<["PENDING", "COMPLETED", "FAILED", "REFUNDED", "EXPIRED"]>;
    providerRef: z.ZodOptional<z.ZodString>;
    webhookData: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodUnknown>>;
    completedAt: z.ZodOptional<z.ZodString>;
    createdAt: z.ZodString;
    updatedAt: z.ZodString;
}, "strip", z.ZodTypeAny, {
    vin: string;
    status: "PENDING" | "COMPLETED" | "FAILED" | "REFUNDED" | "EXPIRED";
    id: string;
    createdAt: string;
    updatedAt: string;
    userId: string;
    amount: number;
    method: "ORANGE_MONEY" | "MYZAKA" | "CARD";
    providerRef?: string | undefined;
    webhookData?: Record<string, unknown> | undefined;
    completedAt?: string | undefined;
}, {
    vin: string;
    status: "PENDING" | "COMPLETED" | "FAILED" | "REFUNDED" | "EXPIRED";
    id: string;
    createdAt: string;
    updatedAt: string;
    userId: string;
    amount: number;
    method: "ORANGE_MONEY" | "MYZAKA" | "CARD";
    providerRef?: string | undefined;
    webhookData?: Record<string, unknown> | undefined;
    completedAt?: string | undefined;
}>;
export type Payment = z.infer<typeof PaymentSchema>;
export declare const InitiatePaymentSchema: z.ZodObject<{
    vin: z.ZodString;
    method: z.ZodEnum<["ORANGE_MONEY", "MYZAKA", "CARD"]>;
    userId: z.ZodOptional<z.ZodString>;
}, "strip", z.ZodTypeAny, {
    vin: string;
    method: "ORANGE_MONEY" | "MYZAKA" | "CARD";
    userId?: string | undefined;
}, {
    vin: string;
    method: "ORANGE_MONEY" | "MYZAKA" | "CARD";
    userId?: string | undefined;
}>;
export type InitiatePayment = z.infer<typeof InitiatePaymentSchema>;
export declare const ReportFlagSchema: z.ZodObject<{
    type: z.ZodUnion<[z.ZodEnum<["ODOMETER_ROLLBACK", "OWNERSHIP_CHURN", "CLAIM_PATTERN", "IMPORT_MISMATCH", "CONFLICTING_RECORDS", "MILEAGE_FLATLINE", "IMPOSSIBLE_MILEAGE_JUMP"]>, z.ZodLiteral<"DATA_GAP">, z.ZodLiteral<"UNVERIFIED_EVENT">]>;
    severity: z.ZodEnum<["INFO", "WARNING", "CRITICAL"]>;
    message: z.ZodString;
    evidence: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
}, "strip", z.ZodTypeAny, {
    message: string;
    type: "ODOMETER_ROLLBACK" | "OWNERSHIP_CHURN" | "CLAIM_PATTERN" | "IMPORT_MISMATCH" | "CONFLICTING_RECORDS" | "MILEAGE_FLATLINE" | "IMPOSSIBLE_MILEAGE_JUMP" | "DATA_GAP" | "UNVERIFIED_EVENT";
    severity: "INFO" | "WARNING" | "CRITICAL";
    evidence?: string[] | undefined;
}, {
    message: string;
    type: "ODOMETER_ROLLBACK" | "OWNERSHIP_CHURN" | "CLAIM_PATTERN" | "IMPORT_MISMATCH" | "CONFLICTING_RECORDS" | "MILEAGE_FLATLINE" | "IMPOSSIBLE_MILEAGE_JUMP" | "DATA_GAP" | "UNVERIFIED_EVENT";
    severity: "INFO" | "WARNING" | "CRITICAL";
    evidence?: string[] | undefined;
}>;
export declare const AppraisalDriverSchema: z.ZodObject<{
    factor: z.ZodEnum<["verified_dealer_service", "independent_service", "single_owner", "low_mileage_for_age", "high_mileage_for_age", "minor_accident_repaired", "major_accident_repaired", "structural_damage", "theft_recovery", "imported_vehicle", "missing_history_gap", "consistent_mileage", "inconsistent_mileage", "multiple_claims", "verified_inspection"]>;
    impactThebe: z.ZodNumber;
    direction: z.ZodEnum<["POSITIVE", "NEGATIVE"]>;
    description: z.ZodString;
}, "strip", z.ZodTypeAny, {
    description: string;
    factor: "verified_dealer_service" | "independent_service" | "single_owner" | "low_mileage_for_age" | "high_mileage_for_age" | "minor_accident_repaired" | "major_accident_repaired" | "structural_damage" | "theft_recovery" | "imported_vehicle" | "missing_history_gap" | "consistent_mileage" | "inconsistent_mileage" | "multiple_claims" | "verified_inspection";
    impactThebe: number;
    direction: "POSITIVE" | "NEGATIVE";
}, {
    description: string;
    factor: "verified_dealer_service" | "independent_service" | "single_owner" | "low_mileage_for_age" | "high_mileage_for_age" | "minor_accident_repaired" | "major_accident_repaired" | "structural_damage" | "theft_recovery" | "imported_vehicle" | "missing_history_gap" | "consistent_mileage" | "inconsistent_mileage" | "multiple_claims" | "verified_inspection";
    impactThebe: number;
    direction: "POSITIVE" | "NEGATIVE";
}>;
export declare const AppraisalSummarySchema: z.ZodObject<{
    valueRange: z.ZodObject<{
        min: z.ZodNumber;
        max: z.ZodNumber;
        currency: z.ZodLiteral<"BWP">;
    }, "strip", z.ZodTypeAny, {
        min: number;
        max: number;
        currency: "BWP";
    }, {
        min: number;
        max: number;
        currency: "BWP";
    }>;
    confidence: z.ZodNumber;
    drivers: z.ZodArray<z.ZodObject<{
        factor: z.ZodEnum<["verified_dealer_service", "independent_service", "single_owner", "low_mileage_for_age", "high_mileage_for_age", "minor_accident_repaired", "major_accident_repaired", "structural_damage", "theft_recovery", "imported_vehicle", "missing_history_gap", "consistent_mileage", "inconsistent_mileage", "multiple_claims", "verified_inspection"]>;
        impactThebe: z.ZodNumber;
        direction: z.ZodEnum<["POSITIVE", "NEGATIVE"]>;
        description: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        description: string;
        factor: "verified_dealer_service" | "independent_service" | "single_owner" | "low_mileage_for_age" | "high_mileage_for_age" | "minor_accident_repaired" | "major_accident_repaired" | "structural_damage" | "theft_recovery" | "imported_vehicle" | "missing_history_gap" | "consistent_mileage" | "inconsistent_mileage" | "multiple_claims" | "verified_inspection";
        impactThebe: number;
        direction: "POSITIVE" | "NEGATIVE";
    }, {
        description: string;
        factor: "verified_dealer_service" | "independent_service" | "single_owner" | "low_mileage_for_age" | "high_mileage_for_age" | "minor_accident_repaired" | "major_accident_repaired" | "structural_damage" | "theft_recovery" | "imported_vehicle" | "missing_history_gap" | "consistent_mileage" | "inconsistent_mileage" | "multiple_claims" | "verified_inspection";
        impactThebe: number;
        direction: "POSITIVE" | "NEGATIVE";
    }>, "many">;
    blindSpots: z.ZodArray<z.ZodString, "many">;
    narrative: z.ZodString;
    modelVersion: z.ZodString;
}, "strip", z.ZodTypeAny, {
    valueRange: {
        min: number;
        max: number;
        currency: "BWP";
    };
    confidence: number;
    drivers: {
        description: string;
        factor: "verified_dealer_service" | "independent_service" | "single_owner" | "low_mileage_for_age" | "high_mileage_for_age" | "minor_accident_repaired" | "major_accident_repaired" | "structural_damage" | "theft_recovery" | "imported_vehicle" | "missing_history_gap" | "consistent_mileage" | "inconsistent_mileage" | "multiple_claims" | "verified_inspection";
        impactThebe: number;
        direction: "POSITIVE" | "NEGATIVE";
    }[];
    blindSpots: string[];
    narrative: string;
    modelVersion: string;
}, {
    valueRange: {
        min: number;
        max: number;
        currency: "BWP";
    };
    confidence: number;
    drivers: {
        description: string;
        factor: "verified_dealer_service" | "independent_service" | "single_owner" | "low_mileage_for_age" | "high_mileage_for_age" | "minor_accident_repaired" | "major_accident_repaired" | "structural_damage" | "theft_recovery" | "imported_vehicle" | "missing_history_gap" | "consistent_mileage" | "inconsistent_mileage" | "multiple_claims" | "verified_inspection";
        impactThebe: number;
        direction: "POSITIVE" | "NEGATIVE";
    }[];
    blindSpots: string[];
    narrative: string;
    modelVersion: string;
}>;
export declare const ReportSummarySchema: z.ZodObject<{
    vehicle: z.ZodObject<{
        id: z.ZodString;
        vin: z.ZodString;
        make: z.ZodString;
        model: z.ZodString;
        year: z.ZodNumber;
        trim: z.ZodOptional<z.ZodString>;
        engine: z.ZodOptional<z.ZodString>;
        color: z.ZodOptional<z.ZodString>;
        bodyType: z.ZodOptional<z.ZodString>;
        firstRegistrationDate: z.ZodOptional<z.ZodString>;
        firstRegistrationCountry: z.ZodOptional<z.ZodEnum<["BW", "ZA", "NA", "ZM", "ZW", "MZ", "MW", "LS", "SZ", "MU", "SC", "KM", "AO", "CD", "TZ"]>>;
        importHistory: z.ZodOptional<z.ZodArray<z.ZodObject<{
            date: z.ZodString;
            port: z.ZodString;
            clearanceCert: z.ZodOptional<z.ZodString>;
            country: z.ZodEnum<["BW", "ZA", "NA", "ZM", "ZW", "MZ", "MW", "LS", "SZ", "MU", "SC", "KM", "AO", "CD", "TZ"]>;
            customsValue: z.ZodOptional<z.ZodNumber>;
        }, "strip", z.ZodTypeAny, {
            date: string;
            port: string;
            country: "BW" | "ZA" | "NA" | "ZM" | "ZW" | "MZ" | "MW" | "LS" | "SZ" | "MU" | "SC" | "KM" | "AO" | "CD" | "TZ";
            clearanceCert?: string | undefined;
            customsValue?: number | undefined;
        }, {
            date: string;
            port: string;
            country: "BW" | "ZA" | "NA" | "ZM" | "ZW" | "MZ" | "MW" | "LS" | "SZ" | "MU" | "SC" | "KM" | "AO" | "CD" | "TZ";
            clearanceCert?: string | undefined;
            customsValue?: number | undefined;
        }>, "many">>;
        status: z.ZodEnum<["ACTIVE", "STOLEN", "SCRAPPED", "EXPORTED", "UNKNOWN"]>;
        createdAt: z.ZodString;
        updatedAt: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        vin: string;
        status: "ACTIVE" | "STOLEN" | "SCRAPPED" | "EXPORTED" | "UNKNOWN";
        id: string;
        make: string;
        model: string;
        year: number;
        createdAt: string;
        updatedAt: string;
        trim?: string | undefined;
        engine?: string | undefined;
        color?: string | undefined;
        bodyType?: string | undefined;
        firstRegistrationDate?: string | undefined;
        firstRegistrationCountry?: "BW" | "ZA" | "NA" | "ZM" | "ZW" | "MZ" | "MW" | "LS" | "SZ" | "MU" | "SC" | "KM" | "AO" | "CD" | "TZ" | undefined;
        importHistory?: {
            date: string;
            port: string;
            country: "BW" | "ZA" | "NA" | "ZM" | "ZW" | "MZ" | "MW" | "LS" | "SZ" | "MU" | "SC" | "KM" | "AO" | "CD" | "TZ";
            clearanceCert?: string | undefined;
            customsValue?: number | undefined;
        }[] | undefined;
    }, {
        vin: string;
        status: "ACTIVE" | "STOLEN" | "SCRAPPED" | "EXPORTED" | "UNKNOWN";
        id: string;
        make: string;
        model: string;
        year: number;
        createdAt: string;
        updatedAt: string;
        trim?: string | undefined;
        engine?: string | undefined;
        color?: string | undefined;
        bodyType?: string | undefined;
        firstRegistrationDate?: string | undefined;
        firstRegistrationCountry?: "BW" | "ZA" | "NA" | "ZM" | "ZW" | "MZ" | "MW" | "LS" | "SZ" | "MU" | "SC" | "KM" | "AO" | "CD" | "TZ" | undefined;
        importHistory?: {
            date: string;
            port: string;
            country: "BW" | "ZA" | "NA" | "ZM" | "ZW" | "MZ" | "MW" | "LS" | "SZ" | "MU" | "SC" | "KM" | "AO" | "CD" | "TZ";
            clearanceCert?: string | undefined;
            customsValue?: number | undefined;
        }[] | undefined;
    }>;
    eventCount: z.ZodNumber;
    ownershipCount: z.ZodNumber;
    lastMileage: z.ZodOptional<z.ZodNumber>;
    lastServiceDate: z.ZodOptional<z.ZodString>;
    accidentCount: z.ZodNumber;
    claimCount: z.ZodNumber;
    theftFlagged: z.ZodBoolean;
    importCount: z.ZodNumber;
    flags: z.ZodArray<z.ZodObject<{
        type: z.ZodUnion<[z.ZodEnum<["ODOMETER_ROLLBACK", "OWNERSHIP_CHURN", "CLAIM_PATTERN", "IMPORT_MISMATCH", "CONFLICTING_RECORDS", "MILEAGE_FLATLINE", "IMPOSSIBLE_MILEAGE_JUMP"]>, z.ZodLiteral<"DATA_GAP">, z.ZodLiteral<"UNVERIFIED_EVENT">]>;
        severity: z.ZodEnum<["INFO", "WARNING", "CRITICAL"]>;
        message: z.ZodString;
        evidence: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
    }, "strip", z.ZodTypeAny, {
        message: string;
        type: "ODOMETER_ROLLBACK" | "OWNERSHIP_CHURN" | "CLAIM_PATTERN" | "IMPORT_MISMATCH" | "CONFLICTING_RECORDS" | "MILEAGE_FLATLINE" | "IMPOSSIBLE_MILEAGE_JUMP" | "DATA_GAP" | "UNVERIFIED_EVENT";
        severity: "INFO" | "WARNING" | "CRITICAL";
        evidence?: string[] | undefined;
    }, {
        message: string;
        type: "ODOMETER_ROLLBACK" | "OWNERSHIP_CHURN" | "CLAIM_PATTERN" | "IMPORT_MISMATCH" | "CONFLICTING_RECORDS" | "MILEAGE_FLATLINE" | "IMPOSSIBLE_MILEAGE_JUMP" | "DATA_GAP" | "UNVERIFIED_EVENT";
        severity: "INFO" | "WARNING" | "CRITICAL";
        evidence?: string[] | undefined;
    }>, "many">;
    appraisal: z.ZodOptional<z.ZodObject<{
        valueRange: z.ZodObject<{
            min: z.ZodNumber;
            max: z.ZodNumber;
            currency: z.ZodLiteral<"BWP">;
        }, "strip", z.ZodTypeAny, {
            min: number;
            max: number;
            currency: "BWP";
        }, {
            min: number;
            max: number;
            currency: "BWP";
        }>;
        confidence: z.ZodNumber;
        drivers: z.ZodArray<z.ZodObject<{
            factor: z.ZodEnum<["verified_dealer_service", "independent_service", "single_owner", "low_mileage_for_age", "high_mileage_for_age", "minor_accident_repaired", "major_accident_repaired", "structural_damage", "theft_recovery", "imported_vehicle", "missing_history_gap", "consistent_mileage", "inconsistent_mileage", "multiple_claims", "verified_inspection"]>;
            impactThebe: z.ZodNumber;
            direction: z.ZodEnum<["POSITIVE", "NEGATIVE"]>;
            description: z.ZodString;
        }, "strip", z.ZodTypeAny, {
            description: string;
            factor: "verified_dealer_service" | "independent_service" | "single_owner" | "low_mileage_for_age" | "high_mileage_for_age" | "minor_accident_repaired" | "major_accident_repaired" | "structural_damage" | "theft_recovery" | "imported_vehicle" | "missing_history_gap" | "consistent_mileage" | "inconsistent_mileage" | "multiple_claims" | "verified_inspection";
            impactThebe: number;
            direction: "POSITIVE" | "NEGATIVE";
        }, {
            description: string;
            factor: "verified_dealer_service" | "independent_service" | "single_owner" | "low_mileage_for_age" | "high_mileage_for_age" | "minor_accident_repaired" | "major_accident_repaired" | "structural_damage" | "theft_recovery" | "imported_vehicle" | "missing_history_gap" | "consistent_mileage" | "inconsistent_mileage" | "multiple_claims" | "verified_inspection";
            impactThebe: number;
            direction: "POSITIVE" | "NEGATIVE";
        }>, "many">;
        blindSpots: z.ZodArray<z.ZodString, "many">;
        narrative: z.ZodString;
        modelVersion: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        valueRange: {
            min: number;
            max: number;
            currency: "BWP";
        };
        confidence: number;
        drivers: {
            description: string;
            factor: "verified_dealer_service" | "independent_service" | "single_owner" | "low_mileage_for_age" | "high_mileage_for_age" | "minor_accident_repaired" | "major_accident_repaired" | "structural_damage" | "theft_recovery" | "imported_vehicle" | "missing_history_gap" | "consistent_mileage" | "inconsistent_mileage" | "multiple_claims" | "verified_inspection";
            impactThebe: number;
            direction: "POSITIVE" | "NEGATIVE";
        }[];
        blindSpots: string[];
        narrative: string;
        modelVersion: string;
    }, {
        valueRange: {
            min: number;
            max: number;
            currency: "BWP";
        };
        confidence: number;
        drivers: {
            description: string;
            factor: "verified_dealer_service" | "independent_service" | "single_owner" | "low_mileage_for_age" | "high_mileage_for_age" | "minor_accident_repaired" | "major_accident_repaired" | "structural_damage" | "theft_recovery" | "imported_vehicle" | "missing_history_gap" | "consistent_mileage" | "inconsistent_mileage" | "multiple_claims" | "verified_inspection";
            impactThebe: number;
            direction: "POSITIVE" | "NEGATIVE";
        }[];
        blindSpots: string[];
        narrative: string;
        modelVersion: string;
    }>>;
}, "strip", z.ZodTypeAny, {
    vehicle: {
        vin: string;
        status: "ACTIVE" | "STOLEN" | "SCRAPPED" | "EXPORTED" | "UNKNOWN";
        id: string;
        make: string;
        model: string;
        year: number;
        createdAt: string;
        updatedAt: string;
        trim?: string | undefined;
        engine?: string | undefined;
        color?: string | undefined;
        bodyType?: string | undefined;
        firstRegistrationDate?: string | undefined;
        firstRegistrationCountry?: "BW" | "ZA" | "NA" | "ZM" | "ZW" | "MZ" | "MW" | "LS" | "SZ" | "MU" | "SC" | "KM" | "AO" | "CD" | "TZ" | undefined;
        importHistory?: {
            date: string;
            port: string;
            country: "BW" | "ZA" | "NA" | "ZM" | "ZW" | "MZ" | "MW" | "LS" | "SZ" | "MU" | "SC" | "KM" | "AO" | "CD" | "TZ";
            clearanceCert?: string | undefined;
            customsValue?: number | undefined;
        }[] | undefined;
    };
    eventCount: number;
    ownershipCount: number;
    accidentCount: number;
    claimCount: number;
    theftFlagged: boolean;
    importCount: number;
    flags: {
        message: string;
        type: "ODOMETER_ROLLBACK" | "OWNERSHIP_CHURN" | "CLAIM_PATTERN" | "IMPORT_MISMATCH" | "CONFLICTING_RECORDS" | "MILEAGE_FLATLINE" | "IMPOSSIBLE_MILEAGE_JUMP" | "DATA_GAP" | "UNVERIFIED_EVENT";
        severity: "INFO" | "WARNING" | "CRITICAL";
        evidence?: string[] | undefined;
    }[];
    lastMileage?: number | undefined;
    lastServiceDate?: string | undefined;
    appraisal?: {
        valueRange: {
            min: number;
            max: number;
            currency: "BWP";
        };
        confidence: number;
        drivers: {
            description: string;
            factor: "verified_dealer_service" | "independent_service" | "single_owner" | "low_mileage_for_age" | "high_mileage_for_age" | "minor_accident_repaired" | "major_accident_repaired" | "structural_damage" | "theft_recovery" | "imported_vehicle" | "missing_history_gap" | "consistent_mileage" | "inconsistent_mileage" | "multiple_claims" | "verified_inspection";
            impactThebe: number;
            direction: "POSITIVE" | "NEGATIVE";
        }[];
        blindSpots: string[];
        narrative: string;
        modelVersion: string;
    } | undefined;
}, {
    vehicle: {
        vin: string;
        status: "ACTIVE" | "STOLEN" | "SCRAPPED" | "EXPORTED" | "UNKNOWN";
        id: string;
        make: string;
        model: string;
        year: number;
        createdAt: string;
        updatedAt: string;
        trim?: string | undefined;
        engine?: string | undefined;
        color?: string | undefined;
        bodyType?: string | undefined;
        firstRegistrationDate?: string | undefined;
        firstRegistrationCountry?: "BW" | "ZA" | "NA" | "ZM" | "ZW" | "MZ" | "MW" | "LS" | "SZ" | "MU" | "SC" | "KM" | "AO" | "CD" | "TZ" | undefined;
        importHistory?: {
            date: string;
            port: string;
            country: "BW" | "ZA" | "NA" | "ZM" | "ZW" | "MZ" | "MW" | "LS" | "SZ" | "MU" | "SC" | "KM" | "AO" | "CD" | "TZ";
            clearanceCert?: string | undefined;
            customsValue?: number | undefined;
        }[] | undefined;
    };
    eventCount: number;
    ownershipCount: number;
    accidentCount: number;
    claimCount: number;
    theftFlagged: boolean;
    importCount: number;
    flags: {
        message: string;
        type: "ODOMETER_ROLLBACK" | "OWNERSHIP_CHURN" | "CLAIM_PATTERN" | "IMPORT_MISMATCH" | "CONFLICTING_RECORDS" | "MILEAGE_FLATLINE" | "IMPOSSIBLE_MILEAGE_JUMP" | "DATA_GAP" | "UNVERIFIED_EVENT";
        severity: "INFO" | "WARNING" | "CRITICAL";
        evidence?: string[] | undefined;
    }[];
    lastMileage?: number | undefined;
    lastServiceDate?: string | undefined;
    appraisal?: {
        valueRange: {
            min: number;
            max: number;
            currency: "BWP";
        };
        confidence: number;
        drivers: {
            description: string;
            factor: "verified_dealer_service" | "independent_service" | "single_owner" | "low_mileage_for_age" | "high_mileage_for_age" | "minor_accident_repaired" | "major_accident_repaired" | "structural_damage" | "theft_recovery" | "imported_vehicle" | "missing_history_gap" | "consistent_mileage" | "inconsistent_mileage" | "multiple_claims" | "verified_inspection";
            impactThebe: number;
            direction: "POSITIVE" | "NEGATIVE";
        }[];
        blindSpots: string[];
        narrative: string;
        modelVersion: string;
    } | undefined;
}>;
export declare const ReportSchema: z.ZodObject<{
    id: z.ZodString;
    vin: z.ZodString;
    paymentId: z.ZodString;
    verdict: z.ZodEnum<["VERIFIED", "REVIEW_RECOMMENDED", "HIGH_RISK"]>;
    summary: z.ZodObject<{
        vehicle: z.ZodObject<{
            id: z.ZodString;
            vin: z.ZodString;
            make: z.ZodString;
            model: z.ZodString;
            year: z.ZodNumber;
            trim: z.ZodOptional<z.ZodString>;
            engine: z.ZodOptional<z.ZodString>;
            color: z.ZodOptional<z.ZodString>;
            bodyType: z.ZodOptional<z.ZodString>;
            firstRegistrationDate: z.ZodOptional<z.ZodString>;
            firstRegistrationCountry: z.ZodOptional<z.ZodEnum<["BW", "ZA", "NA", "ZM", "ZW", "MZ", "MW", "LS", "SZ", "MU", "SC", "KM", "AO", "CD", "TZ"]>>;
            importHistory: z.ZodOptional<z.ZodArray<z.ZodObject<{
                date: z.ZodString;
                port: z.ZodString;
                clearanceCert: z.ZodOptional<z.ZodString>;
                country: z.ZodEnum<["BW", "ZA", "NA", "ZM", "ZW", "MZ", "MW", "LS", "SZ", "MU", "SC", "KM", "AO", "CD", "TZ"]>;
                customsValue: z.ZodOptional<z.ZodNumber>;
            }, "strip", z.ZodTypeAny, {
                date: string;
                port: string;
                country: "BW" | "ZA" | "NA" | "ZM" | "ZW" | "MZ" | "MW" | "LS" | "SZ" | "MU" | "SC" | "KM" | "AO" | "CD" | "TZ";
                clearanceCert?: string | undefined;
                customsValue?: number | undefined;
            }, {
                date: string;
                port: string;
                country: "BW" | "ZA" | "NA" | "ZM" | "ZW" | "MZ" | "MW" | "LS" | "SZ" | "MU" | "SC" | "KM" | "AO" | "CD" | "TZ";
                clearanceCert?: string | undefined;
                customsValue?: number | undefined;
            }>, "many">>;
            status: z.ZodEnum<["ACTIVE", "STOLEN", "SCRAPPED", "EXPORTED", "UNKNOWN"]>;
            createdAt: z.ZodString;
            updatedAt: z.ZodString;
        }, "strip", z.ZodTypeAny, {
            vin: string;
            status: "ACTIVE" | "STOLEN" | "SCRAPPED" | "EXPORTED" | "UNKNOWN";
            id: string;
            make: string;
            model: string;
            year: number;
            createdAt: string;
            updatedAt: string;
            trim?: string | undefined;
            engine?: string | undefined;
            color?: string | undefined;
            bodyType?: string | undefined;
            firstRegistrationDate?: string | undefined;
            firstRegistrationCountry?: "BW" | "ZA" | "NA" | "ZM" | "ZW" | "MZ" | "MW" | "LS" | "SZ" | "MU" | "SC" | "KM" | "AO" | "CD" | "TZ" | undefined;
            importHistory?: {
                date: string;
                port: string;
                country: "BW" | "ZA" | "NA" | "ZM" | "ZW" | "MZ" | "MW" | "LS" | "SZ" | "MU" | "SC" | "KM" | "AO" | "CD" | "TZ";
                clearanceCert?: string | undefined;
                customsValue?: number | undefined;
            }[] | undefined;
        }, {
            vin: string;
            status: "ACTIVE" | "STOLEN" | "SCRAPPED" | "EXPORTED" | "UNKNOWN";
            id: string;
            make: string;
            model: string;
            year: number;
            createdAt: string;
            updatedAt: string;
            trim?: string | undefined;
            engine?: string | undefined;
            color?: string | undefined;
            bodyType?: string | undefined;
            firstRegistrationDate?: string | undefined;
            firstRegistrationCountry?: "BW" | "ZA" | "NA" | "ZM" | "ZW" | "MZ" | "MW" | "LS" | "SZ" | "MU" | "SC" | "KM" | "AO" | "CD" | "TZ" | undefined;
            importHistory?: {
                date: string;
                port: string;
                country: "BW" | "ZA" | "NA" | "ZM" | "ZW" | "MZ" | "MW" | "LS" | "SZ" | "MU" | "SC" | "KM" | "AO" | "CD" | "TZ";
                clearanceCert?: string | undefined;
                customsValue?: number | undefined;
            }[] | undefined;
        }>;
        eventCount: z.ZodNumber;
        ownershipCount: z.ZodNumber;
        lastMileage: z.ZodOptional<z.ZodNumber>;
        lastServiceDate: z.ZodOptional<z.ZodString>;
        accidentCount: z.ZodNumber;
        claimCount: z.ZodNumber;
        theftFlagged: z.ZodBoolean;
        importCount: z.ZodNumber;
        flags: z.ZodArray<z.ZodObject<{
            type: z.ZodUnion<[z.ZodEnum<["ODOMETER_ROLLBACK", "OWNERSHIP_CHURN", "CLAIM_PATTERN", "IMPORT_MISMATCH", "CONFLICTING_RECORDS", "MILEAGE_FLATLINE", "IMPOSSIBLE_MILEAGE_JUMP"]>, z.ZodLiteral<"DATA_GAP">, z.ZodLiteral<"UNVERIFIED_EVENT">]>;
            severity: z.ZodEnum<["INFO", "WARNING", "CRITICAL"]>;
            message: z.ZodString;
            evidence: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
        }, "strip", z.ZodTypeAny, {
            message: string;
            type: "ODOMETER_ROLLBACK" | "OWNERSHIP_CHURN" | "CLAIM_PATTERN" | "IMPORT_MISMATCH" | "CONFLICTING_RECORDS" | "MILEAGE_FLATLINE" | "IMPOSSIBLE_MILEAGE_JUMP" | "DATA_GAP" | "UNVERIFIED_EVENT";
            severity: "INFO" | "WARNING" | "CRITICAL";
            evidence?: string[] | undefined;
        }, {
            message: string;
            type: "ODOMETER_ROLLBACK" | "OWNERSHIP_CHURN" | "CLAIM_PATTERN" | "IMPORT_MISMATCH" | "CONFLICTING_RECORDS" | "MILEAGE_FLATLINE" | "IMPOSSIBLE_MILEAGE_JUMP" | "DATA_GAP" | "UNVERIFIED_EVENT";
            severity: "INFO" | "WARNING" | "CRITICAL";
            evidence?: string[] | undefined;
        }>, "many">;
        appraisal: z.ZodOptional<z.ZodObject<{
            valueRange: z.ZodObject<{
                min: z.ZodNumber;
                max: z.ZodNumber;
                currency: z.ZodLiteral<"BWP">;
            }, "strip", z.ZodTypeAny, {
                min: number;
                max: number;
                currency: "BWP";
            }, {
                min: number;
                max: number;
                currency: "BWP";
            }>;
            confidence: z.ZodNumber;
            drivers: z.ZodArray<z.ZodObject<{
                factor: z.ZodEnum<["verified_dealer_service", "independent_service", "single_owner", "low_mileage_for_age", "high_mileage_for_age", "minor_accident_repaired", "major_accident_repaired", "structural_damage", "theft_recovery", "imported_vehicle", "missing_history_gap", "consistent_mileage", "inconsistent_mileage", "multiple_claims", "verified_inspection"]>;
                impactThebe: z.ZodNumber;
                direction: z.ZodEnum<["POSITIVE", "NEGATIVE"]>;
                description: z.ZodString;
            }, "strip", z.ZodTypeAny, {
                description: string;
                factor: "verified_dealer_service" | "independent_service" | "single_owner" | "low_mileage_for_age" | "high_mileage_for_age" | "minor_accident_repaired" | "major_accident_repaired" | "structural_damage" | "theft_recovery" | "imported_vehicle" | "missing_history_gap" | "consistent_mileage" | "inconsistent_mileage" | "multiple_claims" | "verified_inspection";
                impactThebe: number;
                direction: "POSITIVE" | "NEGATIVE";
            }, {
                description: string;
                factor: "verified_dealer_service" | "independent_service" | "single_owner" | "low_mileage_for_age" | "high_mileage_for_age" | "minor_accident_repaired" | "major_accident_repaired" | "structural_damage" | "theft_recovery" | "imported_vehicle" | "missing_history_gap" | "consistent_mileage" | "inconsistent_mileage" | "multiple_claims" | "verified_inspection";
                impactThebe: number;
                direction: "POSITIVE" | "NEGATIVE";
            }>, "many">;
            blindSpots: z.ZodArray<z.ZodString, "many">;
            narrative: z.ZodString;
            modelVersion: z.ZodString;
        }, "strip", z.ZodTypeAny, {
            valueRange: {
                min: number;
                max: number;
                currency: "BWP";
            };
            confidence: number;
            drivers: {
                description: string;
                factor: "verified_dealer_service" | "independent_service" | "single_owner" | "low_mileage_for_age" | "high_mileage_for_age" | "minor_accident_repaired" | "major_accident_repaired" | "structural_damage" | "theft_recovery" | "imported_vehicle" | "missing_history_gap" | "consistent_mileage" | "inconsistent_mileage" | "multiple_claims" | "verified_inspection";
                impactThebe: number;
                direction: "POSITIVE" | "NEGATIVE";
            }[];
            blindSpots: string[];
            narrative: string;
            modelVersion: string;
        }, {
            valueRange: {
                min: number;
                max: number;
                currency: "BWP";
            };
            confidence: number;
            drivers: {
                description: string;
                factor: "verified_dealer_service" | "independent_service" | "single_owner" | "low_mileage_for_age" | "high_mileage_for_age" | "minor_accident_repaired" | "major_accident_repaired" | "structural_damage" | "theft_recovery" | "imported_vehicle" | "missing_history_gap" | "consistent_mileage" | "inconsistent_mileage" | "multiple_claims" | "verified_inspection";
                impactThebe: number;
                direction: "POSITIVE" | "NEGATIVE";
            }[];
            blindSpots: string[];
            narrative: string;
            modelVersion: string;
        }>>;
    }, "strip", z.ZodTypeAny, {
        vehicle: {
            vin: string;
            status: "ACTIVE" | "STOLEN" | "SCRAPPED" | "EXPORTED" | "UNKNOWN";
            id: string;
            make: string;
            model: string;
            year: number;
            createdAt: string;
            updatedAt: string;
            trim?: string | undefined;
            engine?: string | undefined;
            color?: string | undefined;
            bodyType?: string | undefined;
            firstRegistrationDate?: string | undefined;
            firstRegistrationCountry?: "BW" | "ZA" | "NA" | "ZM" | "ZW" | "MZ" | "MW" | "LS" | "SZ" | "MU" | "SC" | "KM" | "AO" | "CD" | "TZ" | undefined;
            importHistory?: {
                date: string;
                port: string;
                country: "BW" | "ZA" | "NA" | "ZM" | "ZW" | "MZ" | "MW" | "LS" | "SZ" | "MU" | "SC" | "KM" | "AO" | "CD" | "TZ";
                clearanceCert?: string | undefined;
                customsValue?: number | undefined;
            }[] | undefined;
        };
        eventCount: number;
        ownershipCount: number;
        accidentCount: number;
        claimCount: number;
        theftFlagged: boolean;
        importCount: number;
        flags: {
            message: string;
            type: "ODOMETER_ROLLBACK" | "OWNERSHIP_CHURN" | "CLAIM_PATTERN" | "IMPORT_MISMATCH" | "CONFLICTING_RECORDS" | "MILEAGE_FLATLINE" | "IMPOSSIBLE_MILEAGE_JUMP" | "DATA_GAP" | "UNVERIFIED_EVENT";
            severity: "INFO" | "WARNING" | "CRITICAL";
            evidence?: string[] | undefined;
        }[];
        lastMileage?: number | undefined;
        lastServiceDate?: string | undefined;
        appraisal?: {
            valueRange: {
                min: number;
                max: number;
                currency: "BWP";
            };
            confidence: number;
            drivers: {
                description: string;
                factor: "verified_dealer_service" | "independent_service" | "single_owner" | "low_mileage_for_age" | "high_mileage_for_age" | "minor_accident_repaired" | "major_accident_repaired" | "structural_damage" | "theft_recovery" | "imported_vehicle" | "missing_history_gap" | "consistent_mileage" | "inconsistent_mileage" | "multiple_claims" | "verified_inspection";
                impactThebe: number;
                direction: "POSITIVE" | "NEGATIVE";
            }[];
            blindSpots: string[];
            narrative: string;
            modelVersion: string;
        } | undefined;
    }, {
        vehicle: {
            vin: string;
            status: "ACTIVE" | "STOLEN" | "SCRAPPED" | "EXPORTED" | "UNKNOWN";
            id: string;
            make: string;
            model: string;
            year: number;
            createdAt: string;
            updatedAt: string;
            trim?: string | undefined;
            engine?: string | undefined;
            color?: string | undefined;
            bodyType?: string | undefined;
            firstRegistrationDate?: string | undefined;
            firstRegistrationCountry?: "BW" | "ZA" | "NA" | "ZM" | "ZW" | "MZ" | "MW" | "LS" | "SZ" | "MU" | "SC" | "KM" | "AO" | "CD" | "TZ" | undefined;
            importHistory?: {
                date: string;
                port: string;
                country: "BW" | "ZA" | "NA" | "ZM" | "ZW" | "MZ" | "MW" | "LS" | "SZ" | "MU" | "SC" | "KM" | "AO" | "CD" | "TZ";
                clearanceCert?: string | undefined;
                customsValue?: number | undefined;
            }[] | undefined;
        };
        eventCount: number;
        ownershipCount: number;
        accidentCount: number;
        claimCount: number;
        theftFlagged: boolean;
        importCount: number;
        flags: {
            message: string;
            type: "ODOMETER_ROLLBACK" | "OWNERSHIP_CHURN" | "CLAIM_PATTERN" | "IMPORT_MISMATCH" | "CONFLICTING_RECORDS" | "MILEAGE_FLATLINE" | "IMPOSSIBLE_MILEAGE_JUMP" | "DATA_GAP" | "UNVERIFIED_EVENT";
            severity: "INFO" | "WARNING" | "CRITICAL";
            evidence?: string[] | undefined;
        }[];
        lastMileage?: number | undefined;
        lastServiceDate?: string | undefined;
        appraisal?: {
            valueRange: {
                min: number;
                max: number;
                currency: "BWP";
            };
            confidence: number;
            drivers: {
                description: string;
                factor: "verified_dealer_service" | "independent_service" | "single_owner" | "low_mileage_for_age" | "high_mileage_for_age" | "minor_accident_repaired" | "major_accident_repaired" | "structural_damage" | "theft_recovery" | "imported_vehicle" | "missing_history_gap" | "consistent_mileage" | "inconsistent_mileage" | "multiple_claims" | "verified_inspection";
                impactThebe: number;
                direction: "POSITIVE" | "NEGATIVE";
            }[];
            blindSpots: string[];
            narrative: string;
            modelVersion: string;
        } | undefined;
    }>;
    pdfUrl: z.ZodOptional<z.ZodString>;
    expiresAt: z.ZodString;
    createdAt: z.ZodString;
    updatedAt: z.ZodString;
}, "strip", z.ZodTypeAny, {
    vin: string;
    id: string;
    createdAt: string;
    updatedAt: string;
    verdict: "VERIFIED" | "REVIEW_RECOMMENDED" | "HIGH_RISK";
    paymentId: string;
    summary: {
        vehicle: {
            vin: string;
            status: "ACTIVE" | "STOLEN" | "SCRAPPED" | "EXPORTED" | "UNKNOWN";
            id: string;
            make: string;
            model: string;
            year: number;
            createdAt: string;
            updatedAt: string;
            trim?: string | undefined;
            engine?: string | undefined;
            color?: string | undefined;
            bodyType?: string | undefined;
            firstRegistrationDate?: string | undefined;
            firstRegistrationCountry?: "BW" | "ZA" | "NA" | "ZM" | "ZW" | "MZ" | "MW" | "LS" | "SZ" | "MU" | "SC" | "KM" | "AO" | "CD" | "TZ" | undefined;
            importHistory?: {
                date: string;
                port: string;
                country: "BW" | "ZA" | "NA" | "ZM" | "ZW" | "MZ" | "MW" | "LS" | "SZ" | "MU" | "SC" | "KM" | "AO" | "CD" | "TZ";
                clearanceCert?: string | undefined;
                customsValue?: number | undefined;
            }[] | undefined;
        };
        eventCount: number;
        ownershipCount: number;
        accidentCount: number;
        claimCount: number;
        theftFlagged: boolean;
        importCount: number;
        flags: {
            message: string;
            type: "ODOMETER_ROLLBACK" | "OWNERSHIP_CHURN" | "CLAIM_PATTERN" | "IMPORT_MISMATCH" | "CONFLICTING_RECORDS" | "MILEAGE_FLATLINE" | "IMPOSSIBLE_MILEAGE_JUMP" | "DATA_GAP" | "UNVERIFIED_EVENT";
            severity: "INFO" | "WARNING" | "CRITICAL";
            evidence?: string[] | undefined;
        }[];
        lastMileage?: number | undefined;
        lastServiceDate?: string | undefined;
        appraisal?: {
            valueRange: {
                min: number;
                max: number;
                currency: "BWP";
            };
            confidence: number;
            drivers: {
                description: string;
                factor: "verified_dealer_service" | "independent_service" | "single_owner" | "low_mileage_for_age" | "high_mileage_for_age" | "minor_accident_repaired" | "major_accident_repaired" | "structural_damage" | "theft_recovery" | "imported_vehicle" | "missing_history_gap" | "consistent_mileage" | "inconsistent_mileage" | "multiple_claims" | "verified_inspection";
                impactThebe: number;
                direction: "POSITIVE" | "NEGATIVE";
            }[];
            blindSpots: string[];
            narrative: string;
            modelVersion: string;
        } | undefined;
    };
    expiresAt: string;
    pdfUrl?: string | undefined;
}, {
    vin: string;
    id: string;
    createdAt: string;
    updatedAt: string;
    verdict: "VERIFIED" | "REVIEW_RECOMMENDED" | "HIGH_RISK";
    paymentId: string;
    summary: {
        vehicle: {
            vin: string;
            status: "ACTIVE" | "STOLEN" | "SCRAPPED" | "EXPORTED" | "UNKNOWN";
            id: string;
            make: string;
            model: string;
            year: number;
            createdAt: string;
            updatedAt: string;
            trim?: string | undefined;
            engine?: string | undefined;
            color?: string | undefined;
            bodyType?: string | undefined;
            firstRegistrationDate?: string | undefined;
            firstRegistrationCountry?: "BW" | "ZA" | "NA" | "ZM" | "ZW" | "MZ" | "MW" | "LS" | "SZ" | "MU" | "SC" | "KM" | "AO" | "CD" | "TZ" | undefined;
            importHistory?: {
                date: string;
                port: string;
                country: "BW" | "ZA" | "NA" | "ZM" | "ZW" | "MZ" | "MW" | "LS" | "SZ" | "MU" | "SC" | "KM" | "AO" | "CD" | "TZ";
                clearanceCert?: string | undefined;
                customsValue?: number | undefined;
            }[] | undefined;
        };
        eventCount: number;
        ownershipCount: number;
        accidentCount: number;
        claimCount: number;
        theftFlagged: boolean;
        importCount: number;
        flags: {
            message: string;
            type: "ODOMETER_ROLLBACK" | "OWNERSHIP_CHURN" | "CLAIM_PATTERN" | "IMPORT_MISMATCH" | "CONFLICTING_RECORDS" | "MILEAGE_FLATLINE" | "IMPOSSIBLE_MILEAGE_JUMP" | "DATA_GAP" | "UNVERIFIED_EVENT";
            severity: "INFO" | "WARNING" | "CRITICAL";
            evidence?: string[] | undefined;
        }[];
        lastMileage?: number | undefined;
        lastServiceDate?: string | undefined;
        appraisal?: {
            valueRange: {
                min: number;
                max: number;
                currency: "BWP";
            };
            confidence: number;
            drivers: {
                description: string;
                factor: "verified_dealer_service" | "independent_service" | "single_owner" | "low_mileage_for_age" | "high_mileage_for_age" | "minor_accident_repaired" | "major_accident_repaired" | "structural_damage" | "theft_recovery" | "imported_vehicle" | "missing_history_gap" | "consistent_mileage" | "inconsistent_mileage" | "multiple_claims" | "verified_inspection";
                impactThebe: number;
                direction: "POSITIVE" | "NEGATIVE";
            }[];
            blindSpots: string[];
            narrative: string;
            modelVersion: string;
        } | undefined;
    };
    expiresAt: string;
    pdfUrl?: string | undefined;
}>;
export type Report = z.infer<typeof ReportSchema>;
export declare const FraudFlagSchema: z.ZodObject<{
    type: z.ZodEnum<["ODOMETER_ROLLBACK", "OWNERSHIP_CHURN", "CLAIM_PATTERN", "IMPORT_MISMATCH", "CONFLICTING_RECORDS", "MILEAGE_FLATLINE", "IMPOSSIBLE_MILEAGE_JUMP"]>;
    confidence: z.ZodNumber;
    evidence: z.ZodArray<z.ZodString, "many">;
    explanation: z.ZodString;
}, "strip", z.ZodTypeAny, {
    type: "ODOMETER_ROLLBACK" | "OWNERSHIP_CHURN" | "CLAIM_PATTERN" | "IMPORT_MISMATCH" | "CONFLICTING_RECORDS" | "MILEAGE_FLATLINE" | "IMPOSSIBLE_MILEAGE_JUMP";
    evidence: string[];
    confidence: number;
    explanation: string;
}, {
    type: "ODOMETER_ROLLBACK" | "OWNERSHIP_CHURN" | "CLAIM_PATTERN" | "IMPORT_MISMATCH" | "CONFLICTING_RECORDS" | "MILEAGE_FLATLINE" | "IMPOSSIBLE_MILEAGE_JUMP";
    evidence: string[];
    confidence: number;
    explanation: string;
}>;
export declare const FraudAssessmentSchema: z.ZodObject<{
    riskLevel: z.ZodEnum<["LOW", "MEDIUM", "HIGH"]>;
    riskScore: z.ZodNumber;
    flags: z.ZodArray<z.ZodObject<{
        type: z.ZodEnum<["ODOMETER_ROLLBACK", "OWNERSHIP_CHURN", "CLAIM_PATTERN", "IMPORT_MISMATCH", "CONFLICTING_RECORDS", "MILEAGE_FLATLINE", "IMPOSSIBLE_MILEAGE_JUMP"]>;
        confidence: z.ZodNumber;
        evidence: z.ZodArray<z.ZodString, "many">;
        explanation: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        type: "ODOMETER_ROLLBACK" | "OWNERSHIP_CHURN" | "CLAIM_PATTERN" | "IMPORT_MISMATCH" | "CONFLICTING_RECORDS" | "MILEAGE_FLATLINE" | "IMPOSSIBLE_MILEAGE_JUMP";
        evidence: string[];
        confidence: number;
        explanation: string;
    }, {
        type: "ODOMETER_ROLLBACK" | "OWNERSHIP_CHURN" | "CLAIM_PATTERN" | "IMPORT_MISMATCH" | "CONFLICTING_RECORDS" | "MILEAGE_FLATLINE" | "IMPOSSIBLE_MILEAGE_JUMP";
        evidence: string[];
        confidence: number;
        explanation: string;
    }>, "many">;
    modelVersion: z.ZodString;
    assessedAt: z.ZodString;
}, "strip", z.ZodTypeAny, {
    modelVersion: string;
    flags: {
        type: "ODOMETER_ROLLBACK" | "OWNERSHIP_CHURN" | "CLAIM_PATTERN" | "IMPORT_MISMATCH" | "CONFLICTING_RECORDS" | "MILEAGE_FLATLINE" | "IMPOSSIBLE_MILEAGE_JUMP";
        evidence: string[];
        confidence: number;
        explanation: string;
    }[];
    riskLevel: "LOW" | "MEDIUM" | "HIGH";
    riskScore: number;
    assessedAt: string;
}, {
    modelVersion: string;
    flags: {
        type: "ODOMETER_ROLLBACK" | "OWNERSHIP_CHURN" | "CLAIM_PATTERN" | "IMPORT_MISMATCH" | "CONFLICTING_RECORDS" | "MILEAGE_FLATLINE" | "IMPOSSIBLE_MILEAGE_JUMP";
        evidence: string[];
        confidence: number;
        explanation: string;
    }[];
    riskLevel: "LOW" | "MEDIUM" | "HIGH";
    riskScore: number;
    assessedAt: string;
}>;
export type FraudAssessment = z.infer<typeof FraudAssessmentSchema>;
export declare const AppraisalAssessmentSchema: z.ZodObject<{
    valueRange: z.ZodObject<{
        min: z.ZodNumber;
        max: z.ZodNumber;
        currency: z.ZodLiteral<"BWP">;
    }, "strip", z.ZodTypeAny, {
        min: number;
        max: number;
        currency: "BWP";
    }, {
        min: number;
        max: number;
        currency: "BWP";
    }>;
    confidence: z.ZodNumber;
    drivers: z.ZodArray<z.ZodObject<{
        factor: z.ZodEnum<["verified_dealer_service", "independent_service", "single_owner", "low_mileage_for_age", "high_mileage_for_age", "minor_accident_repaired", "major_accident_repaired", "structural_damage", "theft_recovery", "imported_vehicle", "missing_history_gap", "consistent_mileage", "inconsistent_mileage", "multiple_claims", "verified_inspection"]>;
        impactThebe: z.ZodNumber;
        direction: z.ZodEnum<["POSITIVE", "NEGATIVE"]>;
        description: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        description: string;
        factor: "verified_dealer_service" | "independent_service" | "single_owner" | "low_mileage_for_age" | "high_mileage_for_age" | "minor_accident_repaired" | "major_accident_repaired" | "structural_damage" | "theft_recovery" | "imported_vehicle" | "missing_history_gap" | "consistent_mileage" | "inconsistent_mileage" | "multiple_claims" | "verified_inspection";
        impactThebe: number;
        direction: "POSITIVE" | "NEGATIVE";
    }, {
        description: string;
        factor: "verified_dealer_service" | "independent_service" | "single_owner" | "low_mileage_for_age" | "high_mileage_for_age" | "minor_accident_repaired" | "major_accident_repaired" | "structural_damage" | "theft_recovery" | "imported_vehicle" | "missing_history_gap" | "consistent_mileage" | "inconsistent_mileage" | "multiple_claims" | "verified_inspection";
        impactThebe: number;
        direction: "POSITIVE" | "NEGATIVE";
    }>, "many">;
    blindSpots: z.ZodArray<z.ZodString, "many">;
    narrative: z.ZodString;
    modelVersion: z.ZodString;
    assessedAt: z.ZodString;
}, "strip", z.ZodTypeAny, {
    valueRange: {
        min: number;
        max: number;
        currency: "BWP";
    };
    confidence: number;
    drivers: {
        description: string;
        factor: "verified_dealer_service" | "independent_service" | "single_owner" | "low_mileage_for_age" | "high_mileage_for_age" | "minor_accident_repaired" | "major_accident_repaired" | "structural_damage" | "theft_recovery" | "imported_vehicle" | "missing_history_gap" | "consistent_mileage" | "inconsistent_mileage" | "multiple_claims" | "verified_inspection";
        impactThebe: number;
        direction: "POSITIVE" | "NEGATIVE";
    }[];
    blindSpots: string[];
    narrative: string;
    modelVersion: string;
    assessedAt: string;
}, {
    valueRange: {
        min: number;
        max: number;
        currency: "BWP";
    };
    confidence: number;
    drivers: {
        description: string;
        factor: "verified_dealer_service" | "independent_service" | "single_owner" | "low_mileage_for_age" | "high_mileage_for_age" | "minor_accident_repaired" | "major_accident_repaired" | "structural_damage" | "theft_recovery" | "imported_vehicle" | "missing_history_gap" | "consistent_mileage" | "inconsistent_mileage" | "multiple_claims" | "verified_inspection";
        impactThebe: number;
        direction: "POSITIVE" | "NEGATIVE";
    }[];
    blindSpots: string[];
    narrative: string;
    modelVersion: string;
    assessedAt: string;
}>;
export type AppraisalAssessment = z.infer<typeof AppraisalAssessmentSchema>;
export declare const OcrExtractionSchema: z.ZodObject<{
    extracted: z.ZodObject<{
        vin: z.ZodOptional<z.ZodString>;
        date: z.ZodOptional<z.ZodString>;
        mileage: z.ZodOptional<z.ZodNumber>;
        parts: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
        labourHours: z.ZodOptional<z.ZodNumber>;
        garageName: z.ZodOptional<z.ZodString>;
        garageStampDetected: z.ZodOptional<z.ZodBoolean>;
    }, "passthrough", z.ZodTypeAny, z.objectOutputType<{
        vin: z.ZodOptional<z.ZodString>;
        date: z.ZodOptional<z.ZodString>;
        mileage: z.ZodOptional<z.ZodNumber>;
        parts: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
        labourHours: z.ZodOptional<z.ZodNumber>;
        garageName: z.ZodOptional<z.ZodString>;
        garageStampDetected: z.ZodOptional<z.ZodBoolean>;
    }, z.ZodTypeAny, "passthrough">, z.objectInputType<{
        vin: z.ZodOptional<z.ZodString>;
        date: z.ZodOptional<z.ZodString>;
        mileage: z.ZodOptional<z.ZodNumber>;
        parts: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
        labourHours: z.ZodOptional<z.ZodNumber>;
        garageName: z.ZodOptional<z.ZodString>;
        garageStampDetected: z.ZodOptional<z.ZodBoolean>;
    }, z.ZodTypeAny, "passthrough">>;
    confidence: z.ZodNumber;
    modelVersion: z.ZodString;
}, "strip", z.ZodTypeAny, {
    confidence: number;
    modelVersion: string;
    extracted: {
        vin?: string | undefined;
        date?: string | undefined;
        mileage?: number | undefined;
        parts?: string[] | undefined;
        labourHours?: number | undefined;
        garageName?: string | undefined;
        garageStampDetected?: boolean | undefined;
    } & {
        [k: string]: unknown;
    };
}, {
    confidence: number;
    modelVersion: string;
    extracted: {
        vin?: string | undefined;
        date?: string | undefined;
        mileage?: number | undefined;
        parts?: string[] | undefined;
        labourHours?: number | undefined;
        garageName?: string | undefined;
        garageStampDetected?: boolean | undefined;
    } & {
        [k: string]: unknown;
    };
}>;
export type OcrExtraction = z.infer<typeof OcrExtractionSchema>;
export declare const ApiErrorSchema: z.ZodObject<{
    code: z.ZodString;
    message: z.ZodString;
    details: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodUnknown>>;
    requestId: z.ZodString;
}, "strip", z.ZodTypeAny, {
    code: string;
    message: string;
    requestId: string;
    details?: Record<string, unknown> | undefined;
}, {
    code: string;
    message: string;
    requestId: string;
    details?: Record<string, unknown> | undefined;
}>;
export type ApiError = z.infer<typeof ApiErrorSchema>;
export declare const HealthCheckSchema: z.ZodObject<{
    status: z.ZodEnum<["ok", "degraded", "down"]>;
    timestamp: z.ZodString;
    services: z.ZodObject<{
        database: z.ZodEnum<["connected", "disconnected"]>;
        ledger: z.ZodEnum<["verified", "unverified"]>;
        ai: z.ZodOptional<z.ZodEnum<["loaded", "loading", "error"]>>;
        storage: z.ZodOptional<z.ZodEnum<["available", "unavailable"]>>;
    }, "strip", z.ZodTypeAny, {
        database: "connected" | "disconnected";
        ledger: "verified" | "unverified";
        ai?: "loaded" | "loading" | "error" | undefined;
        storage?: "available" | "unavailable" | undefined;
    }, {
        database: "connected" | "disconnected";
        ledger: "verified" | "unverified";
        ai?: "loaded" | "loading" | "error" | undefined;
        storage?: "available" | "unavailable" | undefined;
    }>;
    version: z.ZodString;
}, "strip", z.ZodTypeAny, {
    status: "ok" | "degraded" | "down";
    timestamp: string;
    services: {
        database: "connected" | "disconnected";
        ledger: "verified" | "unverified";
        ai?: "loaded" | "loading" | "error" | undefined;
        storage?: "available" | "unavailable" | undefined;
    };
    version: string;
}, {
    status: "ok" | "degraded" | "down";
    timestamp: string;
    services: {
        database: "connected" | "disconnected";
        ledger: "verified" | "unverified";
        ai?: "loaded" | "loading" | "error" | undefined;
        storage?: "available" | "unavailable" | undefined;
    };
    version: string;
}>;
export type HealthCheck = z.infer<typeof HealthCheckSchema>;
export declare const VinLookupQuerySchema: z.ZodObject<{
    vin: z.ZodString;
    plate: z.ZodOptional<z.ZodString>;
}, "strip", z.ZodTypeAny, {
    vin: string;
    plate?: string | undefined;
}, {
    vin: string;
    plate?: string | undefined;
}>;
export type VinLookupQuery = z.infer<typeof VinLookupQuerySchema>;
export declare const OwnerClaimSchema: z.ZodObject<{
    vin: z.ZodString;
    omangNumber: z.ZodString;
    blueBookNumber: z.ZodOptional<z.ZodString>;
    documents: z.ZodArray<z.ZodString, "many">;
}, "strip", z.ZodTypeAny, {
    vin: string;
    documents: string[];
    omangNumber: string;
    blueBookNumber?: string | undefined;
}, {
    vin: string;
    documents: string[];
    omangNumber: string;
    blueBookNumber?: string | undefined;
}>;
export type OwnerClaim = z.infer<typeof OwnerClaimSchema>;
export declare const SecretCodeAuthSchema: z.ZodObject<{
    secretCode: z.ZodString;
    vin: z.ZodString;
}, "strip", z.ZodTypeAny, {
    vin: string;
    secretCode: string;
}, {
    vin: string;
    secretCode: string;
}>;
export type SecretCodeAuth = z.infer<typeof SecretCodeAuthSchema>;
export declare const AdminVerifySchema: z.ZodObject<{
    eventId: z.ZodString;
    verdict: z.ZodEnum<["PENDING", "GOLD_VERIFIED", "REJECTED", "FAKE"]>;
    notes: z.ZodOptional<z.ZodString>;
}, "strip", z.ZodTypeAny, {
    verdict: "PENDING" | "GOLD_VERIFIED" | "REJECTED" | "FAKE";
    eventId: string;
    notes?: string | undefined;
}, {
    verdict: "PENDING" | "GOLD_VERIFIED" | "REJECTED" | "FAKE";
    eventId: string;
    notes?: string | undefined;
}>;
export type AdminVerify = z.infer<typeof AdminVerifySchema>;
export declare const AssessFraudRequestSchema: z.ZodObject<{
    vin: z.ZodString;
    events: z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        vin: z.ZodString;
        eventType: z.ZodEnum<["SERVICE", "ACCIDENT", "TRANSFER", "INSPECTION", "CLAIM", "IMPORT", "THEFT_FLAG", "VERIFICATION"]>;
        actor: z.ZodObject<{
            role: z.ZodUnion<[z.ZodEnum<["BUYER", "OWNER", "INSURER", "MECHANIC", "ADMIN"]>, z.ZodEnum<["INSURER", "GARAGE", "DEALERSHIP", "GOVT"]>]>;
            userId: z.ZodOptional<z.ZodString>;
            partnerId: z.ZodOptional<z.ZodString>;
            verifiedByAdminId: z.ZodOptional<z.ZodString>;
        }, "strip", z.ZodTypeAny, {
            role: "BUYER" | "OWNER" | "INSURER" | "MECHANIC" | "ADMIN" | "GARAGE" | "DEALERSHIP" | "GOVT";
            verifiedByAdminId?: string | undefined;
            userId?: string | undefined;
            partnerId?: string | undefined;
        }, {
            role: "BUYER" | "OWNER" | "INSURER" | "MECHANIC" | "ADMIN" | "GARAGE" | "DEALERSHIP" | "GOVT";
            verifiedByAdminId?: string | undefined;
            userId?: string | undefined;
            partnerId?: string | undefined;
        }>;
        payload: z.ZodDiscriminatedUnion<"eventType", [z.ZodObject<{
            date: z.ZodString;
            mileage: z.ZodNumber;
            description: z.ZodString;
            parts: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
            labourHours: z.ZodOptional<z.ZodNumber>;
            cost: z.ZodOptional<z.ZodNumber>;
            photos: z.ZodArray<z.ZodString, "many">;
            documents: z.ZodArray<z.ZodString, "many">;
            garageId: z.ZodOptional<z.ZodString>;
            garageName: z.ZodOptional<z.ZodString>;
            country: z.ZodEnum<["BW", "ZA", "NA", "ZM", "ZW", "MZ", "MW", "LS", "SZ", "MU", "SC", "KM", "AO", "CD", "TZ"]>;
        } & {
            eventType: z.ZodLiteral<"SERVICE">;
        }, "strip", z.ZodTypeAny, {
            date: string;
            mileage: number;
            country: "BW" | "ZA" | "NA" | "ZM" | "ZW" | "MZ" | "MW" | "LS" | "SZ" | "MU" | "SC" | "KM" | "AO" | "CD" | "TZ";
            description: string;
            photos: string[];
            documents: string[];
            eventType: "SERVICE";
            parts?: string[] | undefined;
            labourHours?: number | undefined;
            garageName?: string | undefined;
            cost?: number | undefined;
            garageId?: string | undefined;
        }, {
            date: string;
            mileage: number;
            country: "BW" | "ZA" | "NA" | "ZM" | "ZW" | "MZ" | "MW" | "LS" | "SZ" | "MU" | "SC" | "KM" | "AO" | "CD" | "TZ";
            description: string;
            photos: string[];
            documents: string[];
            eventType: "SERVICE";
            parts?: string[] | undefined;
            labourHours?: number | undefined;
            garageName?: string | undefined;
            cost?: number | undefined;
            garageId?: string | undefined;
        }>, z.ZodObject<{
            date: z.ZodString;
            description: z.ZodString;
            damageAmount: z.ZodOptional<z.ZodNumber>;
            photos: z.ZodArray<z.ZodString, "many">;
            documents: z.ZodArray<z.ZodString, "many">;
            location: z.ZodOptional<z.ZodString>;
            policeReportNumber: z.ZodOptional<z.ZodString>;
            country: z.ZodEnum<["BW", "ZA", "NA", "ZM", "ZW", "MZ", "MW", "LS", "SZ", "MU", "SC", "KM", "AO", "CD", "TZ"]>;
        } & {
            eventType: z.ZodLiteral<"ACCIDENT">;
        }, "strip", z.ZodTypeAny, {
            date: string;
            country: "BW" | "ZA" | "NA" | "ZM" | "ZW" | "MZ" | "MW" | "LS" | "SZ" | "MU" | "SC" | "KM" | "AO" | "CD" | "TZ";
            description: string;
            photos: string[];
            documents: string[];
            eventType: "ACCIDENT";
            damageAmount?: number | undefined;
            location?: string | undefined;
            policeReportNumber?: string | undefined;
        }, {
            date: string;
            country: "BW" | "ZA" | "NA" | "ZM" | "ZW" | "MZ" | "MW" | "LS" | "SZ" | "MU" | "SC" | "KM" | "AO" | "CD" | "TZ";
            description: string;
            photos: string[];
            documents: string[];
            eventType: "ACCIDENT";
            damageAmount?: number | undefined;
            location?: string | undefined;
            policeReportNumber?: string | undefined;
        }>, z.ZodObject<{
            date: z.ZodString;
            fromOwnerId: z.ZodOptional<z.ZodString>;
            toOwnerId: z.ZodOptional<z.ZodString>;
            fromPartnerId: z.ZodOptional<z.ZodString>;
            toPartnerId: z.ZodOptional<z.ZodString>;
            salePrice: z.ZodOptional<z.ZodNumber>;
            documents: z.ZodArray<z.ZodString, "many">;
            country: z.ZodEnum<["BW", "ZA", "NA", "ZM", "ZW", "MZ", "MW", "LS", "SZ", "MU", "SC", "KM", "AO", "CD", "TZ"]>;
        } & {
            eventType: z.ZodLiteral<"TRANSFER">;
        }, "strip", z.ZodTypeAny, {
            date: string;
            country: "BW" | "ZA" | "NA" | "ZM" | "ZW" | "MZ" | "MW" | "LS" | "SZ" | "MU" | "SC" | "KM" | "AO" | "CD" | "TZ";
            documents: string[];
            eventType: "TRANSFER";
            fromOwnerId?: string | undefined;
            toOwnerId?: string | undefined;
            fromPartnerId?: string | undefined;
            toPartnerId?: string | undefined;
            salePrice?: number | undefined;
        }, {
            date: string;
            country: "BW" | "ZA" | "NA" | "ZM" | "ZW" | "MZ" | "MW" | "LS" | "SZ" | "MU" | "SC" | "KM" | "AO" | "CD" | "TZ";
            documents: string[];
            eventType: "TRANSFER";
            fromOwnerId?: string | undefined;
            toOwnerId?: string | undefined;
            fromPartnerId?: string | undefined;
            toPartnerId?: string | undefined;
            salePrice?: number | undefined;
        }>, z.ZodObject<{
            date: z.ZodString;
            mileage: z.ZodNumber;
            result: z.ZodEnum<["PASS", "FAIL", "CONDITIONAL"]>;
            notes: z.ZodOptional<z.ZodString>;
            photos: z.ZodArray<z.ZodString, "many">;
            documents: z.ZodArray<z.ZodString, "many">;
            inspectorId: z.ZodOptional<z.ZodString>;
            inspectionCenter: z.ZodOptional<z.ZodString>;
            country: z.ZodEnum<["BW", "ZA", "NA", "ZM", "ZW", "MZ", "MW", "LS", "SZ", "MU", "SC", "KM", "AO", "CD", "TZ"]>;
        } & {
            eventType: z.ZodLiteral<"INSPECTION">;
        }, "strip", z.ZodTypeAny, {
            date: string;
            mileage: number;
            country: "BW" | "ZA" | "NA" | "ZM" | "ZW" | "MZ" | "MW" | "LS" | "SZ" | "MU" | "SC" | "KM" | "AO" | "CD" | "TZ";
            photos: string[];
            documents: string[];
            result: "PASS" | "FAIL" | "CONDITIONAL";
            eventType: "INSPECTION";
            notes?: string | undefined;
            inspectorId?: string | undefined;
            inspectionCenter?: string | undefined;
        }, {
            date: string;
            mileage: number;
            country: "BW" | "ZA" | "NA" | "ZM" | "ZW" | "MZ" | "MW" | "LS" | "SZ" | "MU" | "SC" | "KM" | "AO" | "CD" | "TZ";
            photos: string[];
            documents: string[];
            result: "PASS" | "FAIL" | "CONDITIONAL";
            eventType: "INSPECTION";
            notes?: string | undefined;
            inspectorId?: string | undefined;
            inspectionCenter?: string | undefined;
        }>, z.ZodObject<{
            date: z.ZodString;
            claimNumber: z.ZodString;
            damageAmount: z.ZodNumber;
            description: z.ZodString;
            photos: z.ZodArray<z.ZodString, "many">;
            documents: z.ZodArray<z.ZodString, "many">;
            insurerId: z.ZodString;
            status: z.ZodEnum<["SUBMITTED", "ASSESSED", "PAID", "DENIED"]>;
            country: z.ZodEnum<["BW", "ZA", "NA", "ZM", "ZW", "MZ", "MW", "LS", "SZ", "MU", "SC", "KM", "AO", "CD", "TZ"]>;
        } & {
            eventType: z.ZodLiteral<"CLAIM">;
        }, "strip", z.ZodTypeAny, {
            date: string;
            status: "SUBMITTED" | "ASSESSED" | "PAID" | "DENIED";
            country: "BW" | "ZA" | "NA" | "ZM" | "ZW" | "MZ" | "MW" | "LS" | "SZ" | "MU" | "SC" | "KM" | "AO" | "CD" | "TZ";
            description: string;
            photos: string[];
            documents: string[];
            damageAmount: number;
            claimNumber: string;
            insurerId: string;
            eventType: "CLAIM";
        }, {
            date: string;
            status: "SUBMITTED" | "ASSESSED" | "PAID" | "DENIED";
            country: "BW" | "ZA" | "NA" | "ZM" | "ZW" | "MZ" | "MW" | "LS" | "SZ" | "MU" | "SC" | "KM" | "AO" | "CD" | "TZ";
            description: string;
            photos: string[];
            documents: string[];
            damageAmount: number;
            claimNumber: string;
            insurerId: string;
            eventType: "CLAIM";
        }>, z.ZodObject<{
            date: z.ZodString;
            port: z.ZodString;
            clearanceCert: z.ZodString;
            customsValue: z.ZodNumber;
            originCountry: z.ZodEnum<["BW", "ZA", "NA", "ZM", "ZW", "MZ", "MW", "LS", "SZ", "MU", "SC", "KM", "AO", "CD", "TZ"]>;
            destinationCountry: z.ZodEnum<["BW", "ZA", "NA", "ZM", "ZW", "MZ", "MW", "LS", "SZ", "MU", "SC", "KM", "AO", "CD", "TZ"]>;
            documents: z.ZodArray<z.ZodString, "many">;
        } & {
            eventType: z.ZodLiteral<"IMPORT">;
        }, "strip", z.ZodTypeAny, {
            date: string;
            port: string;
            clearanceCert: string;
            customsValue: number;
            documents: string[];
            originCountry: "BW" | "ZA" | "NA" | "ZM" | "ZW" | "MZ" | "MW" | "LS" | "SZ" | "MU" | "SC" | "KM" | "AO" | "CD" | "TZ";
            destinationCountry: "BW" | "ZA" | "NA" | "ZM" | "ZW" | "MZ" | "MW" | "LS" | "SZ" | "MU" | "SC" | "KM" | "AO" | "CD" | "TZ";
            eventType: "IMPORT";
        }, {
            date: string;
            port: string;
            clearanceCert: string;
            customsValue: number;
            documents: string[];
            originCountry: "BW" | "ZA" | "NA" | "ZM" | "ZW" | "MZ" | "MW" | "LS" | "SZ" | "MU" | "SC" | "KM" | "AO" | "CD" | "TZ";
            destinationCountry: "BW" | "ZA" | "NA" | "ZM" | "ZW" | "MZ" | "MW" | "LS" | "SZ" | "MU" | "SC" | "KM" | "AO" | "CD" | "TZ";
            eventType: "IMPORT";
        }>, z.ZodObject<{
            date: z.ZodString;
            policeReportNumber: z.ZodString;
            status: z.ZodEnum<["STOLEN", "RECOVERED", "SCRAPPED"]>;
            documents: z.ZodArray<z.ZodString, "many">;
            country: z.ZodEnum<["BW", "ZA", "NA", "ZM", "ZW", "MZ", "MW", "LS", "SZ", "MU", "SC", "KM", "AO", "CD", "TZ"]>;
        } & {
            eventType: z.ZodLiteral<"THEFT_FLAG">;
        }, "strip", z.ZodTypeAny, {
            date: string;
            status: "STOLEN" | "SCRAPPED" | "RECOVERED";
            country: "BW" | "ZA" | "NA" | "ZM" | "ZW" | "MZ" | "MW" | "LS" | "SZ" | "MU" | "SC" | "KM" | "AO" | "CD" | "TZ";
            documents: string[];
            policeReportNumber: string;
            eventType: "THEFT_FLAG";
        }, {
            date: string;
            status: "STOLEN" | "SCRAPPED" | "RECOVERED";
            country: "BW" | "ZA" | "NA" | "ZM" | "ZW" | "MZ" | "MW" | "LS" | "SZ" | "MU" | "SC" | "KM" | "AO" | "CD" | "TZ";
            documents: string[];
            policeReportNumber: string;
            eventType: "THEFT_FLAG";
        }>, z.ZodObject<{
            originalEventId: z.ZodString;
            verdict: z.ZodEnum<["PENDING", "GOLD_VERIFIED", "REJECTED", "FAKE"]>;
            notes: z.ZodOptional<z.ZodString>;
            adminId: z.ZodString;
        } & {
            eventType: z.ZodLiteral<"VERIFICATION">;
        }, "strip", z.ZodTypeAny, {
            originalEventId: string;
            verdict: "PENDING" | "GOLD_VERIFIED" | "REJECTED" | "FAKE";
            adminId: string;
            eventType: "VERIFICATION";
            notes?: string | undefined;
        }, {
            originalEventId: string;
            verdict: "PENDING" | "GOLD_VERIFIED" | "REJECTED" | "FAKE";
            adminId: string;
            eventType: "VERIFICATION";
            notes?: string | undefined;
        }>]>;
        prevHash: z.ZodString;
        currentHash: z.ZodString;
        batchAnchorHash: z.ZodOptional<z.ZodString>;
        verifiedByAdminId: z.ZodOptional<z.ZodString>;
        verificationStatus: z.ZodEnum<["PENDING", "GOLD_VERIFIED", "REJECTED", "FAKE"]>;
        verificationNotes: z.ZodOptional<z.ZodString>;
        createdAt: z.ZodString;
        updatedAt: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        vin: string;
        id: string;
        createdAt: string;
        updatedAt: string;
        eventType: "SERVICE" | "ACCIDENT" | "TRANSFER" | "INSPECTION" | "CLAIM" | "IMPORT" | "THEFT_FLAG" | "VERIFICATION";
        actor: {
            role: "BUYER" | "OWNER" | "INSURER" | "MECHANIC" | "ADMIN" | "GARAGE" | "DEALERSHIP" | "GOVT";
            verifiedByAdminId?: string | undefined;
            userId?: string | undefined;
            partnerId?: string | undefined;
        };
        payload: {
            date: string;
            mileage: number;
            country: "BW" | "ZA" | "NA" | "ZM" | "ZW" | "MZ" | "MW" | "LS" | "SZ" | "MU" | "SC" | "KM" | "AO" | "CD" | "TZ";
            description: string;
            photos: string[];
            documents: string[];
            eventType: "SERVICE";
            parts?: string[] | undefined;
            labourHours?: number | undefined;
            garageName?: string | undefined;
            cost?: number | undefined;
            garageId?: string | undefined;
        } | {
            date: string;
            country: "BW" | "ZA" | "NA" | "ZM" | "ZW" | "MZ" | "MW" | "LS" | "SZ" | "MU" | "SC" | "KM" | "AO" | "CD" | "TZ";
            description: string;
            photos: string[];
            documents: string[];
            eventType: "ACCIDENT";
            damageAmount?: number | undefined;
            location?: string | undefined;
            policeReportNumber?: string | undefined;
        } | {
            date: string;
            country: "BW" | "ZA" | "NA" | "ZM" | "ZW" | "MZ" | "MW" | "LS" | "SZ" | "MU" | "SC" | "KM" | "AO" | "CD" | "TZ";
            documents: string[];
            eventType: "TRANSFER";
            fromOwnerId?: string | undefined;
            toOwnerId?: string | undefined;
            fromPartnerId?: string | undefined;
            toPartnerId?: string | undefined;
            salePrice?: number | undefined;
        } | {
            date: string;
            mileage: number;
            country: "BW" | "ZA" | "NA" | "ZM" | "ZW" | "MZ" | "MW" | "LS" | "SZ" | "MU" | "SC" | "KM" | "AO" | "CD" | "TZ";
            photos: string[];
            documents: string[];
            result: "PASS" | "FAIL" | "CONDITIONAL";
            eventType: "INSPECTION";
            notes?: string | undefined;
            inspectorId?: string | undefined;
            inspectionCenter?: string | undefined;
        } | {
            date: string;
            status: "SUBMITTED" | "ASSESSED" | "PAID" | "DENIED";
            country: "BW" | "ZA" | "NA" | "ZM" | "ZW" | "MZ" | "MW" | "LS" | "SZ" | "MU" | "SC" | "KM" | "AO" | "CD" | "TZ";
            description: string;
            photos: string[];
            documents: string[];
            damageAmount: number;
            claimNumber: string;
            insurerId: string;
            eventType: "CLAIM";
        } | {
            date: string;
            port: string;
            clearanceCert: string;
            customsValue: number;
            documents: string[];
            originCountry: "BW" | "ZA" | "NA" | "ZM" | "ZW" | "MZ" | "MW" | "LS" | "SZ" | "MU" | "SC" | "KM" | "AO" | "CD" | "TZ";
            destinationCountry: "BW" | "ZA" | "NA" | "ZM" | "ZW" | "MZ" | "MW" | "LS" | "SZ" | "MU" | "SC" | "KM" | "AO" | "CD" | "TZ";
            eventType: "IMPORT";
        } | {
            date: string;
            status: "STOLEN" | "SCRAPPED" | "RECOVERED";
            country: "BW" | "ZA" | "NA" | "ZM" | "ZW" | "MZ" | "MW" | "LS" | "SZ" | "MU" | "SC" | "KM" | "AO" | "CD" | "TZ";
            documents: string[];
            policeReportNumber: string;
            eventType: "THEFT_FLAG";
        } | {
            originalEventId: string;
            verdict: "PENDING" | "GOLD_VERIFIED" | "REJECTED" | "FAKE";
            adminId: string;
            eventType: "VERIFICATION";
            notes?: string | undefined;
        };
        prevHash: string;
        currentHash: string;
        verificationStatus: "PENDING" | "GOLD_VERIFIED" | "REJECTED" | "FAKE";
        verifiedByAdminId?: string | undefined;
        batchAnchorHash?: string | undefined;
        verificationNotes?: string | undefined;
    }, {
        vin: string;
        id: string;
        createdAt: string;
        updatedAt: string;
        eventType: "SERVICE" | "ACCIDENT" | "TRANSFER" | "INSPECTION" | "CLAIM" | "IMPORT" | "THEFT_FLAG" | "VERIFICATION";
        actor: {
            role: "BUYER" | "OWNER" | "INSURER" | "MECHANIC" | "ADMIN" | "GARAGE" | "DEALERSHIP" | "GOVT";
            verifiedByAdminId?: string | undefined;
            userId?: string | undefined;
            partnerId?: string | undefined;
        };
        payload: {
            date: string;
            mileage: number;
            country: "BW" | "ZA" | "NA" | "ZM" | "ZW" | "MZ" | "MW" | "LS" | "SZ" | "MU" | "SC" | "KM" | "AO" | "CD" | "TZ";
            description: string;
            photos: string[];
            documents: string[];
            eventType: "SERVICE";
            parts?: string[] | undefined;
            labourHours?: number | undefined;
            garageName?: string | undefined;
            cost?: number | undefined;
            garageId?: string | undefined;
        } | {
            date: string;
            country: "BW" | "ZA" | "NA" | "ZM" | "ZW" | "MZ" | "MW" | "LS" | "SZ" | "MU" | "SC" | "KM" | "AO" | "CD" | "TZ";
            description: string;
            photos: string[];
            documents: string[];
            eventType: "ACCIDENT";
            damageAmount?: number | undefined;
            location?: string | undefined;
            policeReportNumber?: string | undefined;
        } | {
            date: string;
            country: "BW" | "ZA" | "NA" | "ZM" | "ZW" | "MZ" | "MW" | "LS" | "SZ" | "MU" | "SC" | "KM" | "AO" | "CD" | "TZ";
            documents: string[];
            eventType: "TRANSFER";
            fromOwnerId?: string | undefined;
            toOwnerId?: string | undefined;
            fromPartnerId?: string | undefined;
            toPartnerId?: string | undefined;
            salePrice?: number | undefined;
        } | {
            date: string;
            mileage: number;
            country: "BW" | "ZA" | "NA" | "ZM" | "ZW" | "MZ" | "MW" | "LS" | "SZ" | "MU" | "SC" | "KM" | "AO" | "CD" | "TZ";
            photos: string[];
            documents: string[];
            result: "PASS" | "FAIL" | "CONDITIONAL";
            eventType: "INSPECTION";
            notes?: string | undefined;
            inspectorId?: string | undefined;
            inspectionCenter?: string | undefined;
        } | {
            date: string;
            status: "SUBMITTED" | "ASSESSED" | "PAID" | "DENIED";
            country: "BW" | "ZA" | "NA" | "ZM" | "ZW" | "MZ" | "MW" | "LS" | "SZ" | "MU" | "SC" | "KM" | "AO" | "CD" | "TZ";
            description: string;
            photos: string[];
            documents: string[];
            damageAmount: number;
            claimNumber: string;
            insurerId: string;
            eventType: "CLAIM";
        } | {
            date: string;
            port: string;
            clearanceCert: string;
            customsValue: number;
            documents: string[];
            originCountry: "BW" | "ZA" | "NA" | "ZM" | "ZW" | "MZ" | "MW" | "LS" | "SZ" | "MU" | "SC" | "KM" | "AO" | "CD" | "TZ";
            destinationCountry: "BW" | "ZA" | "NA" | "ZM" | "ZW" | "MZ" | "MW" | "LS" | "SZ" | "MU" | "SC" | "KM" | "AO" | "CD" | "TZ";
            eventType: "IMPORT";
        } | {
            date: string;
            status: "STOLEN" | "SCRAPPED" | "RECOVERED";
            country: "BW" | "ZA" | "NA" | "ZM" | "ZW" | "MZ" | "MW" | "LS" | "SZ" | "MU" | "SC" | "KM" | "AO" | "CD" | "TZ";
            documents: string[];
            policeReportNumber: string;
            eventType: "THEFT_FLAG";
        } | {
            originalEventId: string;
            verdict: "PENDING" | "GOLD_VERIFIED" | "REJECTED" | "FAKE";
            adminId: string;
            eventType: "VERIFICATION";
            notes?: string | undefined;
        };
        prevHash: string;
        currentHash: string;
        verificationStatus: "PENDING" | "GOLD_VERIFIED" | "REJECTED" | "FAKE";
        verifiedByAdminId?: string | undefined;
        batchAnchorHash?: string | undefined;
        verificationNotes?: string | undefined;
    }>, "many">;
    vehicle: z.ZodObject<{
        id: z.ZodString;
        vin: z.ZodString;
        make: z.ZodString;
        model: z.ZodString;
        year: z.ZodNumber;
        trim: z.ZodOptional<z.ZodString>;
        engine: z.ZodOptional<z.ZodString>;
        color: z.ZodOptional<z.ZodString>;
        bodyType: z.ZodOptional<z.ZodString>;
        firstRegistrationDate: z.ZodOptional<z.ZodString>;
        firstRegistrationCountry: z.ZodOptional<z.ZodEnum<["BW", "ZA", "NA", "ZM", "ZW", "MZ", "MW", "LS", "SZ", "MU", "SC", "KM", "AO", "CD", "TZ"]>>;
        importHistory: z.ZodOptional<z.ZodArray<z.ZodObject<{
            date: z.ZodString;
            port: z.ZodString;
            clearanceCert: z.ZodOptional<z.ZodString>;
            country: z.ZodEnum<["BW", "ZA", "NA", "ZM", "ZW", "MZ", "MW", "LS", "SZ", "MU", "SC", "KM", "AO", "CD", "TZ"]>;
            customsValue: z.ZodOptional<z.ZodNumber>;
        }, "strip", z.ZodTypeAny, {
            date: string;
            port: string;
            country: "BW" | "ZA" | "NA" | "ZM" | "ZW" | "MZ" | "MW" | "LS" | "SZ" | "MU" | "SC" | "KM" | "AO" | "CD" | "TZ";
            clearanceCert?: string | undefined;
            customsValue?: number | undefined;
        }, {
            date: string;
            port: string;
            country: "BW" | "ZA" | "NA" | "ZM" | "ZW" | "MZ" | "MW" | "LS" | "SZ" | "MU" | "SC" | "KM" | "AO" | "CD" | "TZ";
            clearanceCert?: string | undefined;
            customsValue?: number | undefined;
        }>, "many">>;
        status: z.ZodEnum<["ACTIVE", "STOLEN", "SCRAPPED", "EXPORTED", "UNKNOWN"]>;
        createdAt: z.ZodString;
        updatedAt: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        vin: string;
        status: "ACTIVE" | "STOLEN" | "SCRAPPED" | "EXPORTED" | "UNKNOWN";
        id: string;
        make: string;
        model: string;
        year: number;
        createdAt: string;
        updatedAt: string;
        trim?: string | undefined;
        engine?: string | undefined;
        color?: string | undefined;
        bodyType?: string | undefined;
        firstRegistrationDate?: string | undefined;
        firstRegistrationCountry?: "BW" | "ZA" | "NA" | "ZM" | "ZW" | "MZ" | "MW" | "LS" | "SZ" | "MU" | "SC" | "KM" | "AO" | "CD" | "TZ" | undefined;
        importHistory?: {
            date: string;
            port: string;
            country: "BW" | "ZA" | "NA" | "ZM" | "ZW" | "MZ" | "MW" | "LS" | "SZ" | "MU" | "SC" | "KM" | "AO" | "CD" | "TZ";
            clearanceCert?: string | undefined;
            customsValue?: number | undefined;
        }[] | undefined;
    }, {
        vin: string;
        status: "ACTIVE" | "STOLEN" | "SCRAPPED" | "EXPORTED" | "UNKNOWN";
        id: string;
        make: string;
        model: string;
        year: number;
        createdAt: string;
        updatedAt: string;
        trim?: string | undefined;
        engine?: string | undefined;
        color?: string | undefined;
        bodyType?: string | undefined;
        firstRegistrationDate?: string | undefined;
        firstRegistrationCountry?: "BW" | "ZA" | "NA" | "ZM" | "ZW" | "MZ" | "MW" | "LS" | "SZ" | "MU" | "SC" | "KM" | "AO" | "CD" | "TZ" | undefined;
        importHistory?: {
            date: string;
            port: string;
            country: "BW" | "ZA" | "NA" | "ZM" | "ZW" | "MZ" | "MW" | "LS" | "SZ" | "MU" | "SC" | "KM" | "AO" | "CD" | "TZ";
            clearanceCert?: string | undefined;
            customsValue?: number | undefined;
        }[] | undefined;
    }>;
}, "strip", z.ZodTypeAny, {
    vin: string;
    vehicle: {
        vin: string;
        status: "ACTIVE" | "STOLEN" | "SCRAPPED" | "EXPORTED" | "UNKNOWN";
        id: string;
        make: string;
        model: string;
        year: number;
        createdAt: string;
        updatedAt: string;
        trim?: string | undefined;
        engine?: string | undefined;
        color?: string | undefined;
        bodyType?: string | undefined;
        firstRegistrationDate?: string | undefined;
        firstRegistrationCountry?: "BW" | "ZA" | "NA" | "ZM" | "ZW" | "MZ" | "MW" | "LS" | "SZ" | "MU" | "SC" | "KM" | "AO" | "CD" | "TZ" | undefined;
        importHistory?: {
            date: string;
            port: string;
            country: "BW" | "ZA" | "NA" | "ZM" | "ZW" | "MZ" | "MW" | "LS" | "SZ" | "MU" | "SC" | "KM" | "AO" | "CD" | "TZ";
            clearanceCert?: string | undefined;
            customsValue?: number | undefined;
        }[] | undefined;
    };
    events: {
        vin: string;
        id: string;
        createdAt: string;
        updatedAt: string;
        eventType: "SERVICE" | "ACCIDENT" | "TRANSFER" | "INSPECTION" | "CLAIM" | "IMPORT" | "THEFT_FLAG" | "VERIFICATION";
        actor: {
            role: "BUYER" | "OWNER" | "INSURER" | "MECHANIC" | "ADMIN" | "GARAGE" | "DEALERSHIP" | "GOVT";
            verifiedByAdminId?: string | undefined;
            userId?: string | undefined;
            partnerId?: string | undefined;
        };
        payload: {
            date: string;
            mileage: number;
            country: "BW" | "ZA" | "NA" | "ZM" | "ZW" | "MZ" | "MW" | "LS" | "SZ" | "MU" | "SC" | "KM" | "AO" | "CD" | "TZ";
            description: string;
            photos: string[];
            documents: string[];
            eventType: "SERVICE";
            parts?: string[] | undefined;
            labourHours?: number | undefined;
            garageName?: string | undefined;
            cost?: number | undefined;
            garageId?: string | undefined;
        } | {
            date: string;
            country: "BW" | "ZA" | "NA" | "ZM" | "ZW" | "MZ" | "MW" | "LS" | "SZ" | "MU" | "SC" | "KM" | "AO" | "CD" | "TZ";
            description: string;
            photos: string[];
            documents: string[];
            eventType: "ACCIDENT";
            damageAmount?: number | undefined;
            location?: string | undefined;
            policeReportNumber?: string | undefined;
        } | {
            date: string;
            country: "BW" | "ZA" | "NA" | "ZM" | "ZW" | "MZ" | "MW" | "LS" | "SZ" | "MU" | "SC" | "KM" | "AO" | "CD" | "TZ";
            documents: string[];
            eventType: "TRANSFER";
            fromOwnerId?: string | undefined;
            toOwnerId?: string | undefined;
            fromPartnerId?: string | undefined;
            toPartnerId?: string | undefined;
            salePrice?: number | undefined;
        } | {
            date: string;
            mileage: number;
            country: "BW" | "ZA" | "NA" | "ZM" | "ZW" | "MZ" | "MW" | "LS" | "SZ" | "MU" | "SC" | "KM" | "AO" | "CD" | "TZ";
            photos: string[];
            documents: string[];
            result: "PASS" | "FAIL" | "CONDITIONAL";
            eventType: "INSPECTION";
            notes?: string | undefined;
            inspectorId?: string | undefined;
            inspectionCenter?: string | undefined;
        } | {
            date: string;
            status: "SUBMITTED" | "ASSESSED" | "PAID" | "DENIED";
            country: "BW" | "ZA" | "NA" | "ZM" | "ZW" | "MZ" | "MW" | "LS" | "SZ" | "MU" | "SC" | "KM" | "AO" | "CD" | "TZ";
            description: string;
            photos: string[];
            documents: string[];
            damageAmount: number;
            claimNumber: string;
            insurerId: string;
            eventType: "CLAIM";
        } | {
            date: string;
            port: string;
            clearanceCert: string;
            customsValue: number;
            documents: string[];
            originCountry: "BW" | "ZA" | "NA" | "ZM" | "ZW" | "MZ" | "MW" | "LS" | "SZ" | "MU" | "SC" | "KM" | "AO" | "CD" | "TZ";
            destinationCountry: "BW" | "ZA" | "NA" | "ZM" | "ZW" | "MZ" | "MW" | "LS" | "SZ" | "MU" | "SC" | "KM" | "AO" | "CD" | "TZ";
            eventType: "IMPORT";
        } | {
            date: string;
            status: "STOLEN" | "SCRAPPED" | "RECOVERED";
            country: "BW" | "ZA" | "NA" | "ZM" | "ZW" | "MZ" | "MW" | "LS" | "SZ" | "MU" | "SC" | "KM" | "AO" | "CD" | "TZ";
            documents: string[];
            policeReportNumber: string;
            eventType: "THEFT_FLAG";
        } | {
            originalEventId: string;
            verdict: "PENDING" | "GOLD_VERIFIED" | "REJECTED" | "FAKE";
            adminId: string;
            eventType: "VERIFICATION";
            notes?: string | undefined;
        };
        prevHash: string;
        currentHash: string;
        verificationStatus: "PENDING" | "GOLD_VERIFIED" | "REJECTED" | "FAKE";
        verifiedByAdminId?: string | undefined;
        batchAnchorHash?: string | undefined;
        verificationNotes?: string | undefined;
    }[];
}, {
    vin: string;
    vehicle: {
        vin: string;
        status: "ACTIVE" | "STOLEN" | "SCRAPPED" | "EXPORTED" | "UNKNOWN";
        id: string;
        make: string;
        model: string;
        year: number;
        createdAt: string;
        updatedAt: string;
        trim?: string | undefined;
        engine?: string | undefined;
        color?: string | undefined;
        bodyType?: string | undefined;
        firstRegistrationDate?: string | undefined;
        firstRegistrationCountry?: "BW" | "ZA" | "NA" | "ZM" | "ZW" | "MZ" | "MW" | "LS" | "SZ" | "MU" | "SC" | "KM" | "AO" | "CD" | "TZ" | undefined;
        importHistory?: {
            date: string;
            port: string;
            country: "BW" | "ZA" | "NA" | "ZM" | "ZW" | "MZ" | "MW" | "LS" | "SZ" | "MU" | "SC" | "KM" | "AO" | "CD" | "TZ";
            clearanceCert?: string | undefined;
            customsValue?: number | undefined;
        }[] | undefined;
    };
    events: {
        vin: string;
        id: string;
        createdAt: string;
        updatedAt: string;
        eventType: "SERVICE" | "ACCIDENT" | "TRANSFER" | "INSPECTION" | "CLAIM" | "IMPORT" | "THEFT_FLAG" | "VERIFICATION";
        actor: {
            role: "BUYER" | "OWNER" | "INSURER" | "MECHANIC" | "ADMIN" | "GARAGE" | "DEALERSHIP" | "GOVT";
            verifiedByAdminId?: string | undefined;
            userId?: string | undefined;
            partnerId?: string | undefined;
        };
        payload: {
            date: string;
            mileage: number;
            country: "BW" | "ZA" | "NA" | "ZM" | "ZW" | "MZ" | "MW" | "LS" | "SZ" | "MU" | "SC" | "KM" | "AO" | "CD" | "TZ";
            description: string;
            photos: string[];
            documents: string[];
            eventType: "SERVICE";
            parts?: string[] | undefined;
            labourHours?: number | undefined;
            garageName?: string | undefined;
            cost?: number | undefined;
            garageId?: string | undefined;
        } | {
            date: string;
            country: "BW" | "ZA" | "NA" | "ZM" | "ZW" | "MZ" | "MW" | "LS" | "SZ" | "MU" | "SC" | "KM" | "AO" | "CD" | "TZ";
            description: string;
            photos: string[];
            documents: string[];
            eventType: "ACCIDENT";
            damageAmount?: number | undefined;
            location?: string | undefined;
            policeReportNumber?: string | undefined;
        } | {
            date: string;
            country: "BW" | "ZA" | "NA" | "ZM" | "ZW" | "MZ" | "MW" | "LS" | "SZ" | "MU" | "SC" | "KM" | "AO" | "CD" | "TZ";
            documents: string[];
            eventType: "TRANSFER";
            fromOwnerId?: string | undefined;
            toOwnerId?: string | undefined;
            fromPartnerId?: string | undefined;
            toPartnerId?: string | undefined;
            salePrice?: number | undefined;
        } | {
            date: string;
            mileage: number;
            country: "BW" | "ZA" | "NA" | "ZM" | "ZW" | "MZ" | "MW" | "LS" | "SZ" | "MU" | "SC" | "KM" | "AO" | "CD" | "TZ";
            photos: string[];
            documents: string[];
            result: "PASS" | "FAIL" | "CONDITIONAL";
            eventType: "INSPECTION";
            notes?: string | undefined;
            inspectorId?: string | undefined;
            inspectionCenter?: string | undefined;
        } | {
            date: string;
            status: "SUBMITTED" | "ASSESSED" | "PAID" | "DENIED";
            country: "BW" | "ZA" | "NA" | "ZM" | "ZW" | "MZ" | "MW" | "LS" | "SZ" | "MU" | "SC" | "KM" | "AO" | "CD" | "TZ";
            description: string;
            photos: string[];
            documents: string[];
            damageAmount: number;
            claimNumber: string;
            insurerId: string;
            eventType: "CLAIM";
        } | {
            date: string;
            port: string;
            clearanceCert: string;
            customsValue: number;
            documents: string[];
            originCountry: "BW" | "ZA" | "NA" | "ZM" | "ZW" | "MZ" | "MW" | "LS" | "SZ" | "MU" | "SC" | "KM" | "AO" | "CD" | "TZ";
            destinationCountry: "BW" | "ZA" | "NA" | "ZM" | "ZW" | "MZ" | "MW" | "LS" | "SZ" | "MU" | "SC" | "KM" | "AO" | "CD" | "TZ";
            eventType: "IMPORT";
        } | {
            date: string;
            status: "STOLEN" | "SCRAPPED" | "RECOVERED";
            country: "BW" | "ZA" | "NA" | "ZM" | "ZW" | "MZ" | "MW" | "LS" | "SZ" | "MU" | "SC" | "KM" | "AO" | "CD" | "TZ";
            documents: string[];
            policeReportNumber: string;
            eventType: "THEFT_FLAG";
        } | {
            originalEventId: string;
            verdict: "PENDING" | "GOLD_VERIFIED" | "REJECTED" | "FAKE";
            adminId: string;
            eventType: "VERIFICATION";
            notes?: string | undefined;
        };
        prevHash: string;
        currentHash: string;
        verificationStatus: "PENDING" | "GOLD_VERIFIED" | "REJECTED" | "FAKE";
        verifiedByAdminId?: string | undefined;
        batchAnchorHash?: string | undefined;
        verificationNotes?: string | undefined;
    }[];
}>;
export type AssessFraudRequest = z.infer<typeof AssessFraudRequestSchema>;
export declare const AssessAppraisalRequestSchema: z.ZodObject<{
    vin: z.ZodString;
    events: z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        vin: z.ZodString;
        eventType: z.ZodEnum<["SERVICE", "ACCIDENT", "TRANSFER", "INSPECTION", "CLAIM", "IMPORT", "THEFT_FLAG", "VERIFICATION"]>;
        actor: z.ZodObject<{
            role: z.ZodUnion<[z.ZodEnum<["BUYER", "OWNER", "INSURER", "MECHANIC", "ADMIN"]>, z.ZodEnum<["INSURER", "GARAGE", "DEALERSHIP", "GOVT"]>]>;
            userId: z.ZodOptional<z.ZodString>;
            partnerId: z.ZodOptional<z.ZodString>;
            verifiedByAdminId: z.ZodOptional<z.ZodString>;
        }, "strip", z.ZodTypeAny, {
            role: "BUYER" | "OWNER" | "INSURER" | "MECHANIC" | "ADMIN" | "GARAGE" | "DEALERSHIP" | "GOVT";
            verifiedByAdminId?: string | undefined;
            userId?: string | undefined;
            partnerId?: string | undefined;
        }, {
            role: "BUYER" | "OWNER" | "INSURER" | "MECHANIC" | "ADMIN" | "GARAGE" | "DEALERSHIP" | "GOVT";
            verifiedByAdminId?: string | undefined;
            userId?: string | undefined;
            partnerId?: string | undefined;
        }>;
        payload: z.ZodDiscriminatedUnion<"eventType", [z.ZodObject<{
            date: z.ZodString;
            mileage: z.ZodNumber;
            description: z.ZodString;
            parts: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
            labourHours: z.ZodOptional<z.ZodNumber>;
            cost: z.ZodOptional<z.ZodNumber>;
            photos: z.ZodArray<z.ZodString, "many">;
            documents: z.ZodArray<z.ZodString, "many">;
            garageId: z.ZodOptional<z.ZodString>;
            garageName: z.ZodOptional<z.ZodString>;
            country: z.ZodEnum<["BW", "ZA", "NA", "ZM", "ZW", "MZ", "MW", "LS", "SZ", "MU", "SC", "KM", "AO", "CD", "TZ"]>;
        } & {
            eventType: z.ZodLiteral<"SERVICE">;
        }, "strip", z.ZodTypeAny, {
            date: string;
            mileage: number;
            country: "BW" | "ZA" | "NA" | "ZM" | "ZW" | "MZ" | "MW" | "LS" | "SZ" | "MU" | "SC" | "KM" | "AO" | "CD" | "TZ";
            description: string;
            photos: string[];
            documents: string[];
            eventType: "SERVICE";
            parts?: string[] | undefined;
            labourHours?: number | undefined;
            garageName?: string | undefined;
            cost?: number | undefined;
            garageId?: string | undefined;
        }, {
            date: string;
            mileage: number;
            country: "BW" | "ZA" | "NA" | "ZM" | "ZW" | "MZ" | "MW" | "LS" | "SZ" | "MU" | "SC" | "KM" | "AO" | "CD" | "TZ";
            description: string;
            photos: string[];
            documents: string[];
            eventType: "SERVICE";
            parts?: string[] | undefined;
            labourHours?: number | undefined;
            garageName?: string | undefined;
            cost?: number | undefined;
            garageId?: string | undefined;
        }>, z.ZodObject<{
            date: z.ZodString;
            description: z.ZodString;
            damageAmount: z.ZodOptional<z.ZodNumber>;
            photos: z.ZodArray<z.ZodString, "many">;
            documents: z.ZodArray<z.ZodString, "many">;
            location: z.ZodOptional<z.ZodString>;
            policeReportNumber: z.ZodOptional<z.ZodString>;
            country: z.ZodEnum<["BW", "ZA", "NA", "ZM", "ZW", "MZ", "MW", "LS", "SZ", "MU", "SC", "KM", "AO", "CD", "TZ"]>;
        } & {
            eventType: z.ZodLiteral<"ACCIDENT">;
        }, "strip", z.ZodTypeAny, {
            date: string;
            country: "BW" | "ZA" | "NA" | "ZM" | "ZW" | "MZ" | "MW" | "LS" | "SZ" | "MU" | "SC" | "KM" | "AO" | "CD" | "TZ";
            description: string;
            photos: string[];
            documents: string[];
            eventType: "ACCIDENT";
            damageAmount?: number | undefined;
            location?: string | undefined;
            policeReportNumber?: string | undefined;
        }, {
            date: string;
            country: "BW" | "ZA" | "NA" | "ZM" | "ZW" | "MZ" | "MW" | "LS" | "SZ" | "MU" | "SC" | "KM" | "AO" | "CD" | "TZ";
            description: string;
            photos: string[];
            documents: string[];
            eventType: "ACCIDENT";
            damageAmount?: number | undefined;
            location?: string | undefined;
            policeReportNumber?: string | undefined;
        }>, z.ZodObject<{
            date: z.ZodString;
            fromOwnerId: z.ZodOptional<z.ZodString>;
            toOwnerId: z.ZodOptional<z.ZodString>;
            fromPartnerId: z.ZodOptional<z.ZodString>;
            toPartnerId: z.ZodOptional<z.ZodString>;
            salePrice: z.ZodOptional<z.ZodNumber>;
            documents: z.ZodArray<z.ZodString, "many">;
            country: z.ZodEnum<["BW", "ZA", "NA", "ZM", "ZW", "MZ", "MW", "LS", "SZ", "MU", "SC", "KM", "AO", "CD", "TZ"]>;
        } & {
            eventType: z.ZodLiteral<"TRANSFER">;
        }, "strip", z.ZodTypeAny, {
            date: string;
            country: "BW" | "ZA" | "NA" | "ZM" | "ZW" | "MZ" | "MW" | "LS" | "SZ" | "MU" | "SC" | "KM" | "AO" | "CD" | "TZ";
            documents: string[];
            eventType: "TRANSFER";
            fromOwnerId?: string | undefined;
            toOwnerId?: string | undefined;
            fromPartnerId?: string | undefined;
            toPartnerId?: string | undefined;
            salePrice?: number | undefined;
        }, {
            date: string;
            country: "BW" | "ZA" | "NA" | "ZM" | "ZW" | "MZ" | "MW" | "LS" | "SZ" | "MU" | "SC" | "KM" | "AO" | "CD" | "TZ";
            documents: string[];
            eventType: "TRANSFER";
            fromOwnerId?: string | undefined;
            toOwnerId?: string | undefined;
            fromPartnerId?: string | undefined;
            toPartnerId?: string | undefined;
            salePrice?: number | undefined;
        }>, z.ZodObject<{
            date: z.ZodString;
            mileage: z.ZodNumber;
            result: z.ZodEnum<["PASS", "FAIL", "CONDITIONAL"]>;
            notes: z.ZodOptional<z.ZodString>;
            photos: z.ZodArray<z.ZodString, "many">;
            documents: z.ZodArray<z.ZodString, "many">;
            inspectorId: z.ZodOptional<z.ZodString>;
            inspectionCenter: z.ZodOptional<z.ZodString>;
            country: z.ZodEnum<["BW", "ZA", "NA", "ZM", "ZW", "MZ", "MW", "LS", "SZ", "MU", "SC", "KM", "AO", "CD", "TZ"]>;
        } & {
            eventType: z.ZodLiteral<"INSPECTION">;
        }, "strip", z.ZodTypeAny, {
            date: string;
            mileage: number;
            country: "BW" | "ZA" | "NA" | "ZM" | "ZW" | "MZ" | "MW" | "LS" | "SZ" | "MU" | "SC" | "KM" | "AO" | "CD" | "TZ";
            photos: string[];
            documents: string[];
            result: "PASS" | "FAIL" | "CONDITIONAL";
            eventType: "INSPECTION";
            notes?: string | undefined;
            inspectorId?: string | undefined;
            inspectionCenter?: string | undefined;
        }, {
            date: string;
            mileage: number;
            country: "BW" | "ZA" | "NA" | "ZM" | "ZW" | "MZ" | "MW" | "LS" | "SZ" | "MU" | "SC" | "KM" | "AO" | "CD" | "TZ";
            photos: string[];
            documents: string[];
            result: "PASS" | "FAIL" | "CONDITIONAL";
            eventType: "INSPECTION";
            notes?: string | undefined;
            inspectorId?: string | undefined;
            inspectionCenter?: string | undefined;
        }>, z.ZodObject<{
            date: z.ZodString;
            claimNumber: z.ZodString;
            damageAmount: z.ZodNumber;
            description: z.ZodString;
            photos: z.ZodArray<z.ZodString, "many">;
            documents: z.ZodArray<z.ZodString, "many">;
            insurerId: z.ZodString;
            status: z.ZodEnum<["SUBMITTED", "ASSESSED", "PAID", "DENIED"]>;
            country: z.ZodEnum<["BW", "ZA", "NA", "ZM", "ZW", "MZ", "MW", "LS", "SZ", "MU", "SC", "KM", "AO", "CD", "TZ"]>;
        } & {
            eventType: z.ZodLiteral<"CLAIM">;
        }, "strip", z.ZodTypeAny, {
            date: string;
            status: "SUBMITTED" | "ASSESSED" | "PAID" | "DENIED";
            country: "BW" | "ZA" | "NA" | "ZM" | "ZW" | "MZ" | "MW" | "LS" | "SZ" | "MU" | "SC" | "KM" | "AO" | "CD" | "TZ";
            description: string;
            photos: string[];
            documents: string[];
            damageAmount: number;
            claimNumber: string;
            insurerId: string;
            eventType: "CLAIM";
        }, {
            date: string;
            status: "SUBMITTED" | "ASSESSED" | "PAID" | "DENIED";
            country: "BW" | "ZA" | "NA" | "ZM" | "ZW" | "MZ" | "MW" | "LS" | "SZ" | "MU" | "SC" | "KM" | "AO" | "CD" | "TZ";
            description: string;
            photos: string[];
            documents: string[];
            damageAmount: number;
            claimNumber: string;
            insurerId: string;
            eventType: "CLAIM";
        }>, z.ZodObject<{
            date: z.ZodString;
            port: z.ZodString;
            clearanceCert: z.ZodString;
            customsValue: z.ZodNumber;
            originCountry: z.ZodEnum<["BW", "ZA", "NA", "ZM", "ZW", "MZ", "MW", "LS", "SZ", "MU", "SC", "KM", "AO", "CD", "TZ"]>;
            destinationCountry: z.ZodEnum<["BW", "ZA", "NA", "ZM", "ZW", "MZ", "MW", "LS", "SZ", "MU", "SC", "KM", "AO", "CD", "TZ"]>;
            documents: z.ZodArray<z.ZodString, "many">;
        } & {
            eventType: z.ZodLiteral<"IMPORT">;
        }, "strip", z.ZodTypeAny, {
            date: string;
            port: string;
            clearanceCert: string;
            customsValue: number;
            documents: string[];
            originCountry: "BW" | "ZA" | "NA" | "ZM" | "ZW" | "MZ" | "MW" | "LS" | "SZ" | "MU" | "SC" | "KM" | "AO" | "CD" | "TZ";
            destinationCountry: "BW" | "ZA" | "NA" | "ZM" | "ZW" | "MZ" | "MW" | "LS" | "SZ" | "MU" | "SC" | "KM" | "AO" | "CD" | "TZ";
            eventType: "IMPORT";
        }, {
            date: string;
            port: string;
            clearanceCert: string;
            customsValue: number;
            documents: string[];
            originCountry: "BW" | "ZA" | "NA" | "ZM" | "ZW" | "MZ" | "MW" | "LS" | "SZ" | "MU" | "SC" | "KM" | "AO" | "CD" | "TZ";
            destinationCountry: "BW" | "ZA" | "NA" | "ZM" | "ZW" | "MZ" | "MW" | "LS" | "SZ" | "MU" | "SC" | "KM" | "AO" | "CD" | "TZ";
            eventType: "IMPORT";
        }>, z.ZodObject<{
            date: z.ZodString;
            policeReportNumber: z.ZodString;
            status: z.ZodEnum<["STOLEN", "RECOVERED", "SCRAPPED"]>;
            documents: z.ZodArray<z.ZodString, "many">;
            country: z.ZodEnum<["BW", "ZA", "NA", "ZM", "ZW", "MZ", "MW", "LS", "SZ", "MU", "SC", "KM", "AO", "CD", "TZ"]>;
        } & {
            eventType: z.ZodLiteral<"THEFT_FLAG">;
        }, "strip", z.ZodTypeAny, {
            date: string;
            status: "STOLEN" | "SCRAPPED" | "RECOVERED";
            country: "BW" | "ZA" | "NA" | "ZM" | "ZW" | "MZ" | "MW" | "LS" | "SZ" | "MU" | "SC" | "KM" | "AO" | "CD" | "TZ";
            documents: string[];
            policeReportNumber: string;
            eventType: "THEFT_FLAG";
        }, {
            date: string;
            status: "STOLEN" | "SCRAPPED" | "RECOVERED";
            country: "BW" | "ZA" | "NA" | "ZM" | "ZW" | "MZ" | "MW" | "LS" | "SZ" | "MU" | "SC" | "KM" | "AO" | "CD" | "TZ";
            documents: string[];
            policeReportNumber: string;
            eventType: "THEFT_FLAG";
        }>, z.ZodObject<{
            originalEventId: z.ZodString;
            verdict: z.ZodEnum<["PENDING", "GOLD_VERIFIED", "REJECTED", "FAKE"]>;
            notes: z.ZodOptional<z.ZodString>;
            adminId: z.ZodString;
        } & {
            eventType: z.ZodLiteral<"VERIFICATION">;
        }, "strip", z.ZodTypeAny, {
            originalEventId: string;
            verdict: "PENDING" | "GOLD_VERIFIED" | "REJECTED" | "FAKE";
            adminId: string;
            eventType: "VERIFICATION";
            notes?: string | undefined;
        }, {
            originalEventId: string;
            verdict: "PENDING" | "GOLD_VERIFIED" | "REJECTED" | "FAKE";
            adminId: string;
            eventType: "VERIFICATION";
            notes?: string | undefined;
        }>]>;
        prevHash: z.ZodString;
        currentHash: z.ZodString;
        batchAnchorHash: z.ZodOptional<z.ZodString>;
        verifiedByAdminId: z.ZodOptional<z.ZodString>;
        verificationStatus: z.ZodEnum<["PENDING", "GOLD_VERIFIED", "REJECTED", "FAKE"]>;
        verificationNotes: z.ZodOptional<z.ZodString>;
        createdAt: z.ZodString;
        updatedAt: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        vin: string;
        id: string;
        createdAt: string;
        updatedAt: string;
        eventType: "SERVICE" | "ACCIDENT" | "TRANSFER" | "INSPECTION" | "CLAIM" | "IMPORT" | "THEFT_FLAG" | "VERIFICATION";
        actor: {
            role: "BUYER" | "OWNER" | "INSURER" | "MECHANIC" | "ADMIN" | "GARAGE" | "DEALERSHIP" | "GOVT";
            verifiedByAdminId?: string | undefined;
            userId?: string | undefined;
            partnerId?: string | undefined;
        };
        payload: {
            date: string;
            mileage: number;
            country: "BW" | "ZA" | "NA" | "ZM" | "ZW" | "MZ" | "MW" | "LS" | "SZ" | "MU" | "SC" | "KM" | "AO" | "CD" | "TZ";
            description: string;
            photos: string[];
            documents: string[];
            eventType: "SERVICE";
            parts?: string[] | undefined;
            labourHours?: number | undefined;
            garageName?: string | undefined;
            cost?: number | undefined;
            garageId?: string | undefined;
        } | {
            date: string;
            country: "BW" | "ZA" | "NA" | "ZM" | "ZW" | "MZ" | "MW" | "LS" | "SZ" | "MU" | "SC" | "KM" | "AO" | "CD" | "TZ";
            description: string;
            photos: string[];
            documents: string[];
            eventType: "ACCIDENT";
            damageAmount?: number | undefined;
            location?: string | undefined;
            policeReportNumber?: string | undefined;
        } | {
            date: string;
            country: "BW" | "ZA" | "NA" | "ZM" | "ZW" | "MZ" | "MW" | "LS" | "SZ" | "MU" | "SC" | "KM" | "AO" | "CD" | "TZ";
            documents: string[];
            eventType: "TRANSFER";
            fromOwnerId?: string | undefined;
            toOwnerId?: string | undefined;
            fromPartnerId?: string | undefined;
            toPartnerId?: string | undefined;
            salePrice?: number | undefined;
        } | {
            date: string;
            mileage: number;
            country: "BW" | "ZA" | "NA" | "ZM" | "ZW" | "MZ" | "MW" | "LS" | "SZ" | "MU" | "SC" | "KM" | "AO" | "CD" | "TZ";
            photos: string[];
            documents: string[];
            result: "PASS" | "FAIL" | "CONDITIONAL";
            eventType: "INSPECTION";
            notes?: string | undefined;
            inspectorId?: string | undefined;
            inspectionCenter?: string | undefined;
        } | {
            date: string;
            status: "SUBMITTED" | "ASSESSED" | "PAID" | "DENIED";
            country: "BW" | "ZA" | "NA" | "ZM" | "ZW" | "MZ" | "MW" | "LS" | "SZ" | "MU" | "SC" | "KM" | "AO" | "CD" | "TZ";
            description: string;
            photos: string[];
            documents: string[];
            damageAmount: number;
            claimNumber: string;
            insurerId: string;
            eventType: "CLAIM";
        } | {
            date: string;
            port: string;
            clearanceCert: string;
            customsValue: number;
            documents: string[];
            originCountry: "BW" | "ZA" | "NA" | "ZM" | "ZW" | "MZ" | "MW" | "LS" | "SZ" | "MU" | "SC" | "KM" | "AO" | "CD" | "TZ";
            destinationCountry: "BW" | "ZA" | "NA" | "ZM" | "ZW" | "MZ" | "MW" | "LS" | "SZ" | "MU" | "SC" | "KM" | "AO" | "CD" | "TZ";
            eventType: "IMPORT";
        } | {
            date: string;
            status: "STOLEN" | "SCRAPPED" | "RECOVERED";
            country: "BW" | "ZA" | "NA" | "ZM" | "ZW" | "MZ" | "MW" | "LS" | "SZ" | "MU" | "SC" | "KM" | "AO" | "CD" | "TZ";
            documents: string[];
            policeReportNumber: string;
            eventType: "THEFT_FLAG";
        } | {
            originalEventId: string;
            verdict: "PENDING" | "GOLD_VERIFIED" | "REJECTED" | "FAKE";
            adminId: string;
            eventType: "VERIFICATION";
            notes?: string | undefined;
        };
        prevHash: string;
        currentHash: string;
        verificationStatus: "PENDING" | "GOLD_VERIFIED" | "REJECTED" | "FAKE";
        verifiedByAdminId?: string | undefined;
        batchAnchorHash?: string | undefined;
        verificationNotes?: string | undefined;
    }, {
        vin: string;
        id: string;
        createdAt: string;
        updatedAt: string;
        eventType: "SERVICE" | "ACCIDENT" | "TRANSFER" | "INSPECTION" | "CLAIM" | "IMPORT" | "THEFT_FLAG" | "VERIFICATION";
        actor: {
            role: "BUYER" | "OWNER" | "INSURER" | "MECHANIC" | "ADMIN" | "GARAGE" | "DEALERSHIP" | "GOVT";
            verifiedByAdminId?: string | undefined;
            userId?: string | undefined;
            partnerId?: string | undefined;
        };
        payload: {
            date: string;
            mileage: number;
            country: "BW" | "ZA" | "NA" | "ZM" | "ZW" | "MZ" | "MW" | "LS" | "SZ" | "MU" | "SC" | "KM" | "AO" | "CD" | "TZ";
            description: string;
            photos: string[];
            documents: string[];
            eventType: "SERVICE";
            parts?: string[] | undefined;
            labourHours?: number | undefined;
            garageName?: string | undefined;
            cost?: number | undefined;
            garageId?: string | undefined;
        } | {
            date: string;
            country: "BW" | "ZA" | "NA" | "ZM" | "ZW" | "MZ" | "MW" | "LS" | "SZ" | "MU" | "SC" | "KM" | "AO" | "CD" | "TZ";
            description: string;
            photos: string[];
            documents: string[];
            eventType: "ACCIDENT";
            damageAmount?: number | undefined;
            location?: string | undefined;
            policeReportNumber?: string | undefined;
        } | {
            date: string;
            country: "BW" | "ZA" | "NA" | "ZM" | "ZW" | "MZ" | "MW" | "LS" | "SZ" | "MU" | "SC" | "KM" | "AO" | "CD" | "TZ";
            documents: string[];
            eventType: "TRANSFER";
            fromOwnerId?: string | undefined;
            toOwnerId?: string | undefined;
            fromPartnerId?: string | undefined;
            toPartnerId?: string | undefined;
            salePrice?: number | undefined;
        } | {
            date: string;
            mileage: number;
            country: "BW" | "ZA" | "NA" | "ZM" | "ZW" | "MZ" | "MW" | "LS" | "SZ" | "MU" | "SC" | "KM" | "AO" | "CD" | "TZ";
            photos: string[];
            documents: string[];
            result: "PASS" | "FAIL" | "CONDITIONAL";
            eventType: "INSPECTION";
            notes?: string | undefined;
            inspectorId?: string | undefined;
            inspectionCenter?: string | undefined;
        } | {
            date: string;
            status: "SUBMITTED" | "ASSESSED" | "PAID" | "DENIED";
            country: "BW" | "ZA" | "NA" | "ZM" | "ZW" | "MZ" | "MW" | "LS" | "SZ" | "MU" | "SC" | "KM" | "AO" | "CD" | "TZ";
            description: string;
            photos: string[];
            documents: string[];
            damageAmount: number;
            claimNumber: string;
            insurerId: string;
            eventType: "CLAIM";
        } | {
            date: string;
            port: string;
            clearanceCert: string;
            customsValue: number;
            documents: string[];
            originCountry: "BW" | "ZA" | "NA" | "ZM" | "ZW" | "MZ" | "MW" | "LS" | "SZ" | "MU" | "SC" | "KM" | "AO" | "CD" | "TZ";
            destinationCountry: "BW" | "ZA" | "NA" | "ZM" | "ZW" | "MZ" | "MW" | "LS" | "SZ" | "MU" | "SC" | "KM" | "AO" | "CD" | "TZ";
            eventType: "IMPORT";
        } | {
            date: string;
            status: "STOLEN" | "SCRAPPED" | "RECOVERED";
            country: "BW" | "ZA" | "NA" | "ZM" | "ZW" | "MZ" | "MW" | "LS" | "SZ" | "MU" | "SC" | "KM" | "AO" | "CD" | "TZ";
            documents: string[];
            policeReportNumber: string;
            eventType: "THEFT_FLAG";
        } | {
            originalEventId: string;
            verdict: "PENDING" | "GOLD_VERIFIED" | "REJECTED" | "FAKE";
            adminId: string;
            eventType: "VERIFICATION";
            notes?: string | undefined;
        };
        prevHash: string;
        currentHash: string;
        verificationStatus: "PENDING" | "GOLD_VERIFIED" | "REJECTED" | "FAKE";
        verifiedByAdminId?: string | undefined;
        batchAnchorHash?: string | undefined;
        verificationNotes?: string | undefined;
    }>, "many">;
    vehicle: z.ZodObject<{
        id: z.ZodString;
        vin: z.ZodString;
        make: z.ZodString;
        model: z.ZodString;
        year: z.ZodNumber;
        trim: z.ZodOptional<z.ZodString>;
        engine: z.ZodOptional<z.ZodString>;
        color: z.ZodOptional<z.ZodString>;
        bodyType: z.ZodOptional<z.ZodString>;
        firstRegistrationDate: z.ZodOptional<z.ZodString>;
        firstRegistrationCountry: z.ZodOptional<z.ZodEnum<["BW", "ZA", "NA", "ZM", "ZW", "MZ", "MW", "LS", "SZ", "MU", "SC", "KM", "AO", "CD", "TZ"]>>;
        importHistory: z.ZodOptional<z.ZodArray<z.ZodObject<{
            date: z.ZodString;
            port: z.ZodString;
            clearanceCert: z.ZodOptional<z.ZodString>;
            country: z.ZodEnum<["BW", "ZA", "NA", "ZM", "ZW", "MZ", "MW", "LS", "SZ", "MU", "SC", "KM", "AO", "CD", "TZ"]>;
            customsValue: z.ZodOptional<z.ZodNumber>;
        }, "strip", z.ZodTypeAny, {
            date: string;
            port: string;
            country: "BW" | "ZA" | "NA" | "ZM" | "ZW" | "MZ" | "MW" | "LS" | "SZ" | "MU" | "SC" | "KM" | "AO" | "CD" | "TZ";
            clearanceCert?: string | undefined;
            customsValue?: number | undefined;
        }, {
            date: string;
            port: string;
            country: "BW" | "ZA" | "NA" | "ZM" | "ZW" | "MZ" | "MW" | "LS" | "SZ" | "MU" | "SC" | "KM" | "AO" | "CD" | "TZ";
            clearanceCert?: string | undefined;
            customsValue?: number | undefined;
        }>, "many">>;
        status: z.ZodEnum<["ACTIVE", "STOLEN", "SCRAPPED", "EXPORTED", "UNKNOWN"]>;
        createdAt: z.ZodString;
        updatedAt: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        vin: string;
        status: "ACTIVE" | "STOLEN" | "SCRAPPED" | "EXPORTED" | "UNKNOWN";
        id: string;
        make: string;
        model: string;
        year: number;
        createdAt: string;
        updatedAt: string;
        trim?: string | undefined;
        engine?: string | undefined;
        color?: string | undefined;
        bodyType?: string | undefined;
        firstRegistrationDate?: string | undefined;
        firstRegistrationCountry?: "BW" | "ZA" | "NA" | "ZM" | "ZW" | "MZ" | "MW" | "LS" | "SZ" | "MU" | "SC" | "KM" | "AO" | "CD" | "TZ" | undefined;
        importHistory?: {
            date: string;
            port: string;
            country: "BW" | "ZA" | "NA" | "ZM" | "ZW" | "MZ" | "MW" | "LS" | "SZ" | "MU" | "SC" | "KM" | "AO" | "CD" | "TZ";
            clearanceCert?: string | undefined;
            customsValue?: number | undefined;
        }[] | undefined;
    }, {
        vin: string;
        status: "ACTIVE" | "STOLEN" | "SCRAPPED" | "EXPORTED" | "UNKNOWN";
        id: string;
        make: string;
        model: string;
        year: number;
        createdAt: string;
        updatedAt: string;
        trim?: string | undefined;
        engine?: string | undefined;
        color?: string | undefined;
        bodyType?: string | undefined;
        firstRegistrationDate?: string | undefined;
        firstRegistrationCountry?: "BW" | "ZA" | "NA" | "ZM" | "ZW" | "MZ" | "MW" | "LS" | "SZ" | "MU" | "SC" | "KM" | "AO" | "CD" | "TZ" | undefined;
        importHistory?: {
            date: string;
            port: string;
            country: "BW" | "ZA" | "NA" | "ZM" | "ZW" | "MZ" | "MW" | "LS" | "SZ" | "MU" | "SC" | "KM" | "AO" | "CD" | "TZ";
            clearanceCert?: string | undefined;
            customsValue?: number | undefined;
        }[] | undefined;
    }>;
    marketContext: z.ZodOptional<z.ZodObject<{
        country: z.ZodEnum<["BW", "ZA", "NA", "ZM", "ZW", "MZ", "MW", "LS", "SZ", "MU", "SC", "KM", "AO", "CD", "TZ"]>;
        region: z.ZodOptional<z.ZodString>;
    }, "strip", z.ZodTypeAny, {
        country: "BW" | "ZA" | "NA" | "ZM" | "ZW" | "MZ" | "MW" | "LS" | "SZ" | "MU" | "SC" | "KM" | "AO" | "CD" | "TZ";
        region?: string | undefined;
    }, {
        country: "BW" | "ZA" | "NA" | "ZM" | "ZW" | "MZ" | "MW" | "LS" | "SZ" | "MU" | "SC" | "KM" | "AO" | "CD" | "TZ";
        region?: string | undefined;
    }>>;
}, "strip", z.ZodTypeAny, {
    vin: string;
    vehicle: {
        vin: string;
        status: "ACTIVE" | "STOLEN" | "SCRAPPED" | "EXPORTED" | "UNKNOWN";
        id: string;
        make: string;
        model: string;
        year: number;
        createdAt: string;
        updatedAt: string;
        trim?: string | undefined;
        engine?: string | undefined;
        color?: string | undefined;
        bodyType?: string | undefined;
        firstRegistrationDate?: string | undefined;
        firstRegistrationCountry?: "BW" | "ZA" | "NA" | "ZM" | "ZW" | "MZ" | "MW" | "LS" | "SZ" | "MU" | "SC" | "KM" | "AO" | "CD" | "TZ" | undefined;
        importHistory?: {
            date: string;
            port: string;
            country: "BW" | "ZA" | "NA" | "ZM" | "ZW" | "MZ" | "MW" | "LS" | "SZ" | "MU" | "SC" | "KM" | "AO" | "CD" | "TZ";
            clearanceCert?: string | undefined;
            customsValue?: number | undefined;
        }[] | undefined;
    };
    events: {
        vin: string;
        id: string;
        createdAt: string;
        updatedAt: string;
        eventType: "SERVICE" | "ACCIDENT" | "TRANSFER" | "INSPECTION" | "CLAIM" | "IMPORT" | "THEFT_FLAG" | "VERIFICATION";
        actor: {
            role: "BUYER" | "OWNER" | "INSURER" | "MECHANIC" | "ADMIN" | "GARAGE" | "DEALERSHIP" | "GOVT";
            verifiedByAdminId?: string | undefined;
            userId?: string | undefined;
            partnerId?: string | undefined;
        };
        payload: {
            date: string;
            mileage: number;
            country: "BW" | "ZA" | "NA" | "ZM" | "ZW" | "MZ" | "MW" | "LS" | "SZ" | "MU" | "SC" | "KM" | "AO" | "CD" | "TZ";
            description: string;
            photos: string[];
            documents: string[];
            eventType: "SERVICE";
            parts?: string[] | undefined;
            labourHours?: number | undefined;
            garageName?: string | undefined;
            cost?: number | undefined;
            garageId?: string | undefined;
        } | {
            date: string;
            country: "BW" | "ZA" | "NA" | "ZM" | "ZW" | "MZ" | "MW" | "LS" | "SZ" | "MU" | "SC" | "KM" | "AO" | "CD" | "TZ";
            description: string;
            photos: string[];
            documents: string[];
            eventType: "ACCIDENT";
            damageAmount?: number | undefined;
            location?: string | undefined;
            policeReportNumber?: string | undefined;
        } | {
            date: string;
            country: "BW" | "ZA" | "NA" | "ZM" | "ZW" | "MZ" | "MW" | "LS" | "SZ" | "MU" | "SC" | "KM" | "AO" | "CD" | "TZ";
            documents: string[];
            eventType: "TRANSFER";
            fromOwnerId?: string | undefined;
            toOwnerId?: string | undefined;
            fromPartnerId?: string | undefined;
            toPartnerId?: string | undefined;
            salePrice?: number | undefined;
        } | {
            date: string;
            mileage: number;
            country: "BW" | "ZA" | "NA" | "ZM" | "ZW" | "MZ" | "MW" | "LS" | "SZ" | "MU" | "SC" | "KM" | "AO" | "CD" | "TZ";
            photos: string[];
            documents: string[];
            result: "PASS" | "FAIL" | "CONDITIONAL";
            eventType: "INSPECTION";
            notes?: string | undefined;
            inspectorId?: string | undefined;
            inspectionCenter?: string | undefined;
        } | {
            date: string;
            status: "SUBMITTED" | "ASSESSED" | "PAID" | "DENIED";
            country: "BW" | "ZA" | "NA" | "ZM" | "ZW" | "MZ" | "MW" | "LS" | "SZ" | "MU" | "SC" | "KM" | "AO" | "CD" | "TZ";
            description: string;
            photos: string[];
            documents: string[];
            damageAmount: number;
            claimNumber: string;
            insurerId: string;
            eventType: "CLAIM";
        } | {
            date: string;
            port: string;
            clearanceCert: string;
            customsValue: number;
            documents: string[];
            originCountry: "BW" | "ZA" | "NA" | "ZM" | "ZW" | "MZ" | "MW" | "LS" | "SZ" | "MU" | "SC" | "KM" | "AO" | "CD" | "TZ";
            destinationCountry: "BW" | "ZA" | "NA" | "ZM" | "ZW" | "MZ" | "MW" | "LS" | "SZ" | "MU" | "SC" | "KM" | "AO" | "CD" | "TZ";
            eventType: "IMPORT";
        } | {
            date: string;
            status: "STOLEN" | "SCRAPPED" | "RECOVERED";
            country: "BW" | "ZA" | "NA" | "ZM" | "ZW" | "MZ" | "MW" | "LS" | "SZ" | "MU" | "SC" | "KM" | "AO" | "CD" | "TZ";
            documents: string[];
            policeReportNumber: string;
            eventType: "THEFT_FLAG";
        } | {
            originalEventId: string;
            verdict: "PENDING" | "GOLD_VERIFIED" | "REJECTED" | "FAKE";
            adminId: string;
            eventType: "VERIFICATION";
            notes?: string | undefined;
        };
        prevHash: string;
        currentHash: string;
        verificationStatus: "PENDING" | "GOLD_VERIFIED" | "REJECTED" | "FAKE";
        verifiedByAdminId?: string | undefined;
        batchAnchorHash?: string | undefined;
        verificationNotes?: string | undefined;
    }[];
    marketContext?: {
        country: "BW" | "ZA" | "NA" | "ZM" | "ZW" | "MZ" | "MW" | "LS" | "SZ" | "MU" | "SC" | "KM" | "AO" | "CD" | "TZ";
        region?: string | undefined;
    } | undefined;
}, {
    vin: string;
    vehicle: {
        vin: string;
        status: "ACTIVE" | "STOLEN" | "SCRAPPED" | "EXPORTED" | "UNKNOWN";
        id: string;
        make: string;
        model: string;
        year: number;
        createdAt: string;
        updatedAt: string;
        trim?: string | undefined;
        engine?: string | undefined;
        color?: string | undefined;
        bodyType?: string | undefined;
        firstRegistrationDate?: string | undefined;
        firstRegistrationCountry?: "BW" | "ZA" | "NA" | "ZM" | "ZW" | "MZ" | "MW" | "LS" | "SZ" | "MU" | "SC" | "KM" | "AO" | "CD" | "TZ" | undefined;
        importHistory?: {
            date: string;
            port: string;
            country: "BW" | "ZA" | "NA" | "ZM" | "ZW" | "MZ" | "MW" | "LS" | "SZ" | "MU" | "SC" | "KM" | "AO" | "CD" | "TZ";
            clearanceCert?: string | undefined;
            customsValue?: number | undefined;
        }[] | undefined;
    };
    events: {
        vin: string;
        id: string;
        createdAt: string;
        updatedAt: string;
        eventType: "SERVICE" | "ACCIDENT" | "TRANSFER" | "INSPECTION" | "CLAIM" | "IMPORT" | "THEFT_FLAG" | "VERIFICATION";
        actor: {
            role: "BUYER" | "OWNER" | "INSURER" | "MECHANIC" | "ADMIN" | "GARAGE" | "DEALERSHIP" | "GOVT";
            verifiedByAdminId?: string | undefined;
            userId?: string | undefined;
            partnerId?: string | undefined;
        };
        payload: {
            date: string;
            mileage: number;
            country: "BW" | "ZA" | "NA" | "ZM" | "ZW" | "MZ" | "MW" | "LS" | "SZ" | "MU" | "SC" | "KM" | "AO" | "CD" | "TZ";
            description: string;
            photos: string[];
            documents: string[];
            eventType: "SERVICE";
            parts?: string[] | undefined;
            labourHours?: number | undefined;
            garageName?: string | undefined;
            cost?: number | undefined;
            garageId?: string | undefined;
        } | {
            date: string;
            country: "BW" | "ZA" | "NA" | "ZM" | "ZW" | "MZ" | "MW" | "LS" | "SZ" | "MU" | "SC" | "KM" | "AO" | "CD" | "TZ";
            description: string;
            photos: string[];
            documents: string[];
            eventType: "ACCIDENT";
            damageAmount?: number | undefined;
            location?: string | undefined;
            policeReportNumber?: string | undefined;
        } | {
            date: string;
            country: "BW" | "ZA" | "NA" | "ZM" | "ZW" | "MZ" | "MW" | "LS" | "SZ" | "MU" | "SC" | "KM" | "AO" | "CD" | "TZ";
            documents: string[];
            eventType: "TRANSFER";
            fromOwnerId?: string | undefined;
            toOwnerId?: string | undefined;
            fromPartnerId?: string | undefined;
            toPartnerId?: string | undefined;
            salePrice?: number | undefined;
        } | {
            date: string;
            mileage: number;
            country: "BW" | "ZA" | "NA" | "ZM" | "ZW" | "MZ" | "MW" | "LS" | "SZ" | "MU" | "SC" | "KM" | "AO" | "CD" | "TZ";
            photos: string[];
            documents: string[];
            result: "PASS" | "FAIL" | "CONDITIONAL";
            eventType: "INSPECTION";
            notes?: string | undefined;
            inspectorId?: string | undefined;
            inspectionCenter?: string | undefined;
        } | {
            date: string;
            status: "SUBMITTED" | "ASSESSED" | "PAID" | "DENIED";
            country: "BW" | "ZA" | "NA" | "ZM" | "ZW" | "MZ" | "MW" | "LS" | "SZ" | "MU" | "SC" | "KM" | "AO" | "CD" | "TZ";
            description: string;
            photos: string[];
            documents: string[];
            damageAmount: number;
            claimNumber: string;
            insurerId: string;
            eventType: "CLAIM";
        } | {
            date: string;
            port: string;
            clearanceCert: string;
            customsValue: number;
            documents: string[];
            originCountry: "BW" | "ZA" | "NA" | "ZM" | "ZW" | "MZ" | "MW" | "LS" | "SZ" | "MU" | "SC" | "KM" | "AO" | "CD" | "TZ";
            destinationCountry: "BW" | "ZA" | "NA" | "ZM" | "ZW" | "MZ" | "MW" | "LS" | "SZ" | "MU" | "SC" | "KM" | "AO" | "CD" | "TZ";
            eventType: "IMPORT";
        } | {
            date: string;
            status: "STOLEN" | "SCRAPPED" | "RECOVERED";
            country: "BW" | "ZA" | "NA" | "ZM" | "ZW" | "MZ" | "MW" | "LS" | "SZ" | "MU" | "SC" | "KM" | "AO" | "CD" | "TZ";
            documents: string[];
            policeReportNumber: string;
            eventType: "THEFT_FLAG";
        } | {
            originalEventId: string;
            verdict: "PENDING" | "GOLD_VERIFIED" | "REJECTED" | "FAKE";
            adminId: string;
            eventType: "VERIFICATION";
            notes?: string | undefined;
        };
        prevHash: string;
        currentHash: string;
        verificationStatus: "PENDING" | "GOLD_VERIFIED" | "REJECTED" | "FAKE";
        verifiedByAdminId?: string | undefined;
        batchAnchorHash?: string | undefined;
        verificationNotes?: string | undefined;
    }[];
    marketContext?: {
        country: "BW" | "ZA" | "NA" | "ZM" | "ZW" | "MZ" | "MW" | "LS" | "SZ" | "MU" | "SC" | "KM" | "AO" | "CD" | "TZ";
        region?: string | undefined;
    } | undefined;
}>;
export type AssessAppraisalRequest = z.infer<typeof AssessAppraisalRequestSchema>;
export declare const ExtractOcrRequestSchema: z.ZodObject<{
    documentUrl: z.ZodString;
    documentType: z.ZodEnum<["INVOICE", "INSPECTION_REPORT", "REGISTRATION_CERTIFICATE", "INSURANCE_CLAIM", "POLICE_REPORT", "CUSTOMS_CLEARANCE", "BLUE_BOOK", "OMANG"]>;
}, "strip", z.ZodTypeAny, {
    documentUrl: string;
    documentType: "INVOICE" | "INSPECTION_REPORT" | "REGISTRATION_CERTIFICATE" | "INSURANCE_CLAIM" | "POLICE_REPORT" | "CUSTOMS_CLEARANCE" | "BLUE_BOOK" | "OMANG";
}, {
    documentUrl: string;
    documentType: "INVOICE" | "INSPECTION_REPORT" | "REGISTRATION_CERTIFICATE" | "INSURANCE_CLAIM" | "POLICE_REPORT" | "CUSTOMS_CLEARANCE" | "BLUE_BOOK" | "OMANG";
}>;
export type ExtractOcrRequest = z.infer<typeof ExtractOcrRequestSchema>;
//# sourceMappingURL=index.d.ts.map