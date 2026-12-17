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
    <div className="bg-ivory pb-16 pt-10 sm:pb-20 sm:pt-12 lg:pb-24 lg:pt-14">
      <Container>
        <div className="mx-auto max-w-3xl text-center">
          <h1 className="mb-4 font-display text-section-title text-forest text-balance">
            Benefits &amp; Everyday Use
          </h1>
          <p className="text-lead text-muted">
            Practical formats for tea, coffee, breakfast, baking and everything in
            between — with clear product information shared as it is verified.
          </p>
        </div>

        <div className="mt-10 sm:mt-12 lg:mt-14">
          <BenefitsGrid />
        </div>

        <div className="mt-10 rounded-3xl border border-line bg-white p-5 text-center sm:mt-12 sm:p-8">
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

        <div className="relative mt-10 overflow-hidden rounded-3xl bg-forest px-5 py-10 text-ivory sm:mt-12 sm:rounded-[2.25rem] sm:px-8 sm:py-14 lg:px-12 lg:py-16">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-24 size-72 rounded-full bg-forest-light/30 blur-3xl"
          />
          <div className="relative mx-auto max-w-3xl text-center">
            <h2 className="mb-5 font-display text-section-title text-ivory">
              Find Your Everyday Format
            </h2>
            <p className="text-lead text-sage">
              Drops for drinks, spoonable powder for recipes and pre-measured sachets
              for when you are on the move.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center sm:gap-4">
              <Link
                href="/shop"
                className="inline-flex min-h-11 w-full items-center justify-center rounded-full bg-champagne px-8 py-3 text-sm font-bold text-forest transition hover:-translate-y-0.5 hover:bg-soft-gold sm:w-auto"
              >
                Shop Our Products
              </Link>
              <Link
                href="/recipes"
                className="inline-flex min-h-11 w-full items-center justify-center rounded-full border border-champagne/50 px-8 py-3 text-sm font-bold text-ivory transition hover:bg-white/10 sm:w-auto"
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
