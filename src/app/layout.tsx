import type { Metadata, Viewport } from "next";
import { Fraunces, Manrope } from "next/font/google";
import "./globals.css";
import { StayConnectedProvider } from "@/components/stay-connected";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://realsweetner.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Real Sweetner | Official Website Coming Soon",
  description:
    "The official website of Real Sweetner is coming soon. Discover our natural zero-sugar sweetener products, including Monk Fruit Drops.",
  applicationName: "Real Sweetner",
  keywords: [
    "Real Sweetner",
    "natural sweetener",
    "monk fruit drops",
    "zero sugar sweetener",
    "natural sweetener manufacturer",
    "monk fruit sweetener",
    "website coming soon",
  ],
  authors: [{ name: "Real Sweetner" }],
  creator: "Real Sweetner",
  publisher: "Real Sweetner",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    siteName: "Real Sweetner",
    title: "Real Sweetner | Official Website Coming Soon",
    description:
      "The official website of Real Sweetner is coming soon. Discover our natural zero-sugar sweetener products, including Monk Fruit Drops.",
    images: [
      {
        url: "/images/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Real Sweetner — natural sweetness coming soon",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Real Sweetner | Official Website Coming Soon",
    description:
      "The official website of Real Sweetner is coming soon. Discover our natural zero-sugar sweetener products, including Monk Fruit Drops.",
    images: ["/images/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
  appleWebApp: {
    title: "Real Sweetner",
    statusBarStyle: "default",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#143D2B",
  colorScheme: "light",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${manrope.variable} ${fraunces.variable}`}
    >
      <body className="min-h-dvh bg-cream font-sans text-ink antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:rounded-full focus:bg-forest focus:px-5 focus:py-3 focus:text-xs focus:font-bold focus:uppercase focus:tracking-[0.16em] focus:text-lime-soft"
        >
          Skip to content
        </a>
        <StayConnectedProvider>{children}</StayConnectedProvider>
        <noscript>
          <style>{`[data-reveal]{opacity:1!important;transform:none!important}`}</style>
        </noscript>
      </body>
    </html>
  );
}
