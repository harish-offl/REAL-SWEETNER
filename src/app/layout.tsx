import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque } from "next/font/google";
import "./globals.css";
import { StoreProvider } from "@/components/providers/store";
import { SiteFooter, SiteHeader } from "@/components/layout/site-chrome";
import { LazyOverlays } from "@/components/lazy-overlays";
import { ClientLayout } from "./client-layout";
import { NotificationProvider } from "@/components/notifications/NotificationProvider";
import { NotificationContainer } from "@/components/notifications/NotificationContainer";
import { siteConfig } from "@/config/site";

const bricolageGrotesque = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-primary",
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: "Real Sweetener — Drops & Powder",
    template: "%s · Real Sweetener",
  },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  keywords: [
    "Real Sweetener",
    "sweetener",
    "sweetener drops",
    "sweetener powder",
    "sweetener India",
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
    title: "Real Sweetener — Drops & Powder",
    description: siteConfig.description,
  },
  twitter: {
    card: "summary_large_image",
    title: "Real Sweetener — Drops & Powder",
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
    streetAddress: siteConfig.address.streetLine,
    addressLocality: siteConfig.address.city,
    addressRegion: siteConfig.address.state,
    postalCode: siteConfig.address.postalCode,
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
        <NotificationProvider>
          <StoreProvider>
            <a
              href="#main"
              className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:rounded-full focus:bg-forest focus:px-5 focus:py-3 focus:text-xs focus:font-bold focus:uppercase focus:tracking-[0.16em] focus:text-champagne"
            >
              Skip to content
            </a>
            <SiteHeader />
            <main id="main" className="min-h-[60vh]">
              <ClientLayout>{children}</ClientLayout>
            </main>
            <SiteFooter />
            <LazyOverlays />
            <NotificationContainer />
          </StoreProvider>
        </NotificationProvider>
        </div>
        <noscript>
          <style>{`[data-reveal]{opacity:1!important;transform:none!important}`}</style>
        </noscript>
      </body>
    </html>
  );
}
