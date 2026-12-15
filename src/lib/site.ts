export const siteConfig = {
  name: "Real Sweetner",
  shortName: "Real Sweetner",
  tagline: "Natural Sweetener",
  description:
    "Discover Real Sweetner, a thoughtfully crafted natural sweetener for everyday sweetness. Shop drops, powders and everyday formats made for tea, coffee, baking and more.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://realsweetner.com",
  email: "hello@realsweetner.com",
  supportEmail: "support@realsweetner.com",
  phone: "+91 96771 56002",
  whatsapp: "919677156002",
  address: {
    line1: "Real Sweetner Foods",
    line2: "Kochi, Kerala",
    country: "India",
  },
  socials: {
    instagram: "https://instagram.com/realsweetner",
    facebook: "https://facebook.com/realsweetner",
    youtube: "https://youtube.com/@realsweetner",
  },
  shipping: {
    freeThreshold: 799,
    flatRate: 79,
  },
  currency: "INR",
  locale: "en-IN",
} as const;

export const mainNav = [
  { label: "Home", href: "/" },
  { label: "Shop", href: "/shop" },
  { label: "Our Story", href: "/about" },
  { label: "Benefits", href: "/benefits" },
  { label: "Recipes", href: "/recipes" },
  { label: "Quality", href: "/quality" },
] as const;

export const footerNav = {
  explore: [
    { label: "Home", href: "/" },
    { label: "Shop All", href: "/shop" },
    { label: "Our Story", href: "/about" },
    { label: "Benefits", href: "/benefits" },
    { label: "Recipes", href: "/recipes" },
    { label: "Quality & Certifications", href: "/quality" },
  ],
  support: [
    { label: "Contact Us", href: "/contact" },
    { label: "FAQ", href: "/faq" },
    { label: "Shipping Policy", href: "/shipping" },
    { label: "Returns & Refunds", href: "/returns" },
    { label: "Track Order", href: "/track-order" },
    { label: "My Account", href: "/account" },
  ],
  legal: [
    { label: "Privacy Policy", href: "/privacy" },
    { label: "Terms & Conditions", href: "/terms" },
    { label: "Refund Policy", href: "/returns" },
  ],
} as const;

export const announcements = [
  "Free shipping on orders over ₹799",
  "New: Monk Fruit Drops — zero added sugar",
  "Thoughtfully made in small batches",
  "Easy returns within 7 days",
] as const;
