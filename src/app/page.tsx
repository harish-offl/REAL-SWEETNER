import type { Metadata } from "next";
import { HeroCarousel } from "@/components/home/hero-carousel";
import { ValueStrip } from "@/components/home/value-strip";
import { Intro } from "@/components/home/intro";
import { Comparison } from "@/components/home/comparison";
import { FeaturedProducts } from "@/components/home/featured-products";
import { Benefits } from "@/components/home/benefits";
import { Lifestyle } from "@/components/home/lifestyle";
import { RecipesSection } from "@/components/home/recipes-section";
import { Testimonials } from "@/components/home/testimonials";
import { Quality } from "@/components/home/quality";
import { FaqSection } from "@/components/home/faq-section";
import { FinalCta } from "@/components/home/final-cta";

export const metadata: Metadata = {
  title: "Real Sweetner — Natural Sweetener for Everyday Moments",
  description:
    "Discover Real Sweetner, a thoughtfully crafted natural sweetener for tea, coffee, breakfast and baking. Shop drops, powders, sachets and gift packs.",
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <>
      <HeroCarousel />
      <ValueStrip />
      <Intro />
      <Comparison />
      <FeaturedProducts />
      <Benefits />
      <Lifestyle />
      <RecipesSection />
      <Testimonials />
      <Quality />
      <FaqSection />
      <FinalCta />
    </>
  );
}
