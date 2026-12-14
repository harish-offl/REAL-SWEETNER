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

export type Product = {
  id: string;
  slug: string;
  name: string;
  shortName: string;
  tagline: string;
  description: string;
  category: ProductCategory;
  format: string;
  weight: string;
  shape: ProductShape;
  accent: string;
  accentSoft: string;
  price: number;
  compareAtPrice?: number;
  badge?: string;
  rating?: number;
  reviewCount?: number;
  featured: boolean;
  bestseller?: boolean;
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

export type Testimonial = {
  id: string;
  name: string;
  location: string;
  product: string;
  quote: string;
  rating: number;
  sample: boolean;
};

export type Faq = {
  question: string;
  answer: string;
  category: "Products" | "Usage" | "Orders" | "Shipping" | "Support";
};

export type Certification = {
  id: string;
  title: string;
  authority: string;
  product: string;
  status: "available" | "pending";
};

export type Coupon = {
  code: string;
  description: string;
  type: "percent" | "flat";
  value: number;
  minSubtotal: number;
  active: boolean;
};
