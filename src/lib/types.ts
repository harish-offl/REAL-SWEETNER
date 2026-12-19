import type { ReviewLanguage } from "@/lib/data/languages";

export type ProductCategory =
  | "Drops"
  | "Powder"
  | "Sachets"
  | "Value Packs";

export type ProductShape = "bottle" | "pouch" | "jar" | "box";

export type ProductVariant = {
  id: string;
  label: string;
  price: number;
  compareAtPrice?: number;
  inStock: boolean;
};

export type Spec = {
  label: string;
  value: string;
};

export type ProductImage = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

export type Product = {
  id: string;
  slug: string;
  name: string;
  shortName: string;
  tagline: string;
  description: string;
  image?: ProductImage;
  category: ProductCategory;
  format: string;
  weight: string;
  shape: ProductShape;
  accent: string;
  accentSoft: string;
  price: number;
  compareAtPrice?: number;
  featured: boolean;
  isNew?: boolean;
  inStock: boolean;
  stock: number;
  variants?: ProductVariant[];
  highlights: string[];
  ingredients: string;
  howToUse: string[];
  storage: string;
  specifications: Spec[];
  nutrition: Spec[];
};

export type Recipe = {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  category: "Tea" | "Coffee" | "Breakfast" | "Baking" | "Desserts" | "Smoothies";
  time: string;
  servings: string;
  difficulty: "Easy" | "Medium";
  accent: string;
  accentSoft: string;
  productSlug: string;
  intro: string;
  ingredients: string[];
  steps: string[];
  tips?: string[];
};

export type CartLine = {
  productId: string;
  variantId?: string;
  quantity: number;
};

export type CartDetailedLine = CartLine & {
  product: Product;
  unitPrice: number;
  lineTotal: number;
  variantLabel?: string;
};

export type OrderStatus =
  | "pending"
  | "confirmed"
  | "packed"
  | "shipped"
  | "delivered"
  | "cancelled";

export type AdminRole =
  | "super_admin"
  | "content_manager"
  | "order_manager"
  | "review_manager";

export type DemoOrder = {
  id: string;
  createdAt: string;
  customer: {
    name: string;
    email: string;
    phone: string;
    address: string;
    city: string;
    state: string;
    pincode: string;
  };
  lines: {
    productId: string;
    name: string;
    variantLabel?: string;
    quantity: number;
    unitPrice: number;
  }[];
  subtotal: number;
  shipping: number;
  discount: number;
  total: number;
  paymentMethod: "razorpay" | "cod";
  status: OrderStatus;
  demo: boolean;
};

export type LicenceStatus = "PENDING" | "UNDER_REVIEW" | "VERIFIED";
export type ReviewStatus = "PENDING" | "APPROVED" | "REJECTED" | "DELETED";
export type ClaimStatus =
  | "UNVERIFIED"
  | "UNDER_REVIEW"
  | "APPROVED_FOR_PUBLICATION"
  | "REJECTED";
export type FaqItemStatus = "PENDING" | "APPROVED" | "REJECTED";
export type FaqCategory = "Products" | "Usage" | "Orders" | "Shipping" | "Support";

export type Faq = {
  id: string;
  question: string;
  answer: string | null;
  category: FaqCategory;
  status: FaqItemStatus;
};

export type Certification = {
  id: string;
  title: string;
  authority: string | null;
  product: string | null;
  issueDate: string | null;
  expiryDate: string | null;
  status: LicenceStatus;
  documentUrl: string | null;
  uploadedAt: string | null;
};

export type Coupon = {
  code: string;
  description: string;
  type: "percent" | "flat";
  value: number;
  minSubtotal: number;
  active: boolean;
};

export type FssaiLicence = {
  id: string;
  licenceNumber: string | null;
  licenceHolder: string | null;
  licenceCategory: string | null;
  validityFrom: string | null;
  validityTo: string | null;
  status: LicenceStatus;
  documentUrl: string | null;
  uploadedAt: string | null;
  updatedAt: string | null;
};

export type CustomerReview = {
  id: string;
  customerName: string;
  customerCity: string;
  customerState: string;
  language: ReviewLanguage;
  productPurchased: string;
  description: string;
  rating: number;
  reviewDate: string;
  verifiedPurchase: boolean;
  status: ReviewStatus;
  reviewTitle?: string;
  customerEmail?: string;
  productId?: string | null;
  imageUrl?: string | null;
  approvedAt?: string | null;
};

export type ClaimAudit = {
  id: string;
  claim: string;
  location: string;
  supportingDocument: string | null;
  status: ClaimStatus;
  responsibleReviewer: string | null;
  approvalDate: string | null;
};

export type ProductCompliance = {
  productId: string;
  ingredientStatement: string | null;
  ingredientQuantities: string | null;
  ingredientFunction: string | null;
  allergenInfo: string | null;
  additivesPreservatives: string | null;
  servingSize: string | null;
  storageInstructions: string | null;
  manufacturerDetails: string | null;
  nutritionalInfo: string | null;
  verificationStatus: LicenceStatus;
  updatedAt: string | null;
};

export type ComplianceSection =
  | "licence"
  | "certifications"
  | "reviews"
  | "faqs"
  | "claims"
  | "products"
  | "notificationSettings";

export type NotificationSettings = {
  reviewNotificationsEnabled: boolean;
  purchaseNotificationsEnabled: boolean;
  reviewPopupDuration: number;
  purchasePopupDuration: number;
  enableProductImages: boolean;
  enableCustomerFirstNames: boolean;
  maxVisiblePopups: number;
};

export type AuditLogEntry = {
  id: string;
  timestamp: string;
  actor: string;
  action: string;
  section: ComplianceSection;
  summary: string;
};

export type ComplianceData = {
  version: number;
  licence: FssaiLicence;
  certifications: Certification[];
  reviews: CustomerReview[];
  faqs: Faq[];
  claims: ClaimAudit[];
  productCompliance: ProductCompliance[];
  notificationSettings: NotificationSettings;
  auditLog: AuditLogEntry[];
  updatedAt: string;
};
