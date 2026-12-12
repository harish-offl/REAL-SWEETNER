import { Navbar } from "@/components/navbar";
import { HeroSection } from "@/components/hero-section";
import { ComingSoonBadge } from "@/components/coming-soon-badge";
import { BrandMessage } from "@/components/brand-message";
import { ProductSection } from "@/components/product-section";
import { LaunchAnnouncement } from "@/components/launch-announcement";
import { Footer } from "@/components/footer";

export default function HomePage() {
  return (
    <div className="relative flex min-h-dvh flex-col overflow-x-clip">
      <Navbar />
      <main id="main" className="flex-1">
        <HeroSection />
        <ComingSoonBadge />
        <BrandMessage />
        <ProductSection />
        <LaunchAnnouncement />
      </main>
      <Footer />
    </div>
  );
}
