import type { Metadata } from "next";
import { PageHero } from "@/components/layout/page-hero";
import { ReviewsPanel } from "@/components/reviews/reviews-panel";
import { Container } from "@/components/ui/ui";
import { getPublicCompliance } from "@/lib/server/public-data";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Customer Reviews",
  description:
    "Read approved reviews from Real Sweetener customers and share your own honest experience with our drops and powder.",
  alternates: { canonical: "/reviews" },
};

export default function ReviewsPage() {
  const { reviews } = getPublicCompliance();

  return (
    <>
      <PageHero
        eyebrow="Customer reviews"
        title="Real Reviews, Honestly Shared"
        description="Read what real customers say about Real Sweetener. Every review is checked before it is published, and sample or illustrative reviews are never shown."
        breadcrumbs={[{ label: "Reviews" }]}
      />

      <section className="section-space-sm">
        <Container>
          <ReviewsPanel reviews={reviews} />
        </Container>
      </section>
    </>
  );
}
