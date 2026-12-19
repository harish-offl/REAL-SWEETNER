import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import type {
  AuditLogEntry,
  Certification,
  ClaimAudit,
  ClaimStatus,
  ComplianceData,
  ComplianceSection,
  CustomerReview,
  Faq,
  FaqCategory,
  FaqItemStatus,
  FssaiLicence,
  LicenceStatus,
  ProductCompliance,
  ReviewStatus,
  NotificationSettings,
} from "@/lib/types";
import {
  createDefaultComplianceData,
  defaultNotificationSettings,
  PRODUCT_COMPLIANCE_FIELDS,
} from "@/lib/data/compliance";
import { products } from "@/lib/data/products";
import { isValidReviewLocation, isReviewState } from "@/lib/data/regions";
import {
  DEFAULT_REVIEW_LANGUAGE,
  isReviewLanguage,
} from "@/lib/data/languages";
import { isProductComplianceComplete, todayISO } from "@/lib/compliance";

const LICENCE_STATUSES: LicenceStatus[] = ["PENDING", "UNDER_REVIEW", "VERIFIED"];
const REVIEW_STATUSES: ReviewStatus[] = ["PENDING", "APPROVED", "REJECTED", "DELETED"];
const FAQ_STATUSES: FaqItemStatus[] = ["PENDING", "APPROVED", "REJECTED"];
const CLAIM_STATUSES: ClaimStatus[] = [
  "UNVERIFIED",
  "UNDER_REVIEW",
  "APPROVED_FOR_PUBLICATION",
  "REJECTED",
];
const FAQ_CATEGORIES: FaqCategory[] = [
  "Products",
  "Usage",
  "Orders",
  "Shipping",
  "Support",
];
const MAX_AUDIT_ENTRIES = 400;

export class ComplianceValidationError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "ComplianceValidationError";
  }
}

export class DuplicateReviewError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "DuplicateReviewError";
  }
}

function dataDir(): string {
  return process.env.COMPLIANCE_DATA_DIR?.trim() || path.join(process.cwd(), "data");
}

function complianceFile(): string {
  return path.join(dataDir(), "compliance.json");
}

export function uploadsDir(): string {
  return path.join(dataDir(), "uploads");
}

function str(value: unknown): string {
  return typeof value === "string" ? value.trim() : "";
}

function strOrNull(value: unknown): string | null {
  const text = str(value);
  return text.length > 0 ? text : null;
}

function pickEnum<T extends string>(
  value: unknown,
  allowed: readonly T[],
  fallback: T,
): T {
  return typeof value === "string" && (allowed as readonly string[]).includes(value)
    ? (value as T)
    : fallback;
}

function isDateString(value: string): boolean {
  return /^\d{4}-\d{2}-\d{2}$/.test(value) && !Number.isNaN(new Date(`${value}T00:00:00`).getTime());
}

function dateOrNull(value: unknown, label: string): string | null {
  const text = strOrNull(value);
  if (!text) return null;
  if (!isDateString(text)) throw new ComplianceValidationError(`${label} must be a valid date (YYYY-MM-DD).`);
  return text;
}

function isoNow(): string {
  return new Date().toISOString();
}

function newId(prefix: string): string {
  return `${prefix}-${crypto.randomUUID()}`;
}

function normalizeLicence(raw: unknown): FssaiLicence {
  const source = (raw && typeof raw === "object" ? raw : {}) as Partial<FssaiLicence>;
  return {
    id: "f-1",
    licenceNumber: strOrNull(source.licenceNumber),
    licenceHolder: strOrNull(source.licenceHolder),
    licenceCategory: strOrNull(source.licenceCategory),
    validityFrom: strOrNull(source.validityFrom),
    validityTo: strOrNull(source.validityTo),
    status: pickEnum(source.status, LICENCE_STATUSES, "PENDING"),
    documentUrl: strOrNull(source.documentUrl),
    uploadedAt: strOrNull(source.uploadedAt),
    updatedAt: strOrNull(source.updatedAt),
  };
}

function normalizeCertification(raw: unknown, index: number): Certification {
  const source = (raw && typeof raw === "object" ? raw : {}) as Partial<Certification>;
  return {
    id: str(source.id) || `cert-${index + 1}`,
    title: str(source.title),
    authority: strOrNull(source.authority),
    product: strOrNull(source.product),
    issueDate: strOrNull(source.issueDate),
    expiryDate: strOrNull(source.expiryDate),
    status: pickEnum(source.status, LICENCE_STATUSES, "PENDING"),
    documentUrl: strOrNull(source.documentUrl),
    uploadedAt: strOrNull(source.uploadedAt),
  };
}

function normalizeReview(raw: unknown, index: number): CustomerReview {
  const source = (raw && typeof raw === "object" ? raw : {}) as Partial<CustomerReview>;
  const rating = Number(source.rating);
  const status = pickEnum(source.status, REVIEW_STATUSES, "PENDING");
  return {
    id: str(source.id) || `review-${index + 1}`,
    customerName: str(source.customerName),
    customerCity: str(source.customerCity),
    customerState: str(source.customerState),
    language: isReviewLanguage(source.language)
      ? source.language
      : DEFAULT_REVIEW_LANGUAGE,
    productPurchased: str(source.productPurchased),
    description: str(source.description),
    rating: Number.isFinite(rating) ? Math.min(5, Math.max(1, Math.round(rating))) : 5,
    reviewDate: str(source.reviewDate),
    verifiedPurchase: Boolean(source.verifiedPurchase),
    status,
    reviewTitle: str(source.reviewTitle),
    customerEmail: str(source.customerEmail),
    productId: strOrNull(source.productId),
    imageUrl: strOrNull(source.imageUrl),
    approvedAt: status === "APPROVED" && str(source.approvedAt) ? str(source.approvedAt) : null,
  };
}

function normalizeFaq(raw: unknown, index: number): Faq {
  const source = (raw && typeof raw === "object" ? raw : {}) as Partial<Faq>;
  return {
    id: str(source.id) || `faq-${index + 1}`,
    question: str(source.question),
    answer: strOrNull(source.answer),
    category: pickEnum(source.category, FAQ_CATEGORIES, "Products"),
    status: pickEnum(source.status, FAQ_STATUSES, "PENDING"),
  };
}

function normalizeClaim(raw: unknown, index: number): ClaimAudit {
  const source = (raw && typeof raw === "object" ? raw : {}) as Partial<ClaimAudit>;
  return {
    id: str(source.id) || `claim-${index + 1}`,
    claim: str(source.claim),
    location: str(source.location),
    supportingDocument: strOrNull(source.supportingDocument),
    status: pickEnum(source.status, CLAIM_STATUSES, "UNVERIFIED"),
    responsibleReviewer: strOrNull(source.responsibleReviewer),
    approvalDate: strOrNull(source.approvalDate),
  };
}

function normalizeProductCompliance(
  raw: unknown,
  productId: string,
): ProductCompliance {
  const source = (raw && typeof raw === "object" ? raw : {}) as Partial<ProductCompliance>;
  return {
    productId,
    ingredientStatement: strOrNull(source.ingredientStatement),
    ingredientQuantities: strOrNull(source.ingredientQuantities),
    ingredientFunction: strOrNull(source.ingredientFunction),
    allergenInfo: strOrNull(source.allergenInfo),
    additivesPreservatives: strOrNull(source.additivesPreservatives),
    servingSize: strOrNull(source.servingSize),
    storageInstructions: strOrNull(source.storageInstructions),
    manufacturerDetails: strOrNull(source.manufacturerDetails),
    nutritionalInfo: strOrNull(source.nutritionalInfo),
    verificationStatus: pickEnum(source.verificationStatus, LICENCE_STATUSES, "PENDING"),
    updatedAt: strOrNull(source.updatedAt),
  };
}

function normalizeAuditEntry(raw: unknown, index: number): AuditLogEntry | null {
  const source = (raw && typeof raw === "object" ? raw : {}) as Partial<AuditLogEntry>;
  const section = str(source.section);
  if (!section) return null;
  return {
    id: str(source.id) || `audit-${index + 1}`,
    timestamp: str(source.timestamp) || isoNow(),
    actor: str(source.actor) || "admin",
    action: str(source.action) || "UPDATE",
    section: section as ComplianceSection,
    summary: str(source.summary),
  };
}

function normalizeComplianceData(raw: unknown): ComplianceData {
  const defaults = createDefaultComplianceData();
  if (!raw || typeof raw !== "object") return defaults;
  const source = raw as Partial<ComplianceData>;

  const rawProducts = Array.isArray(source.productCompliance)
    ? source.productCompliance
    : [];
  const productCompliance = products.map((product) => {
    const existing = rawProducts.find(
      (item) => item && typeof item === "object" && (item as ProductCompliance).productId === product.id,
    );
    return normalizeProductCompliance(existing, product.id);
  });

  const auditLog = (Array.isArray(source.auditLog) ? source.auditLog : [])
    .map((entry, index) => normalizeAuditEntry(entry, index))
    .filter((entry): entry is AuditLogEntry => entry !== null)
    .slice(-MAX_AUDIT_ENTRIES);

  return {
    version: 1,
    licence: normalizeLicence(source.licence),
    certifications: (Array.isArray(source.certifications) ? source.certifications : []).map(
      normalizeCertification,
    ),
    reviews: (Array.isArray(source.reviews) ? source.reviews : []).map(normalizeReview),
    faqs: (Array.isArray(source.faqs) ? source.faqs : defaults.faqs).map(normalizeFaq),
    claims: (Array.isArray(source.claims) ? source.claims : defaults.claims).map(
      normalizeClaim,
    ),
    productCompliance,
    notificationSettings: normalizeNotificationSettings(source.notificationSettings),
    auditLog,
    updatedAt: str(source.updatedAt) || isoNow(),
  };
}

function normalizeNotificationSettings(value: unknown): NotificationSettings {
  const source = value && typeof value === "object" ? (value as Partial<NotificationSettings>) : {};
  return {
    reviewNotificationsEnabled:
      typeof source.reviewNotificationsEnabled === "boolean"
        ? source.reviewNotificationsEnabled
        : defaultNotificationSettings.reviewNotificationsEnabled,
    purchaseNotificationsEnabled:
      typeof source.purchaseNotificationsEnabled === "boolean"
        ? source.purchaseNotificationsEnabled
        : defaultNotificationSettings.purchaseNotificationsEnabled,
    reviewPopupDuration:
      typeof source.reviewPopupDuration === "number" &&
      Number.isFinite(source.reviewPopupDuration) &&
      source.reviewPopupDuration > 0
        ? source.reviewPopupDuration
        : defaultNotificationSettings.reviewPopupDuration,
    purchasePopupDuration:
      typeof source.purchasePopupDuration === "number" &&
      Number.isFinite(source.purchasePopupDuration) &&
      source.purchasePopupDuration > 0
        ? source.purchasePopupDuration
        : defaultNotificationSettings.purchasePopupDuration,
    enableProductImages:
      typeof source.enableProductImages === "boolean"
        ? source.enableProductImages
        : defaultNotificationSettings.enableProductImages,
    enableCustomerFirstNames:
      typeof source.enableCustomerFirstNames === "boolean"
        ? source.enableCustomerFirstNames
        : defaultNotificationSettings.enableCustomerFirstNames,
    maxVisiblePopups:
      typeof source.maxVisiblePopups === "number" &&
      Number.isInteger(source.maxVisiblePopups) &&
      source.maxVisiblePopups > 0
        ? source.maxVisiblePopups
        : defaultNotificationSettings.maxVisiblePopups,
  };
}

function validateNotificationSettings(value: unknown): NotificationSettings {
  return normalizeNotificationSettings(value);
}

export function getComplianceData(): ComplianceData {
  try {
    const file = complianceFile();
    if (!fs.existsSync(file)) return createDefaultComplianceData();
    const parsed: unknown = JSON.parse(fs.readFileSync(file, "utf8"));
    return normalizeComplianceData(parsed);
  } catch (error) {
    console.error("[compliance-store] Failed to read compliance data; using defaults.", error);
    return createDefaultComplianceData();
  }
}

function writeComplianceData(data: ComplianceData): void {
  const dir = dataDir();
  fs.mkdirSync(dir, { recursive: true });
  const file = complianceFile();
  const temp = `${file}.tmp-${process.pid}-${crypto.randomBytes(4).toString("hex")}`;
  fs.writeFileSync(temp, `${JSON.stringify(data, null, 2)}\n`, "utf8");
  try {
    fs.renameSync(temp, file);
  } catch {
    fs.copyFileSync(temp, file);
    fs.unlinkSync(temp);
  }
}

function validateLicence(value: unknown, existing: FssaiLicence): FssaiLicence {
  const source = (value && typeof value === "object" ? value : {}) as Partial<FssaiLicence>;
  const status = pickEnum(source.status, LICENCE_STATUSES, "PENDING");
  const licence: FssaiLicence = {
    id: "f-1",
    licenceNumber: strOrNull(source.licenceNumber),
    licenceHolder: strOrNull(source.licenceHolder),
    licenceCategory: strOrNull(source.licenceCategory),
    validityFrom: dateOrNull(source.validityFrom, "Validity from"),
    validityTo: dateOrNull(source.validityTo, "Validity to"),
    status,
    documentUrl: strOrNull(source.documentUrl),
    uploadedAt:
      source.documentUrl && source.documentUrl === existing.documentUrl
        ? existing.uploadedAt
        : source.documentUrl
          ? strOrNull(source.uploadedAt) ?? isoNow()
          : null,
    updatedAt: isoNow(),
  };
  if (licence.validityFrom && licence.validityTo && licence.validityTo < licence.validityFrom) {
    throw new ComplianceValidationError("Licence validity end date must be on or after the start date.");
  }
  if (status === "VERIFIED") {
    if (!licence.licenceNumber || !/^\d{14}$/.test(licence.licenceNumber)) {
      throw new ComplianceValidationError("A 14-digit FSSAI licence number is required to mark the licence VERIFIED.");
    }
    if (!licence.licenceHolder) {
      throw new ComplianceValidationError("Licence holder is required to mark the licence VERIFIED.");
    }
    if (!licence.licenceCategory) {
      throw new ComplianceValidationError("Licence category is required to mark the licence VERIFIED.");
    }
    if (!licence.validityTo) {
      throw new ComplianceValidationError("Licence validity end date is required to mark the licence VERIFIED.");
    }
    if (licence.validityTo < todayISO()) {
      throw new ComplianceValidationError("An expired FSSAI licence cannot be marked VERIFIED.");
    }
    if (!licence.documentUrl) {
      throw new ComplianceValidationError("Upload the licence document before marking the licence VERIFIED.");
    }
  }
  return licence;
}

function validateCertifications(value: unknown): Certification[] {
  if (!Array.isArray(value)) throw new ComplianceValidationError("Certifications must be a list.");
  const result: Certification[] = [];
  value.forEach((raw, index) => {
    const source = (raw && typeof raw === "object" ? raw : {}) as Partial<Certification>;
    const title = str(source.title);
    const authority = strOrNull(source.authority);
    const product = strOrNull(source.product);
    const documentUrl = strOrNull(source.documentUrl);
    if (!title && !authority && !product && !documentUrl) return;
    if (!title) {
      throw new ComplianceValidationError(`Certification ${index + 1}: title is required.`);
    }
    const status = pickEnum(source.status, LICENCE_STATUSES, "PENDING");
    const issueDate = dateOrNull(source.issueDate, `Certification "${title}" issue date`);
    const expiryDate = dateOrNull(source.expiryDate, `Certification "${title}" expiry date`);
    if (issueDate && expiryDate && expiryDate < issueDate) {
      throw new ComplianceValidationError(`Certification "${title}": expiry date must be on or after the issue date.`);
    }
    if (status === "VERIFIED") {
      if (!authority) {
        throw new ComplianceValidationError(`Certification "${title}": issuing authority is required before verification.`);
      }
      if (!expiryDate) {
        throw new ComplianceValidationError(`Certification "${title}": expiry date is required before verification.`);
      }
      if (expiryDate < todayISO()) {
        throw new ComplianceValidationError(`Certification "${title}" has expired and cannot be marked VERIFIED.`);
      }
      if (!documentUrl) {
        throw new ComplianceValidationError(`Certification "${title}": upload the certificate document before verification.`);
      }
    }
    result.push({
      id: str(source.id) || newId("cert"),
      title,
      authority,
      product,
      issueDate,
      expiryDate,
      status,
      documentUrl,
      uploadedAt: documentUrl ? strOrNull(source.uploadedAt) ?? isoNow() : null,
    });
  });
  return result;
}

function validateReviews(value: unknown): CustomerReview[] {
  if (!Array.isArray(value)) throw new ComplianceValidationError("Reviews must be a list.");
  const result: CustomerReview[] = [];
  value.forEach((raw, index) => {
    const source = (raw && typeof raw === "object" ? raw : {}) as Partial<CustomerReview>;
    const customerName = str(source.customerName);
    const customerCity = str(source.customerCity);
    const customerState = str(source.customerState);
    const language = isReviewLanguage(source.language)
      ? source.language
      : DEFAULT_REVIEW_LANGUAGE;
    const productPurchased = str(source.productPurchased);
    const description = str(source.description);
    if (
      !customerName &&
      !customerCity &&
      !customerState &&
      !description &&
      !productPurchased
    ) {
      return;
    }
    const rating = Math.round(Number(source.rating));
    if (!Number.isFinite(rating) || rating < 1 || rating > 5) {
      throw new ComplianceValidationError(`Review ${index + 1}: rating must be a whole number from 1 to 5.`);
    }
    const status = pickEnum(source.status, REVIEW_STATUSES, "PENDING");
    const reviewDate = dateOrNull(source.reviewDate, `Review ${index + 1} date`) ?? "";
    const approvedAt = strOrNull(source.approvedAt);
    if (status === "APPROVED") {
      if (!customerName) {
        throw new ComplianceValidationError(`Review ${index + 1}: customer display name is required before approval.`);
      }
      if (!customerCity || !customerState || !isValidReviewLocation(customerCity, customerState)) {
        throw new ComplianceValidationError(`Review ${index + 1}: a valid South or Central Indian city and state are required before approval.`);
      }
      if (!productPurchased) {
        throw new ComplianceValidationError(`Review ${index + 1}: product purchased is required before approval.`);
      }
      if (description.length < 10) {
        throw new ComplianceValidationError(`Review ${index + 1}: review text must be at least 10 characters before approval.`);
      }
      if (!str(source.reviewTitle)) {
        throw new ComplianceValidationError(`Review ${index + 1}: review title is required before approval.`);
      }
      if (!reviewDate) {
        throw new ComplianceValidationError(`Review ${index + 1}: review date is required before approval.`);
      }
    }
    result.push({
      id: str(source.id) || newId("review"),
      customerName,
      customerCity,
      customerState,
      language,
      productPurchased,
      description,
      rating,
      reviewDate,
      verifiedPurchase: Boolean(source.verifiedPurchase),
      status,
      reviewTitle: str(source.reviewTitle),
      customerEmail: str(source.customerEmail),
      productId: strOrNull(source.productId),
      imageUrl: strOrNull(source.imageUrl),
      approvedAt: status === "APPROVED" ? (approvedAt ?? isoNow()) : null,
    });
  });
  return result;
}

function validateFaqs(value: unknown): Faq[] {
  if (!Array.isArray(value)) throw new ComplianceValidationError("FAQs must be a list.");
  const result: Faq[] = [];
  value.forEach((raw, index) => {
    const source = (raw && typeof raw === "object" ? raw : {}) as Partial<Faq>;
    const question = str(source.question);
    const answer = strOrNull(source.answer);
    if (!question && !answer) return;
    if (!question) {
      throw new ComplianceValidationError(`FAQ ${index + 1}: question is required.`);
    }
    const status = pickEnum(source.status, FAQ_STATUSES, "PENDING");
    if (status === "APPROVED" && (!answer || answer.length < 5)) {
      throw new ComplianceValidationError(`FAQ "${question}": a verified answer is required before approval.`);
    }
    result.push({
      id: str(source.id) || newId("faq"),
      question,
      answer,
      category: pickEnum(source.category, FAQ_CATEGORIES, "Products"),
      status,
    });
  });
  return result;
}

function validateClaims(value: unknown): ClaimAudit[] {
  if (!Array.isArray(value)) throw new ComplianceValidationError("Claims must be a list.");
  const result: ClaimAudit[] = [];
  value.forEach((raw, index) => {
    const source = (raw && typeof raw === "object" ? raw : {}) as Partial<ClaimAudit>;
    const claim = str(source.claim);
    const location = str(source.location);
    if (!claim && !location) return;
    if (!claim) throw new ComplianceValidationError(`Claim ${index + 1}: claim text is required.`);
    if (!location) throw new ComplianceValidationError(`Claim ${index + 1}: location is required.`);
    const status = pickEnum(source.status, CLAIM_STATUSES, "UNVERIFIED");
    const supportingDocument = strOrNull(source.supportingDocument);
    const responsibleReviewer = strOrNull(source.responsibleReviewer);
    const approvalDate = dateOrNull(source.approvalDate, `Claim "${claim}" approval date`);
    if (status === "APPROVED_FOR_PUBLICATION") {
      if (!supportingDocument) {
        throw new ComplianceValidationError(`Claim "${claim}": a supporting document is required for approval.`);
      }
      if (!responsibleReviewer) {
        throw new ComplianceValidationError(`Claim "${claim}": a responsible reviewer is required for approval.`);
      }
      if (!approvalDate) {
        throw new ComplianceValidationError(`Claim "${claim}": an approval date is required for approval.`);
      }
    }
    result.push({
      id: str(source.id) || newId("claim"),
      claim,
      location,
      supportingDocument,
      status,
      responsibleReviewer,
      approvalDate,
    });
  });
  return result;
}

function validateProductCompliance(value: unknown): ProductCompliance[] {
  if (!Array.isArray(value)) {
    throw new ComplianceValidationError("Product compliance must be a list.");
  }
  const sources = value
    .filter((item): item is Partial<ProductCompliance> => Boolean(item) && typeof item === "object")
    .reduce<Map<string, Partial<ProductCompliance>>>((map, item) => {
      const id = str(item.productId);
      if (id) map.set(id, item);
      return map;
    }, new Map());

  return products.map((product) => {
    const source = sources.get(product.id) ?? {};
    const entry: ProductCompliance = {
      productId: product.id,
      ingredientStatement: strOrNull(source.ingredientStatement),
      ingredientQuantities: strOrNull(source.ingredientQuantities),
      ingredientFunction: strOrNull(source.ingredientFunction),
      allergenInfo: strOrNull(source.allergenInfo),
      additivesPreservatives: strOrNull(source.additivesPreservatives),
      servingSize: strOrNull(source.servingSize),
      storageInstructions: strOrNull(source.storageInstructions),
      manufacturerDetails: strOrNull(source.manufacturerDetails),
      nutritionalInfo: strOrNull(source.nutritionalInfo),
      verificationStatus: pickEnum(source.verificationStatus, LICENCE_STATUSES, "PENDING"),
      updatedAt: isoNow(),
    };
    if (entry.verificationStatus === "VERIFIED" && !isProductComplianceComplete(entry)) {
      const missing = PRODUCT_COMPLIANCE_FIELDS.filter(
        (field) => field.requiredForVerification && !(entry[field.key] ?? "").trim(),
      ).map((field) => field.label);
      throw new ComplianceValidationError(
        `${product.name}: complete all required fields before verification (${missing.join(", ")}).`,
      );
    }
    return entry;
  });
}

const SECTION_LABELS: Record<ComplianceSection, string> = {
  licence: "FSSAI licence",
  certifications: "Certifications",
  reviews: "Customer reviews",
  faqs: "FAQs",
  claims: "Marketing claims",
  products: "Product compliance",
  notificationSettings: "Notification settings",
};

export function describeSection(section: ComplianceSection): string {
  return SECTION_LABELS[section];
}

export function applyComplianceUpdate(
  section: ComplianceSection,
  value: unknown,
  summary?: string,
): ComplianceData {
  const current = getComplianceData();
  const next: ComplianceData = { ...current };

  switch (section) {
    case "licence":
      next.licence = validateLicence(value, current.licence);
      break;
    case "certifications":
      next.certifications = validateCertifications(value);
      break;
    case "reviews":
      next.reviews = validateReviews(value);
      break;
    case "faqs":
      next.faqs = validateFaqs(value);
      break;
    case "claims":
      next.claims = validateClaims(value);
      break;
    case "products":
      next.productCompliance = validateProductCompliance(value);
      break;
    case "notificationSettings":
      next.notificationSettings = validateNotificationSettings(value);
      break;
    default:
      throw new ComplianceValidationError("Unknown compliance section.");
  }

  const now = isoNow();
  const cleanSummary = (summary ?? "").trim();
  const entry: AuditLogEntry = {
    id: newId("audit"),
    timestamp: now,
    actor: "admin",
    action: "UPDATE",
    section,
    summary:
      cleanSummary ||
      `Updated ${SECTION_LABELS[section].toLowerCase()} (${Array.isArray(value) ? `${value.length} item(s)` : "record"}).`,
  };
  next.auditLog = [...current.auditLog, entry].slice(-MAX_AUDIT_ENTRIES);
  next.updatedAt = now;
  next.version = 1;

  writeComplianceData(next);
  return next;
}

export type ReviewSubmission = {
  customerName: string;
  customerEmail: string;
  customerCity: string;
  customerState: string;
  language: string;
  productPurchased: string;
  productId?: string | null;
  rating: number;
  reviewTitle: string;
  description: string;
  imageUrl?: string | null;
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function normalizeReviewText(value: string): string {
  return value.replace(/\s+/g, " ").trim().toLowerCase();
}

export function isDuplicateReviewSubmission(
  input: Pick<
    ReviewSubmission,
    "customerEmail" | "productPurchased" | "rating" | "description"
  >,
): boolean {
  const email = str(input.customerEmail).toLowerCase();
  const product = str(input.productPurchased);
  const rating = Math.round(Number(input.rating));
  const description = normalizeReviewText(str(input.description));
  if (!email || !product || !description) return false;
  return getComplianceData().reviews.some(
    (review) =>
      (review.status === "PENDING" || review.status === "APPROVED") &&
      review.customerEmail?.trim().toLowerCase() === email &&
      review.productPurchased.trim() === product &&
      Math.round(review.rating) === rating &&
      normalizeReviewText(review.description) === description,
  );
}

export function submitCustomerReview(input: ReviewSubmission): CustomerReview {
  const customerName = str(input.customerName);
  const customerEmail = str(input.customerEmail).toLowerCase();
  const customerCity = str(input.customerCity);
  const customerState = str(input.customerState);
  const language = str(input.language);
  const productPurchased = str(input.productPurchased);
  const reviewTitle = str(input.reviewTitle);
  const description = str(input.description);
  const imageUrl = strOrNull(input.imageUrl);
  const rating = Math.round(Number(input.rating));

  if (customerName.length < 2 || customerName.length > 80) {
    throw new ComplianceValidationError("Please enter your name (2–80 characters).");
  }
  if (!EMAIL_PATTERN.test(customerEmail) || customerEmail.length > 160) {
    throw new ComplianceValidationError("Please enter a valid email address.");
  }
  if (!isReviewState(customerState)) {
    throw new ComplianceValidationError("Please select your state from the list.");
  }
  if (!isValidReviewLocation(customerCity, customerState)) {
    throw new ComplianceValidationError("Please select your city from the list for your state.");
  }
  if (!isReviewLanguage(language)) {
    throw new ComplianceValidationError("Please select the language of your review.");
  }
  if (!productPurchased) {
    throw new ComplianceValidationError("Please select the product you purchased.");
  }
  if (!Number.isFinite(rating) || rating < 1 || rating > 5) {
    throw new ComplianceValidationError("Please choose a rating from 1 to 5 stars.");
  }
  if (reviewTitle.length < 3 || reviewTitle.length > 100) {
    throw new ComplianceValidationError("Please add a review title (3–100 characters).");
  }
  if (description.length < 10) {
    throw new ComplianceValidationError("Please write at least 10 characters in your review.");
  }
  if (description.length > 1500) {
    throw new ComplianceValidationError("Review text must be 1,500 characters or fewer.");
  }
  if (imageUrl && !imageUrl.startsWith("/api/reviews/image/")) {
    throw new ComplianceValidationError("The review image reference is not valid.");
  }
  if (
    isDuplicateReviewSubmission({
      customerEmail,
      productPurchased,
      rating,
      description,
    })
  ) {
    throw new DuplicateReviewError(
      "It looks like you have already submitted this review. Please wait for moderation before sending it again.",
    );
  }

  const current = getComplianceData();
  const review: CustomerReview = {
    id: newId("review"),
    customerName,
    customerEmail,
    customerCity,
    customerState,
    language,
    productPurchased,
    productId: strOrNull(input.productId),
    reviewTitle,
    description,
    rating,
    reviewDate: todayISO(),
    verifiedPurchase: false,
    status: "PENDING",
    imageUrl,
  };
  const now = isoNow();
  const entry: AuditLogEntry = {
    id: newId("audit"),
    timestamp: now,
    actor: "customer",
    action: "SUBMIT",
    section: "reviews",
    summary: `New pending review from ${customerName} for ${productPurchased}.`,
  };
  const next: ComplianceData = {
    ...current,
    reviews: [...current.reviews, review],
    auditLog: [...current.auditLog, entry].slice(-MAX_AUDIT_ENTRIES),
    updatedAt: now,
    version: 1,
  };
  writeComplianceData(next);
  return review;
}

export const MAX_UPLOAD_BYTES = 5 * 1024 * 1024;

type UploadType = {
  ext: string;
  sniff: (buffer: Buffer) => boolean;
};

const UPLOAD_TYPES: Record<string, UploadType> = {
  "application/pdf": {
    ext: "pdf",
    sniff: (buffer) => buffer.subarray(0, 5).toString("latin1") === "%PDF-",
  },
  "image/png": {
    ext: "png",
    sniff: (buffer) =>
      buffer.length > 8 &&
      buffer[0] === 0x89 &&
      buffer[1] === 0x50 &&
      buffer[2] === 0x4e &&
      buffer[3] === 0x47,
  },
  "image/jpeg": {
    ext: "jpg",
    sniff: (buffer) =>
      buffer.length > 3 && buffer[0] === 0xff && buffer[1] === 0xd8 && buffer[2] === 0xff,
  },
  "image/webp": {
    ext: "webp",
    sniff: (buffer) =>
      buffer.length > 12 &&
      buffer.subarray(0, 4).toString("latin1") === "RIFF" &&
      buffer.subarray(8, 12).toString("latin1") === "WEBP",
  },
};

const MIME_BY_EXT: Record<string, string> = {
  pdf: "application/pdf",
  png: "image/png",
  jpg: "image/jpeg",
  jpeg: "image/jpeg",
  webp: "image/webp",
};

export type StoredUpload = {
  filename: string;
  originalName: string;
  size: number;
  mime: string;
};

export async function saveUpload(file: File): Promise<StoredUpload> {
  if (!file || typeof file === "string") {
    throw new ComplianceValidationError("No file was uploaded.");
  }
  const mime = (file.type || "").toLowerCase();
  const type = UPLOAD_TYPES[mime];
  if (!type) {
    throw new ComplianceValidationError("Unsupported file type. Upload a PDF, PNG, JPG or WebP file.");
  }
  if (file.size === 0) {
    throw new ComplianceValidationError("The uploaded file is empty.");
  }
  if (file.size > MAX_UPLOAD_BYTES) {
    throw new ComplianceValidationError("File is too large. The maximum size is 5 MB.");
  }
  const buffer = Buffer.from(await file.arrayBuffer());
  if (buffer.length > MAX_UPLOAD_BYTES) {
    throw new ComplianceValidationError("File is too large. The maximum size is 5 MB.");
  }
  if (!type.sniff(buffer)) {
    throw new ComplianceValidationError("The file contents do not match the declared file type.");
  }
  fs.mkdirSync(uploadsDir(), { recursive: true });
  const filename = `${Date.now()}-${crypto.randomBytes(8).toString("hex")}.${type.ext}`;
  fs.writeFileSync(path.join(uploadsDir(), filename), buffer);
  const originalName =
    typeof file.name === "string" && file.name.trim()
      ? file.name.replace(/[^\w.\- ()]/g, "_").slice(0, 120)
      : filename;
  return { filename, originalName, size: buffer.length, mime };
}

export function resolveUpload(
  name: string,
): { filePath: string; mime: string; filename: string } | null {
  const filename = path.basename(name);
  if (
    filename !== name ||
    !/^[A-Za-z0-9][A-Za-z0-9._-]*$/.test(filename) ||
    filename.includes("..")
  ) {
    return null;
  }
  const ext = filename.split(".").pop()?.toLowerCase() ?? "";
  const mime = MIME_BY_EXT[ext];
  if (!mime) return null;
  const filePath = path.join(uploadsDir(), filename);
  if (!fs.existsSync(filePath)) return null;
  return { filePath, mime, filename };
}

export const MAX_REVIEW_IMAGE_BYTES = 4 * 1024 * 1024;

export function reviewUploadsDir(): string {
  return path.join(dataDir(), "reviews");
}

export async function saveReviewImage(file: File): Promise<StoredUpload> {
  if (!file || typeof file === "string") {
    throw new ComplianceValidationError("No image was uploaded.");
  }
  const mime = (file.type || "").toLowerCase();
  const type = UPLOAD_TYPES[mime];
  if (!type || !mime.startsWith("image/")) {
    throw new ComplianceValidationError("Upload a PNG, JPG or WebP image.");
  }
  if (file.size === 0) {
    throw new ComplianceValidationError("The uploaded image is empty.");
  }
  if (file.size > MAX_REVIEW_IMAGE_BYTES) {
    throw new ComplianceValidationError("Image is too large. The maximum size is 4 MB.");
  }
  const buffer = Buffer.from(await file.arrayBuffer());
  if (buffer.length > MAX_REVIEW_IMAGE_BYTES) {
    throw new ComplianceValidationError("Image is too large. The maximum size is 4 MB.");
  }
  if (!type.sniff(buffer)) {
    throw new ComplianceValidationError("The image contents do not match the declared file type.");
  }
  fs.mkdirSync(reviewUploadsDir(), { recursive: true });
  const filename = `review-${Date.now()}-${crypto.randomBytes(8).toString("hex")}.${type.ext}`;
  fs.writeFileSync(path.join(reviewUploadsDir(), filename), buffer);
  const originalName =
    typeof file.name === "string" && file.name.trim()
      ? file.name.replace(/[^\w.\- ()]/g, "_").slice(0, 120)
      : filename;
  return { filename, originalName, size: buffer.length, mime };
}

export function resolveReviewImage(
  name: string,
): { filePath: string; mime: string; filename: string } | null {
  const filename = path.basename(name);
  if (
    filename !== name ||
    !/^review-[A-Za-z0-9._-]+\.(png|jpe?g|webp)$/i.test(filename) ||
    filename.includes("..")
  ) {
    return null;
  }
  const ext = filename.split(".").pop()?.toLowerCase() ?? "";
  const mime = MIME_BY_EXT[ext];
  if (!mime) return null;
  const filePath = path.join(reviewUploadsDir(), filename);
  if (!fs.existsSync(filePath)) return null;
  return { filePath, mime, filename };
}
