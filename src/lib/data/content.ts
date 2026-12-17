import type { Coupon } from "@/lib/types";

export {
  defaultCertifications as certifications,
  defaultClaimAudits as claimAudits,
  defaultFaqs as faqs,
  defaultLicence as fssaiLicence,
  defaultReviews as customerReviews,
  PLACEHOLDER_INGREDIENT_INFO,
} from "@/lib/data/compliance";

export const brandValues = [
  {
    icon: "Droplets",
    title: "Everyday Formats",
    description: "Drops, powder and sachets for tea, coffee, breakfast and baking.",
  },
  {
    icon: "ChefHat",
    title: "Drop-by-Drop Control",
    description: "Add sweetness a few drops or a spoon at a time and adjust to taste.",
  },
  {
    icon: "FileText",
    title: "Transparent Information",
    description: "Product details are published only after they have been verified.",
  },
  {
    icon: "Sparkles",
    title: "Simple to Use",
    description: "Straightforward formats that fit into everyday routines.",
  },
] as const;

export const benefits = [
  {
    icon: "FlaskConical",
    title: "Practical Formats",
    description:
      "Drops for drinks, spoonable powder for recipes, and sachets for when you are on the move.",
  },
  {
    icon: "Coffee",
    title: "Made for Drinks",
    description:
      "A drop-by-drop format for tea, coffee, lemonade, smoothies and other hot or cold drinks.",
  },
  {
    icon: "ChefHat",
    title: "Made for the Kitchen",
    description:
      "A spoonable powder format for baking, breakfast bowls, desserts and everyday recipes.",
  },
  {
    icon: "ClipboardCheck",
    title: "Clear Product Information",
    description:
      "Specifications, usage and storage guidance are shared here as they are verified against pack documentation.",
  },
  {
    icon: "Sun",
    title: "Everyday Convenience",
    description:
      "Simple formats designed to sit on the counter, in a bag or in the office drawer.",
  },
  {
    icon: "HeartHandshake",
    title: "Support When You Need It",
    description:
      "Questions about a product, ingredient or order? Reach our team by email, phone or WhatsApp.",
  },
] as const;

export const lifestyleCategories = [
  {
    title: "Tea",
    description: "A warm cup, morning or evening.",
    accent: "#2E6B45",
    icon: "Coffee",
  },
  {
    title: "Coffee",
    description: "A gentle sweetness that lets the roast shine.",
    accent: "#173D2B",
    icon: "Coffee",
  },
  {
    title: "Breakfast",
    description: "Oats, yogurt and slow weekend plates.",
    accent: "#2E6B45",
    icon: "Croissant",
  },
  {
    title: "Baking",
    description: "Cakes, breads and everyday treats.",
    accent: "#173D2B",
    icon: "ChefHat",
  },
  {
    title: "Desserts",
    description: "Puddings, fruit and small indulgences.",
    accent: "#2E6B45",
    icon: "IceCreamBowl",
  },
  {
    title: "Smoothies",
    description: "Blended fruit, chilled and bright.",
    accent: "#2E6B45",
    icon: "Citrus",
  },
  {
    title: "Cooking",
    description: "Everyday recipes and family favourites.",
    accent: "#102B1E",
    icon: "UtensilsCrossed",
  },
] as const;

export const comparison = {
  columns: ["Traditional Sugar", "Real Sweetener", "Other Options"],
  rows: [
    {
      label: "Ingredients",
      values: ["Refined sugar", "Refer to pack label", "Varies by brand"],
    },
    {
      label: "Format",
      values: ["Crystalline", "Drops, powder, sachets", "Varies by brand"],
    },
    {
      label: "Everyday use",
      values: ["Tea, coffee, baking", "Drinks, breakfast, baking", "Varies by brand"],
    },
    {
      label: "Sweetness control",
      values: ["Spoon measures", "Drop-by-drop or spoon", "Varies by brand"],
    },
    {
      label: "Portability",
      values: ["Loose or cubes", "Drops and sachets for travel", "Varies by brand"],
    },
    {
      label: "Nutrition",
      values: ["Refer to pack", "Refer to pack label", "Refer to pack"],
    },
  ],
} as const;

export const qualityCards = [
  {
    icon: "FileText",
    title: "Verified Documentation",
    description:
      "FSSAI licence and certification details are published only after the documents have been checked and marked VERIFIED.",
  },
  {
    icon: "ClipboardCheck",
    title: "Ingredient Transparency",
    description:
      "Ingredient and composition details are shared from verified pack information — never guessed or filled in.",
  },
  {
    icon: "BadgeCheck",
    title: "Clear Labelling",
    description:
      "Where verified product information is not yet available, we say so and direct you to the pack label.",
  },
  {
    icon: "HeartHandshake",
    title: "Responsible Communication",
    description:
      "We do not publish health or disease-related claims or marketing statements that have not been verified.",
  },
] as const;

export const coupons: Coupon[] = [
  {
    code: "SWEET10",
    description: "10% off your order",
    type: "percent",
    value: 10,
    minSubtotal: 499,
    active: true,
  },
  {
    code: "FIRSTSWEET",
    description: "₹100 off orders over ₹999",
    type: "flat",
    value: 100,
    minSubtotal: 999,
    active: true,
  },
];

export function findCoupon(code: string): Coupon | undefined {
  return coupons.find(
    (coupon) => coupon.code.toLowerCase() === code.trim().toLowerCase() && coupon.active,
  );
}

export const announcements = [
  "Free shipping on orders over ₹799",
  "Drops, powder and sachets for everyday sweetness",
  "Easy returns within 7 days",
] as const;
