import type {
  Certification,
  Coupon,
  Faq,
  Testimonial,
} from "@/lib/types";

export const brandValues = [
  {
    icon: "Leaf",
    title: "Thoughtfully Crafted",
    description: "Developed with a focus on taste, texture and everyday use.",
  },
  {
    icon: "Droplets",
    title: "Everyday Sweetness",
    description: "Formats designed for tea, coffee, breakfast and baking.",
  },
  {
    icon: "ShieldCheck",
    title: "Quality Focused",
    description: "Clear product information and careful production standards.",
  },
  {
    icon: "Sparkles",
    title: "Convenient to Use",
    description: "Simple formats that fit naturally into your daily routine.",
  },
] as const;

export const benefits = [
  {
    icon: "FlaskConical",
    title: "Thoughtfully Formulated",
    description:
      "Each format is developed with a clear purpose — from drop-by-drop control to easy spoonable baking.",
  },
  {
    icon: "Coffee",
    title: "Everyday Convenience",
    description:
      "Designed to sit on your counter, in your bag or in the office drawer without fuss.",
  },
  {
    icon: "ChefHat",
    title: "Versatile Usage",
    description:
      "For hot drinks, cold drinks, breakfast bowls, desserts and everyday recipes.",
  },
  {
    icon: "BadgeCheck",
    title: "Quality-Focused Production",
    description:
      "Careful sourcing and production practices, with product information printed clearly on every pack.",
  },
  {
    icon: "Sun",
    title: "Modern Sweetness",
    description:
      "A contemporary approach to sweetness for people rethinking their everyday sugar habits.",
  },
  {
    icon: "HeartHandshake",
    title: "Made for Daily Life",
    description:
      "Approachable formats and honest communication, made for real kitchens and real routines.",
  },
] as const;

export const lifestyleCategories = [
  {
    title: "Tea",
    description: "A clean cup, morning or evening.",
    accent: "#4d7c45",
    icon: "Coffee",
  },
  {
    title: "Coffee",
    description: "A gentle sweetness that lets the roast shine.",
    accent: "#8a5a35",
    icon: "Coffee",
  },
  {
    title: "Breakfast",
    description: "Oats, yogurt and slow weekend plates.",
    accent: "#c08b4b",
    icon: "Croissant",
  },
  {
    title: "Baking",
    description: "Cakes, breads and everyday treats.",
    accent: "#b7791f",
    icon: "ChefHat",
  },
  {
    title: "Desserts",
    description: "Puddings, fruit and small indulgences.",
    accent: "#7c8b5a",
    icon: "IceCreamBowl",
  },
  {
    title: "Smoothies",
    description: "Blended fruit, chilled and bright.",
    accent: "#e09b23",
    icon: "Citrus",
  },
  {
    title: "Cooking",
    description: "Everyday recipes and family favourites.",
    accent: "#2c5a42",
    icon: "UtensilsCrossed",
  },
] as const;

export const comparison = {
  columns: ["Traditional Sugar", "Real Sweetner", "Other Options"],
  rows: [
    {
      label: "Ingredients",
      values: [
        "Refined sugar",
        "Fruit-based sweetener blend",
        "Varies by brand",
      ],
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
      values: ["Spoon measures", "Drop-by-drop or scoop", "Varies by brand"],
    },
    {
      label: "Portability",
      values: ["Loose or cubes", "Travel-friendly drops and sachets", "Varies by brand"],
    },
    {
      label: "Nutrition",
      values: [
        "Refer to pack",
        "Refer to pack label",
        "Refer to pack",
      ],
    },
  ],
} as const;

export const testimonials: Testimonial[] = [
  {
    id: "t-1",
    name: "Ananya R.",
    location: "Bengaluru",
    product: "Monk Fruit Drops",
    quote:
      "I keep the drops next to the kettle. Two drops in my morning tea and I am set. It has become a small ritual I look forward to.",
    rating: 5,
    sample: true,
  },
  {
    id: "t-2",
    name: "Rahul M.",
    location: "Pune",
    product: "Everyday Sachets",
    quote:
      "The sachets live in my laptop bag. Tidy, easy and no spills. Exactly the kind of thing I wanted for the office.",
    rating: 5,
    sample: true,
  },
  {
    id: "t-3",
    name: "Meera K.",
    location: "Kochi",
    product: "Monk Fruit Powder",
    quote:
      "I bake on weekends and the powder measures beautifully. The banana bread has become a family favourite.",
    rating: 4,
    sample: true,
  },
  {
    id: "t-4",
    name: "Sandeep V.",
    location: "Hyderabad",
    product: "Premium Trio",
    quote:
      "I gifted the trio box to my parents and kept one for myself. The packaging feels considered and genuinely gift-worthy.",
    rating: 5,
    sample: true,
  },
];

export const qualityCards = [
  {
    icon: "Factory",
    title: "Manufacturing Quality",
    description:
      "Produced with careful process controls and clear batch documentation. Manufacturing details are available on request.",
  },
  {
    icon: "FileText",
    title: "Ingredient Transparency",
    description:
      "Ingredients and product information are printed clearly on every pack, and we share the latest details when asked.",
  },
  {
    icon: "ClipboardCheck",
    title: "Product Information",
    description:
      "Straightforward specifications, storage guidance and usage suggestions for every product.",
  },
  {
    icon: "BadgeCheck",
    title: "Certifications & Documentation",
    description:
      "We publish only documentation that is issued and verified. See the latest available documents below.",
  },
] as const;

export const certifications: Certification[] = [
  {
    id: "c-1",
    title: "Food Safety Documentation",
    authority: "To be published",
    product: "All products",
    status: "pending",
  },
  {
    id: "c-2",
    title: "Manufacturing Details",
    authority: "To be published",
    product: "All products",
    status: "pending",
  },
  {
    id: "c-3",
    title: "Product Specification Sheet",
    authority: "To be published",
    product: "Monk Fruit Drops",
    status: "pending",
  },
  {
    id: "c-4",
    title: "Ingredient Statement",
    authority: "To be published",
    product: "Monk Fruit Powder",
    status: "pending",
  },
];

export const faqs: Faq[] = [
  {
    question: "What is Real Sweetner?",
    answer:
      "Real Sweetner is a natural sweetener brand with a range of formats — drops, powders, sachets and gift packs — designed for everyday tea, coffee, breakfast and baking. Please refer to each product page and pack label for the exact ingredient statement.",
    category: "Products",
  },
  {
    question: "What ingredients are used?",
    answer:
      "Ingredients differ by product. The complete ingredient statement is printed on every pack and listed on each product page under Product Information. If you need the latest details or lab documentation, contact our team.",
    category: "Products",
  },
  {
    question: "How do I use Real Sweetner?",
    answer:
      "Use drops in drinks, a small spoon of powder in recipes, or a sachet at work and while travelling. Start with a small amount, taste, and adjust. Each product page includes specific usage suggestions.",
    category: "Usage",
  },
  {
    question: "Which products are available?",
    answer:
      "Our range includes Monk Fruit Drops, Monk Fruit Sweetener Powder, Everyday Sachets, a family-size jar and a Premium Trio gift pack. Availability is shown on each product page and at checkout.",
    category: "Products",
  },
  {
    question: "How should I store the product?",
    answer:
      "Store in a cool, dry place, away from direct sunlight. Reseal pouches and jars tightly after use, and keep drops capped. Detailed storage guidance is printed on each pack.",
    category: "Usage",
  },
  {
    question: "How can I contact customer support?",
    answer:
      "You can reach us through the Contact page, by email at support@realsweetner.com, or by phone during business hours. We aim to respond within one working day.",
    category: "Support",
  },
  {
    question: "What are the shipping and return policies?",
    answer:
      "We ship across India. Orders over ₹799 ship free; otherwise a flat shipping fee applies at checkout. Returns are accepted within 7 days of delivery for unopened products. See our Shipping and Returns pages for full details.",
    category: "Shipping",
  },
  {
    question: "How do I track my order?",
    answer:
      "Once your order is confirmed you will receive an order ID. You can check its status on the Track Order page. For orders placed in this demo environment, order data is stored locally in your browser.",
    category: "Orders",
  },
];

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
