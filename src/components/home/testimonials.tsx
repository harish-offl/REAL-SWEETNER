import { Reveal } from "@/components/reveal";
import { ReviewsPanel } from "@/components/reviews/reviews-panel";
import { Container, SectionHeading } from "@/components/ui/ui";
import { getPublicCompliance } from "@/lib/server/public-data";

export function Testimonials() {
  const { reviews } = getPublicCompliance();

  return (
    <section id="reviews" className="section-space scroll-mt-24">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="Customer reviews"
            title="Real Sweetness, Honestly Shared"
            description="We are building Real Sweetener one thoughtful product at a time. Your feedback helps us grow."
            align="center"
          />
        </Reveal>

        <ReviewsPanel reviews={reviews} />
      </Container>
    </section>
  );
}
