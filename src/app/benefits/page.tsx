import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/ui/ui";
import { BenefitsGrid } from "@/components/benefits/benefits-grid";

export const metadata: Metadata = {
  title: "Benefits & Everyday Use",
  description:
    "See how Real Sweetener drops, powder and sachets fit into tea, coffee, breakfast, baking and everyday routines.",
  alternates: { canonical: "/benefits" },
};

export default function BenefitsPage() {
  return (
    <div className="bg-ivory pb-24 pt-12 sm:pb-32 sm:pt-16">
      <Container>
        <div className="mx-auto max-w-3xl text-center">
          <h1 className="mb-4 font-display text-[clamp(2.4rem,4.6vw,3.6rem)] leading-[1.05] tracking-[-0.02em] text-forest text-balance">
            Benefits &amp; Everyday Use
          </h1>
          <p className="text-lg leading-8 text-muted sm:text-xl">
            Practical formats for tea, coffee, breakfast, baking and everything in
            between — with clear product information shared as it is verified.
          </p>
        </div>

        <div className="mt-16">
          <BenefitsGrid />
        </div>

        <div className="mt-16 rounded-3xl border border-line bg-white p-6 text-center sm:p-8">
          <p className="text-sm leading-7 text-muted">
            Nutrition and ingredient details vary by product and format. We publish
            verified information on each product page and on our{" "}
            <Link
              href="/quality"
              className="font-semibold text-forest underline underline-offset-4"
            >
              Quality &amp; Transparency
            </Link>{" "}
            page. Always refer to the pack label for the complete, current
            information.
          </p>
        </div>

        <div className="relative mt-16 overflow-hidden rounded-[2.25rem] bg-forest px-8 py-12 text-ivory sm:px-12 sm:py-16">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-24 size-72 rounded-full bg-forest-light/30 blur-3xl"
          />
          <div className="relative mx-auto max-w-3xl text-center">
            <h2 className="mb-6 font-display text-[clamp(2rem,3.6vw,3rem)] leading-[1.05] tracking-[-0.02em]">
              Find Your Everyday Format
            </h2>
            <p className="text-lg leading-8 text-sage sm:text-xl">
              Drops for drinks, spoonable powder for recipes and pre-measured sachets
              for when you are on the move.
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
