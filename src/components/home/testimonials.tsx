import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { ReviewsOverview } from "@/components/reviews/reviews-overview";
import TestimonialsMarquee from "@/components/ui/testimonials-with-marquee";
import type { TestimonialItem } from "@/components/ui/testimonials-with-marquee-utils/animated-testimonials";
import { Container, SectionHeading } from "@/components/ui/ui";
import { reviewLocation } from "@/lib/data/regions";
import { getPublicCompliance } from "@/lib/server/public-data";
import { computeReviewStats, isPublishedReview } from "@/lib/reviews";

function buildMarqueeItems(reviews: ReturnType<typeof getPublicCompliance>["reviews"]) {
  const pool = reviews.filter(isPublishedReview);
  if (pool.length === 0) return [];
  const step = Math.max(1, Math.floor(pool.length / 10));
  return pool
    .filter((_, index) => index % step === 0)
    .slice(0, 10)
    .map<TestimonialItem>((review) => ({
      id: review.id,
      name: review.customerName,
      location: reviewLocation(review.customerCity, review.customerState),
      title: review.reviewTitle,
      quote: review.description,
      product: review.productPurchased,
      language: review.language,
      rating: review.rating,
      verified: review.verifiedPurchase,
      imageUrl: review.imageUrl ?? null,
    }));
}

export function Testimonials() {
  const { reviews } = getPublicCompliance();
  const stats = computeReviewStats(reviews);
  const marqueeItems = buildMarqueeItems(reviews);

  return (
    <section id="reviews" className="section-space scroll-mt-24">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="Customer reviews"
            title="Real People. Real Experiences."
            description="Discover the sweetness of everyday moments with REAL SWEETENER."
            align="center"
          />
        </Reveal>

        <Reveal delay={0.05} className="mt-8 sm:mt-10">
          <ReviewsOverview stats={stats} compact />
        </Reveal>

        {marqueeItems.length > 0 ? (
          <div className="mt-8">
            <TestimonialsMarquee
              testimonials={marqueeItems}
              speedSeconds={68}
              label="Real Sweetener customer reviews"
            />
          </div>
        ) : (
          <div className="mt-8 rounded-3xl border border-dashed border-sand bg-white px-5 py-10 text-center">
            <span className="mx-auto grid size-12 place-items-center rounded-full bg-sage text-forest">
              <MapPin className="size-5" aria-hidden="true" />
            </span>
            <h3 className="mt-4 font-display text-card-title font-semibold text-forest">
              Be the first to share your experience
            </h3>
            <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-muted">
              Customer reviews are published after approval. Tell us how Real Sweetener fits
              into your everyday routine.
            </p>
          </div>
        )}

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/reviews"
            className="inline-flex min-h-11 items-center gap-2 rounded-full bg-forest px-6 py-3 text-[11px] font-bold uppercase tracking-[0.12em] text-white transition hover:bg-forest-dark"
          >
            Explore all reviews <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
          <Link
            href="/reviews#write-review"
            className="inline-flex min-h-11 items-center gap-2 rounded-full border border-champagne px-6 py-3 text-[11px] font-bold uppercase tracking-[0.12em] text-forest transition hover:bg-soft-gold/30"
          >
            Share your experience
          </Link>
        </div>
      </Container>
    </section>
  );
}
