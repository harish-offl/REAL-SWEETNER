import type {
  Certification,
  CustomerReview,
  Faq,
  FssaiLicence,
  ProductCompliance,
} from "@/lib/types";
import {
  getApprovedReviews,
  getPublicCertifications,
  getPublishedFaqs,
  isLicencePublic,
  toPublicProductCompliance,
} from "@/lib/compliance";
import { getComplianceData } from "@/lib/server/compliance-store";

export type PublicCompliance = {
  licence: FssaiLicence | null;
  certifications: Certification[];
  reviews: CustomerReview[];
  faqs: Faq[];
};

export function getPublicCompliance(): PublicCompliance {
  const data = getComplianceData();
  return {
    licence: isLicencePublic(data.licence) ? data.licence : null,
    certifications: getPublicCertifications(data.certifications),
    reviews: getApprovedReviews(data.reviews),
    faqs: getPublishedFaqs(data.faqs),
  };
}

export function getPublicProductCompliance(productId: string): ProductCompliance {
  const data = getComplianceData();
  return toPublicProductCompliance(data.productCompliance, productId);
}
