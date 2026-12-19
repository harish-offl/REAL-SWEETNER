import type {
  Certification,
  CustomerReview,
  Faq,
  FssaiLicence,
  ProductCompliance,
} from "@/lib/types";
import { PRODUCT_COMPLIANCE_FIELDS } from "@/lib/data/compliance";

export function todayISO(): string {
  return new Date().toISOString().slice(0, 10);
}

export function isNotExpired(date: string | null | undefined): boolean {
  if (!date) return true;
  return date >= todayISO();
}

export function isLicencePublic(licence: FssaiLicence): boolean {
  return (
    licence.status === "VERIFIED" &&
    Boolean(licence.licenceNumber) &&
    Boolean(licence.licenceHolder) &&
    Boolean(licence.licenceCategory) &&
    Boolean(licence.documentUrl) &&
    isNotExpired(licence.validityTo)
  );
}

export function isCertificationPublic(cert: Certification): boolean {
  return (
    cert.status === "VERIFIED" &&
    Boolean(cert.authority) &&
    Boolean(cert.expiryDate) &&
    isNotExpired(cert.expiryDate)
  );
}

export function getPublicCertifications(
  certifications: Certification[],
): Certification[] {
  return certifications.filter(isCertificationPublic);
}

function toPublicReview(review: CustomerReview): CustomerReview {
  const safe: CustomerReview = { ...review };
  delete safe.customerEmail;
  return safe;
}

export function getApprovedReviews(reviews: CustomerReview[]): CustomerReview[] {
  return [...reviews]
    .filter(
      (review) =>
        review.status === "APPROVED" &&
        Boolean(review.customerName) &&
        Boolean(review.customerCity) &&
        Boolean(review.customerState) &&
        Boolean(review.description),
    )
    .sort((a, b) => (b.reviewDate || "").localeCompare(a.reviewDate || ""))
    .map(toPublicReview);
}

export function getProductReviews(
  reviews: CustomerReview[],
  productNames: string[],
): CustomerReview[] {
  const names = new Set(productNames.map((name) => name.trim().toLowerCase()));
  return getApprovedReviews(reviews).filter((review) =>
    names.has(review.productPurchased.trim().toLowerCase()),
  );
}

export function getPublishedFaqs(faqs: Faq[]): Faq[] {
  return faqs.filter(
    (faq) =>
      faq.status === "APPROVED" &&
      Boolean(faq.question.trim()) &&
      Boolean(faq.answer && faq.answer.trim()),
  );
}

export function missingComplianceFields(
  compliance: ProductCompliance,
): string[] {
  return PRODUCT_COMPLIANCE_FIELDS.filter(
    (field) =>
      field.requiredForVerification &&
      !(compliance[field.key] ?? "").trim(),
  ).map((field) => field.label);
}

export function isProductComplianceComplete(
  compliance: ProductCompliance,
): boolean {
  return missingComplianceFields(compliance).length === 0;
}

export function getVerifiedProductCompliance(
  list: ProductCompliance[],
  productId: string,
): ProductCompliance | null {
  const record = list.find((item) => item.productId === productId);
  if (
    !record ||
    record.verificationStatus !== "VERIFIED" ||
    !isProductComplianceComplete(record)
  ) {
    return null;
  }
  return record;
}

export function toPublicProductCompliance(
  list: ProductCompliance[],
  productId: string,
): ProductCompliance {
  const verified = getVerifiedProductCompliance(list, productId);
  if (verified) return verified;
  return {
    productId,
    ingredientStatement: null,
    ingredientQuantities: null,
    ingredientFunction: null,
    allergenInfo: null,
    additivesPreservatives: null,
    servingSize: null,
    storageInstructions: null,
    manufacturerDetails: null,
    nutritionalInfo: null,
    verificationStatus: "PENDING",
    updatedAt: null,
  };
}

export function countMissingVerifiedFieldLabels(
  compliance: ProductCompliance,
): string[] {
  return missingComplianceFields(compliance);
}

export function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}
