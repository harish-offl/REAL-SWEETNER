import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/ui/ui";
import { BenefitsGrid } from "@/components/benefits/benefits-grid";

export const metadata: Metadata = {
  title: "Benefits — Real Sweetner",
  description:
    "Discover the health benefits of Real Sweetner monk fruit sweetener. Zero added sugar, low glycemic index, and natural sweetness for a healthier lifestyle.",
  alternates: { canonical: "/benefits" },
};

export default function BenefitsPage() {
  return (
    <div className="bg-ivory pb-24 pt-12 sm:pb-32 sm:pt-16">
      <Container>
        <div className="mx-auto max-w-3xl text-center">
          <h1 className="mb-4 font-display text-[clamp(2.4rem,4.6vw,3.6rem)] leading-[1.05] tracking-[-0.02em] text-forest text-balance">
            Health Benefits
          </h1>
          <p className="text-lg leading-8 text-muted sm:text-xl">
            Real Sweetner offers a natural alternative to sugar with multiple
            health benefits for your everyday wellness.
          </p>
        </div>

        <div className="mt-16">
          <BenefitsGrid />
        </div>

        <div className="relative mt-24 overflow-hidden rounded-[2.25rem] bg-forest px-8 py-12 text-ivory sm:px-12 sm:py-16">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-24 size-72 rounded-full bg-forest-light/30 blur-3xl"
          />
          <div className="relative mx-auto max-w-3xl text-center">
            <h2 className="mb-6 font-display text-[clamp(2rem,3.6vw,3rem)] leading-[1.05] tracking-[-0.02em]">
              Sweetness Without Compromise
            </h2>
            <p className="text-lg leading-8 text-sage sm:text-xl">
              Experience the natural sweetness of monk fruit with zero added
              sugar, no artificial ingredients, and a commitment to your health
              and wellbeing.
            </p>
            <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:justify-center">
              <Link
                href="/shop"
                className="inline-flex items-center justify-center rounded-full bg-champagne px-8 py-3.5 text-sm font-bold text-forest transition hover:-translate-y-0.5 hover:bg-soft-gold"
              >
                Shop Our Products
              </Link>
              <Link
                href="/recipes"
                className="inline-flex items-center justify-center rounded-full border border-champagne/50 px-8 py-3.5 text-sm font-bold text-ivory transition hover:bg-white/10"
              >
                Explore Recipes
              </Link>
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
}