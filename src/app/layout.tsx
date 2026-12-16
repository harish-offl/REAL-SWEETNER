import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque } from "next/font/google";
import "./globals.css";
import { StoreProvider } from "@/components/providers/store";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { CartDrawer } from "@/components/layout/cart-drawer";
import { SearchOverlay } from "@/components/layout/search-overlay";
import { MobileMenu } from "@/components/layout/mobile-menu";
import { Toaster } from "@/components/layout/toaster";
import { ClientLayout } from "./client-layout";
import { siteConfig } from "@/lib/site";

const bricolageGrotesque = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-primary",
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: "Real Sweetner — Natural Sweetener for Everyday Moments",
    template: "%s · Real Sweetner",
  },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  keywords: [
    "Real Sweetner",
    "natural sweetener",
    "monk fruit sweetener",
    "sugar alternative",
    "natural sweetener India",
    "monk fruit drops",
    "zero added sugar",
    "FMCG brand",
  ],
  authors: [{ name: siteConfig.name }],
  creator: siteConfig.name,
  publisher: siteConfig.name,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "/",
    siteName: siteConfig.name,
    title: "Real Sweetner — Natural Sweetener for Everyday Moments",
    description: siteConfig.description,
  },
  twitter: {
    card: "summary_large_image",
    title: "Real Sweetner — Natural Sweetener for Everyday Moments",
    description: siteConfig.description,
  },
  robots: { index: true, follow: true },
  appleWebApp: { title: siteConfig.name, statusBarStyle: "default" },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#173D2B",
  colorScheme: "light",
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: siteConfig.name,
  url: siteConfig.url,
  email: siteConfig.email,
  telephone: siteConfig.phone,
  sameAs: [
    siteConfig.socials.instagram,
    siteConfig.socials.facebook,
    siteConfig.socials.youtube,
  ],
  address: {
    "@type": "PostalAddress",
    addressLocality: siteConfig.address.line2,
    addressCountry: "IN",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${bricolageGrotesque.variable}`}>
      <body className="min-h-dvh bg-ivory font-sans text-ink antialiased">
        <script
          type="application/ld+json"
          suppressHydrationWarning
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        <div className="site-content">
        <StoreProvider>
          <a
            href="#main"
            className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:rounded-full focus:bg-forest focus:px-5 focus:py-3 focus:text-xs focus:font-bold focus:uppercase focus:tracking-[0.16em] focus:text-champagne"
          >
            Skip to content
          </a>
          <Header />
          <main id="main" className="min-h-[60vh]">
            <ClientLayout>{children}</ClientLayout>
          </main>
          <Footer />
          <CartDrawer />
          <SearchOverlay />
          <MobileMenu />
          <Toaster />
        </StoreProvider>
        </div>
        <noscript>
          <style>{`[data-reveal]{opacity:1!important;transform:none!important}`}</style>
        </noscript>
      </body>
    </html>
  );
}
