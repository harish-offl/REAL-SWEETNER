import type { Product } from "@/lib/types";
import { PLACEHOLDER_INGREDIENT_INFO } from "@/lib/data/placeholders";

const PENDING_STORAGE =
  "Storage instructions will be published here once verified. Always follow the directions printed on the pack.";

export const products: Product[] = [
  {
    id: "p-drops-30",
    slug: "sweetener-drops",
    name: "Real Sweetener Drops",
    shortName: "Sweetener Drops",
    tagline: "Drop-by-drop sweetness for your cup.",
    description:
      "Concentrated liquid drops in a pocket-sized 10 ml bottle. Add a few drops to your tea, coffee, lemonade or other drinks and stir to taste.",
    image: {
      src: "/images/products/monk-fruit-drops.png",
      alt: "Real Sweetener Monk Fruit Drops 10 ml bottle and carton with monk fruit",
      width: 1122,
      height: 1402,
    },
    category: "Drops",
    format: "Liquid drops",
    weight: "10 ml",
    shape: "bottle",
    accent: "#173D2B",
    accentSoft: "#DDE7D8",
    price: 550,
    compareAtPrice: 599,
    featured: true,
    inStock: true,
    stock: 42,
    variants: [{ id: "v-10", label: "10 ml", price: 550, compareAtPrice: 599, inStock: true }],
    highlights: ["Liquid drop format", "Pocket-sized 10 ml bottle"],
    ingredients: PLACEHOLDER_INGREDIENT_INFO,
    howToUse: [
      "Add a few drops to your cup and stir.",
      "Adjust the number of drops to taste.",
      "Refer to the pack label for serving suggestions.",
    ],
    storage: PENDING_STORAGE,
    specifications: [
      { label: "Format", value: "Liquid drops" },
      { label: "Net quantity", value: "10 ml" },
      { label: "Shelf life", value: "Refer to pack label" },
      { label: "Country of origin", value: "Refer to pack label" },
    ],
    nutrition: [{ label: "Nutrition", value: "Refer to the pack label" }],
  },
  {
    id: "p-powder-250",
    slug: "sweetener-powder",
    name: "Real Sweetener Powder",
    shortName: "Sweetener Powder",
    tagline: "Spoonable sweetness for baking and cooking.",
    description:
      "A spoonable sweetener powder for baking, cooking and blending. Measure with a spoon into desserts, smoothies and everyday recipes.",
    image: {
      src: "/images/products/monk-fruit-powder.png",
      alt: "Real Sweetener Monk Fruit Sweetener Powder pouch with monk fruit",
      width: 1122,
      height: 1402,
    },
    category: "Powder",
    format: "Spoonable powder",
    weight: "250 g",
    shape: "pouch",
    accent: "#2E6B45",
    accentSoft: "#DDE7D8",
    price: 398,
    compareAtPrice: 448,
    featured: true,
    isNew: true,
    inStock: true,
    stock: 30,
    variants: [
      { id: "v-250", label: "250 g", price: 398, compareAtPrice: 448, inStock: true },
      { id: "v-500", label: "500 g", price: 1099, compareAtPrice: 1299, inStock: true },
    ],
    highlights: ["Spoonable powder format", "250 g and 500 g pack options"],
    ingredients: PLACEHOLDER_INGREDIENT_INFO,
    howToUse: [
      "Measure with a spoon and add to your drink or recipe.",
      "Stir or blend as required.",
      "Adjust to taste and refer to the pack label for serving suggestions.",
    ],
    storage: PENDING_STORAGE,
    specifications: [
      { label: "Format", value: "Powder" },
      { label: "Net quantity", value: "250 g / 500 g" },
      { label: "Shelf life", value: "Refer to pack label" },
      { label: "Country of origin", value: "Refer to pack label" },
    ],
    nutrition: [{ label: "Nutrition", value: "Refer to the pack label" }],
  },
  {
    id: "p-sachet-100",
    slug: "everyday-sweetener-sachets",
    name: "Real Sweetener Everyday Sachets",
    shortName: "Everyday Sachets",
    tagline: "One sachet, wherever life takes you.",
    description:
      "Pre-measured sachets for the office drawer, handbag and travel kit. A tidy way to keep a little sweetness within reach.",
    category: "Sachets",
    format: "Pre-measured sachets",
    weight: "100 sachets",
    shape: "box",
    accent: "#A8C94A",
    accentSoft: "#E7D5A6",
    price: 399,
    compareAtPrice: 449,
    featured: true,
    inStock: true,
    stock: 64,
    highlights: ["Pre-measured sachet format", "Box of 100 sachets"],
    ingredients: PLACEHOLDER_INGREDIENT_INFO,
    howToUse: [
      "Tear one sachet and add it to your cup.",
      "Stir well and adjust to taste.",
      "Refer to the pack label for serving suggestions.",
    ],
    storage: PENDING_STORAGE,
    specifications: [
      { label: "Format", value: "Sachets" },
      { label: "Count", value: "100 sachets" },
      { label: "Shelf life", value: "Refer to pack label" },
      { label: "Country of origin", value: "Refer to pack label" },
    ],
    nutrition: [{ label: "Nutrition", value: "Refer to the pack label" }],
  },
  {
    id: "p-trio",
    slug: "premium-sweetener-trio",
    name: "Real Sweetener Premium Trio Gift Pack",
    shortName: "Premium Trio",
    tagline: "A thoughtful gift of sweetness.",
    description:
      "Three products bundled in a presentation-ready box. A considered gift for tea lovers, home bakers and anyone who enjoys everyday sweetness.",
    category: "Value Packs",
    format: "Gift box",
    weight: "3 products",
    shape: "box",
    accent: "#102B1E",
    accentSoft: "#DDE7D8",
    price: 1299,
    compareAtPrice: 1547,
    featured: true,
    inStock: true,
    stock: 18,
    highlights: ["Three products in one gift box", "Presentation-ready box"],
    ingredients: PLACEHOLDER_INGREDIENT_INFO,
    howToUse: [
      "Explore each format at your own pace.",
      "Use drops and sachets for drinks and powder for recipes.",
      "Adjust quantities to taste.",
    ],
    storage: PENDING_STORAGE,
    specifications: [
      { label: "Format", value: "Gift box" },
      { label: "Contents", value: "3 products" },
      { label: "Shelf life", value: "Refer to each pack label" },
      { label: "Country of origin", value: "Refer to pack label" },
    ],
    nutrition: [{ label: "Nutrition", value: "Refer to each pack label" }],
  },
  {
    id: "p-jar-500",
    slug: "sweetener-powder-jar",
    name: "Real Sweetener Powder Jar",
    shortName: "Powder Jar",
    tagline: "The family-size kitchen companion.",
    description:
      "A generous 500 g jar for kitchens that use sweetener every day. A spoonable format for tea, coffee and cooking.",
    category: "Powder",
    format: "Spoonable powder",
    weight: "500 g",
    shape: "jar",
    accent: "#2E6B45",
    accentSoft: "#DDE7D8",
    price: 1099,
    compareAtPrice: 1299,
    featured: false,
    inStock: true,
    stock: 22,
    highlights: ["500 g jar format", "Spoonable, easy to measure"],
    ingredients: PLACEHOLDER_INGREDIENT_INFO,
    howToUse: [
      "Measure with a spoon and add to your recipe or drink.",
      "Stir and adjust to taste.",
      "Refer to the pack label for serving suggestions.",
    ],
    storage: PENDING_STORAGE,
    specifications: [
      { label: "Format", value: "Powder" },
      { label: "Net quantity", value: "500 g" },
      { label: "Shelf life", value: "Refer to pack label" },
      { label: "Country of origin", value: "Refer to pack label" },
    ],
    nutrition: [{ label: "Nutrition", value: "Refer to the pack label" }],
  },
  {
    id: "p-drops-60",
    slug: "sweetener-drops-refill",
    name: "Real Sweetener Drops Refill",
    shortName: "Drops Refill",
    tagline: "A larger bottle for everyday use.",
    description:
      "A larger 60 ml bottle for people who have found their everyday favourite. Ready for the kitchen counter or the dining table.",
    category: "Drops",
    format: "Liquid drops",
    weight: "60 ml",
    shape: "bottle",
    accent: "#173D2B",
    accentSoft: "#DDE7D8",
    price: 799,
    compareAtPrice: 999,
    featured: false,
    inStock: true,
    stock: 35,
    highlights: ["Larger 60 ml bottle", "Drop-by-drop format"],
    ingredients: PLACEHOLDER_INGREDIENT_INFO,
    howToUse: [
      "Add a few drops to your cup and stir.",
      "Adjust the number of drops to taste.",
      "Refer to the pack label for serving suggestions.",
    ],
    storage: PENDING_STORAGE,
    specifications: [
      { label: "Format", value: "Liquid drops" },
      { label: "Net quantity", value: "60 ml" },
      { label: "Shelf life", value: "Refer to pack label" },
      { label: "Country of origin", value: "Refer to pack label" },
    ],
    nutrition: [{ label: "Nutrition", value: "Refer to the pack label" }],
  },
];

const storefrontProductSlugs = new Set(["sweetener-drops", "sweetener-powder"]);

export const storefrontProducts: Product[] = products
  .filter((product) => storefrontProductSlugs.has(product.slug))
  .map((product) => {
    if (product.slug !== "sweetener-powder") return product;

    return {
      ...product,
      variants: product.variants?.filter((variant) => variant.id === "v-250"),
      highlights: ["Spoonable powder format", "250 g pouch"],
      specifications: product.specifications.map((specification) =>
        specification.label === "Net quantity"
          ? { ...specification, value: "250 g" }
          : specification,
      ),
    };
  });

export function getStorefrontProductBySlug(slug: string): Product | undefined {
  return storefrontProducts.find((product) => product.slug === slug);
}

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((product) => product.slug === slug);
}

export function getProductById(id: string): Product | undefined {
  return products.find((product) => product.id === id);
}

export const productCategories = Array.from(
  new Set(storefrontProducts.map((product) => product.category)),
);

export const featuredProducts = storefrontProducts.filter((product) => product.featured);
