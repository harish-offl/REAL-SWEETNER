import type { Metadata } from "next";
import { PageHero } from "@/components/layout/page-hero";
import { ReviewsExperience } from "@/components/reviews/reviews-experience";
import { Container } from "@/components/ui/ui";
import { getPublicCompliance } from "@/lib/server/public-data";
import { storefrontProducts } from "@/lib/data/products";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Customer Reviews",
  description:
    "Read genuine customer reviews for Real Sweetener drops and powder from customers across South and Central India in Tamil, Thanglish, English, Kannada, Malayalam and Telugu. Share your own experience.",
  alternates: { canonical: "/reviews" },
};

export default function ReviewsPage() {
  const { reviews } = getPublicCompliance();
  const productNames = storefrontProducts.map((product) => product.name);

  return (
    <>
      <PageHero
        eyebrow="Customer reviews"
        title="Real People. Real Experiences."
        description="Discover the sweetness of everyday moments with REAL SWEETENER."
        breadcrumbs={[{ label: "Reviews" }]}
      />

      <section className="section-space-sm">
        <Container>
          <ReviewsExperience reviews={reviews} productNames={productNames} />
        </Container>
      </section>
    </>
  );
}
