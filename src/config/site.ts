const address = {
  businessName: "RK HEALTH CARE",
  street: "No 4/305/1, Pudupatti Main Road",
  area: "Kalathimadam, Alangulam Block",
  city: "Tirunelveli",
  state: "Tamil Nadu",
  postalCode: "627851",
  country: "India",
} as const;

export const siteAddress = {
  ...address,
  streetLine: `${address.street}, ${address.area}`,
  localityLine: `${address.city}, ${address.state} ${address.postalCode}, ${address.country}`,
  singleLine: `${address.businessName}, ${address.street}, ${address.area}, ${address.city}, ${address.state} ${address.postalCode}, ${address.country}`,
} as const;

export const siteConfig = {
  name: "Real Sweetener",
  shortName: "Real Sweetener",
  tagline: "Everyday Sweetener",
  description:
    "Discover Real Sweetener drops and spoonable powder for tea, coffee, breakfast and baking. Clear product information, shared as it is verified.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://realsweetener.com",
  email: "hello@realsweetner.com",
  supportEmail: "support@realsweetner.com",
  phone: "+91 96771 56002",
  whatsapp: "919677156002",
  address: siteAddress,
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
  { label: "Reviews", href: "/reviews" },
  { label: "Contact", href: "/contact" },
] as const;

export const footerNav = {
  explore: [
    { label: "Home", href: "/" },
    { label: "Shop All", href: "/shop" },
    { label: "Our Story", href: "/about" },
    { label: "Benefits", href: "/benefits" },
    { label: "Recipes", href: "/recipes" },
    { label: "Quality & Transparency", href: "/quality" },
    { label: "Reviews", href: "/reviews" },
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
  "Drops, powder and sachets for everyday sweetness",
  "Easy returns within 7 days",
] as const;
