import type {
  Certification,
  ClaimAudit,
  ComplianceData,
  CustomerReview,
  Faq,
  FssaiLicence,
  NotificationSettings,
  ProductCompliance,
} from "@/lib/types";
import { products } from "@/lib/data/products";

export { PLACEHOLDER_INGREDIENT_INFO } from "@/lib/data/placeholders";

export const defaultLicence: FssaiLicence = {
  id: "f-1",
  licenceNumber: null,
  licenceHolder: null,
  licenceCategory: null,
  validityFrom: null,
  validityTo: null,
  status: "PENDING",
  documentUrl: null,
  uploadedAt: null,
  updatedAt: null,
};

export const defaultCertifications: Certification[] = [];

export const defaultReviews: CustomerReview[] = [];

export const defaultClaimAudits: ClaimAudit[] = [
  {
    id: "claim-1",
    claim: "Monk Fruit",
    location:
      "Homepage hero/intro, product descriptions, recipes, shop metadata, About page, FAQ suggestion, product illustrations",
    supportingDocument: null,
    status: "UNVERIFIED",
    responsibleReviewer: null,
    approvalDate: null,
  },
  {
    id: "claim-2",
    claim: "Natural Sweetener / 100% Natural / Naturally Sweet",
    location:
      "Logo tagline, site metadata, homepage sections, footer, product illustrations, Open Graph image, About page",
    supportingDocument: null,
    status: "UNVERIFIED",
    responsibleReviewer: null,
    approvalDate: null,
  },
  {
    id: "claim-3",
    claim: "Zero Sugar / Zero Added Sugar",
    location: "Announcement bar, homepage, Benefits page, Open Graph image",
    supportingDocument: null,
    status: "REJECTED",
    responsibleReviewer: null,
    approvalDate: null,
  },
  {
    id: "claim-4",
    claim: "Zero Calorie / Calorie Conscious",
    location: "Benefits page",
    supportingDocument: null,
    status: "REJECTED",
    responsibleReviewer: null,
    approvalDate: null,
  },
  {
    id: "claim-5",
    claim: "Low Glycemic Index",
    location: "Benefits page",
    supportingDocument: null,
    status: "REJECTED",
    responsibleReviewer: null,
    approvalDate: null,
  },
  {
    id: "claim-6",
    claim: "Diabetic Friendly / Diabetes Safe / Suitable for diabetics",
    location: "Benefits page, FAQ question (answer pending)",
    supportingDocument: null,
    status: "REJECTED",
    responsibleReviewer: null,
    approvalDate: null,
  },
  {
    id: "claim-7",
    claim: "Healthy Sugar",
    location: "Not currently used on site; must be reviewed before any use",
    supportingDocument: null,
    status: "UNVERIFIED",
    responsibleReviewer: null,
    approvalDate: null,
  },
  {
    id: "claim-8",
    claim: "No Side Effects",
    location: "Not currently used on site; must not be published",
    supportingDocument: null,
    status: "REJECTED",
    responsibleReviewer: null,
    approvalDate: null,
  },
  {
    id: "claim-9",
    claim: "FSSAI Approved",
    location:
      "Not currently used on site; cannot be published until the FSSAI licence is VERIFIED",
    supportingDocument: null,
    status: "UNVERIFIED",
    responsibleReviewer: null,
    approvalDate: null,
  },
  {
    id: "claim-10",
    claim: "Scientifically Proven",
    location: "Not currently used on site; must not be published without substantiation",
    supportingDocument: null,
    status: "REJECTED",
    responsibleReviewer: null,
    approvalDate: null,
  },
  {
    id: "claim-11",
    claim: "No Artificial Sweeteners, Colours or Preservatives / Natural & Clean",
    location: "Benefits page",
    supportingDocument: null,
    status: "REJECTED",
    responsibleReviewer: null,
    approvalDate: null,
  },
  {
    id: "claim-12",
    claim: "Tooth Friendly / Non-cariogenic",
    location: "Benefits page",
    supportingDocument: null,
    status: "REJECTED",
    responsibleReviewer: null,
    approvalDate: null,
  },
  {
    id: "claim-13",
    claim: "Rich in Antioxidants / Mogrosides",
    location: "Benefits page",
    supportingDocument: null,
    status: "REJECTED",
    responsibleReviewer: null,
    approvalDate: null,
  },
  {
    id: "claim-14",
    claim: "Heat-stable up to 204°C / Blends & bakes well / Dissolves smoothly",
    location: "Benefits page, product descriptions, recipe introductions",
    supportingDocument: null,
    status: "UNVERIFIED",
    responsibleReviewer: null,
    approvalDate: null,
  },
  {
    id: "claim-15",
    claim: "Loved by 4,800+ homes",
    location: "Homepage hero carousel",
    supportingDocument: null,
    status: "REJECTED",
    responsibleReviewer: null,
    approvalDate: null,
  },
  {
    id: "claim-16",
    claim: "Bestseller / Best selling",
    location: "Product badges, product cards, shop sort options",
    supportingDocument: null,
    status: "REJECTED",
    responsibleReviewer: null,
    approvalDate: null,
  },
  {
    id: "claim-17",
    claim: "Small-batch made / Small Batches",
    location: "Announcements, product highlights, footer, testimonials section",
    supportingDocument: null,
    status: "REJECTED",
    responsibleReviewer: null,
    approvalDate: null,
  },
  {
    id: "claim-18",
    claim: "Included scoop",
    location: "Powder product usage copy and FAQ 5",
    supportingDocument: null,
    status: "REJECTED",
    responsibleReviewer: null,
    approvalDate: null,
  },
  {
    id: "claim-19",
    claim:
      "Controlled production / careful sourcing / batch documentation / product information printed on every pack",
    location: "Quality page process steps and quality cards",
    supportingDocument: null,
    status: "UNVERIFIED",
    responsibleReviewer: null,
    approvalDate: null,
  },
];

export const defaultFaqs: Faq[] = [
  {
    id: "faq-1",
    question: "What is Real Sweetener?",
    answer:
      "Real Sweetener offers drops and spoonable powder for everyday tea, coffee, breakfast and baking. Please refer to each product page and pack label for the exact ingredient statement.",
    category: "Products",
    status: "APPROVED",
  },
  {
    id: "faq-2",
    question: "What are the ingredients in Real Sweetener Drops?",
    answer: null,
    category: "Products",
    status: "PENDING",
  },
  {
    id: "faq-3",
    question: "What are the ingredients in Real Sweetener Powder?",
    answer: null,
    category: "Products",
    status: "PENDING",
  },
  {
    id: "faq-4",
    question: "How should I use the drops?",
    answer:
      "Add a few drops to your hot or cold drink and stir. Adjust the number of drops to taste. Refer to the pack label for serving suggestions.",
    category: "Usage",
    status: "APPROVED",
  },
  {
    id: "faq-5",
    question: "How should I use the powder?",
    answer:
      "Measure with a spoon and stir into your drink or recipe. Adjust to taste. Refer to the pack label for serving suggestions.",
    category: "Usage",
    status: "APPROVED",
  },
  {
    id: "faq-6",
    question: "What is the recommended serving size?",
    answer: null,
    category: "Usage",
    status: "PENDING",
  },
  {
    id: "faq-7",
    question: "Is Real Sweetener suitable for people with diabetes?",
    answer: null,
    category: "Products",
    status: "PENDING",
  },
  {
    id: "faq-8",
    question: "Is Real Sweetener calorie-free?",
    answer: null,
    category: "Products",
    status: "PENDING",
  },
  {
    id: "faq-9",
    question: "Does Real Sweetener contain Monk Fruit?",
    answer: null,
    category: "Products",
    status: "PENDING",
  },
  {
    id: "faq-10",
    question: "Does the product contain additives or preservatives?",
    answer: null,
    category: "Products",
    status: "PENDING",
  },
  {
    id: "faq-11",
    question: "How should I store the products?",
    answer: null,
    category: "Usage",
    status: "PENDING",
  },
  {
    id: "faq-12",
    question: "What is the shelf life?",
    answer: null,
    category: "Products",
    status: "PENDING",
  },
  {
    id: "faq-13",
    question: "How long does delivery take?",
    answer:
      "Orders ship across India within 1–2 business days. Free shipping over ₹799. See our Shipping policy for full details.",
    category: "Shipping",
    status: "APPROVED",
  },
  {
    id: "faq-14",
    question: "Do you offer Cash on Delivery?",
    answer: null,
    category: "Shipping",
    status: "PENDING",
  },
  {
    id: "faq-15",
    question: "What is your return and refund policy?",
    answer:
      "Returns are accepted within 7 days of delivery for unopened products. See our Shipping and Returns pages for full details.",
    category: "Shipping",
    status: "APPROVED",
  },
  {
    id: "faq-16",
    question: "How can I contact customer support?",
    answer:
      "You can reach us through the Contact page, by email at support@realsweetner.com, or by phone at +91 96771 56002 during business hours (Mon–Sat, 10:00–18:00 IST). We aim to respond within one working day.",
    category: "Support",
    status: "APPROVED",
  },
];

const emptyProductCompliance = (productId: string): ProductCompliance => ({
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
});

export const defaultProductCompliance: ProductCompliance[] =
  products.map((product) => emptyProductCompliance(product.id));

export const defaultNotificationSettings: NotificationSettings = {
  reviewNotificationsEnabled: true,
  purchaseNotificationsEnabled: true,
  reviewPopupDuration: 7000,
  purchasePopupDuration: 7000,
  enableProductImages: true,
  enableCustomerFirstNames: true,
  maxVisiblePopups: 1,
};

export function createDefaultComplianceData(): ComplianceData {
  return {
    version: 1,
    licence: { ...defaultLicence },
    certifications: [],
    reviews: [],
    faqs: defaultFaqs.map((faq) => ({ ...faq })),
    claims: defaultClaimAudits.map((claim) => ({ ...claim })),
    productCompliance: defaultProductCompliance.map((item) => ({ ...item })),
    notificationSettings: { ...defaultNotificationSettings },
    auditLog: [],
    updatedAt: new Date().toISOString(),
  };
}

export const PRODUCT_COMPLIANCE_FIELDS: {
  key: keyof Pick<
    ProductCompliance,
    | "ingredientStatement"
    | "ingredientQuantities"
    | "ingredientFunction"
    | "allergenInfo"
    | "additivesPreservatives"
    | "servingSize"
    | "storageInstructions"
    | "manufacturerDetails"
    | "nutritionalInfo"
  >;
  label: string;
  requiredForVerification: boolean;
  multiline?: boolean;
}[] = [
  { key: "ingredientStatement", label: "Ingredient list", requiredForVerification: true, multiline: true },
  { key: "ingredientQuantities", label: "Ingredient quantities", requiredForVerification: false },
  { key: "ingredientFunction", label: "Purpose / function of each ingredient", requiredForVerification: false },
  { key: "allergenInfo", label: "Allergen information", requiredForVerification: true },
  { key: "additivesPreservatives", label: "Additives / preservatives", requiredForVerification: true },
  { key: "servingSize", label: "Serving size", requiredForVerification: true },
  { key: "storageInstructions", label: "Storage instructions", requiredForVerification: true, multiline: true },
  { key: "manufacturerDetails", label: "Manufacturer / marketer details", requiredForVerification: true, multiline: true },
  { key: "nutritionalInfo", label: "Nutritional information", requiredForVerification: true, multiline: true },
];
