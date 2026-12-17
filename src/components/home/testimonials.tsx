import Link from "next/link";
import { ArrowRight, Leaf, MessagesSquare } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { Container, SectionHeading, Stars } from "@/components/ui/ui";
import { getPublicCompliance } from "@/lib/server/public-data";
import { formatDate } from "@/lib/format";

export function Testimonials() {
  const { reviews } = getPublicCompliance();

  return (
    <section className="py-16 sm:py-24">
      <Container>
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <Reveal>
            <SectionHeading
              eyebrow="Customer reviews"
              title="Real Sweetness, Honestly Shared"
              description="We are building Real Sweetener one thoughtful product at a time. Your feedback helps us grow."
              align="center"
            />
          </Reveal>
        </div>

        {reviews.length > 0 ? (
          <div className="no-scrollbar -mx-5 mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-2 sm:-mx-8 sm:px-8 lg:mx-0 lg:px-0">
            {reviews.map((review) => (
              <article
                key={review.id}
                className="flex min-w-[86%] snap-start flex-col rounded-3xl border border-line bg-white p-6 sm:min-w-[48%] lg:min-w-[calc(33.333%-0.75rem)] sm:p-7"
              >
                <div className="flex items-center justify-between gap-3">
                  <Stars rating={review.rating} />
                  {review.verifiedPurchase ? (
                    <span className="rounded-full border border-forest/20 bg-sage px-2.5 py-1 text-[8px] font-bold uppercase tracking-[0.14em] text-forest">
                      Verified purchase
                    </span>
                  ) : null}
                </div>
                <p className="mt-4 flex-1 text-sm leading-7 text-ink/80">
                  “{review.description}”
                </p>
                <div className="mt-5 flex items-center gap-3 border-t border-line pt-4">
                  <span className="grid size-10 place-items-center rounded-full bg-sage font-display text-sm text-forest">
                    {review.customerName.charAt(0)}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-semibold text-forest">
                      {review.customerName}
                    </p>
                    <p className="text-[11px] text-muted">
                      {review.productPurchased}
                      {review.reviewDate ? ` · ${formatDate(review.reviewDate)}` : ""}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <Reveal delay={0.05} className="mt-10">
            <div className="mx-auto flex max-w-2xl flex-col items-center rounded-3xl border border-dashed border-sand bg-white px-6 py-10 text-center">
              <span className="grid size-12 place-items-center rounded-full bg-sage text-forest">
                <MessagesSquare className="size-5" aria-hidden="true" />
              </span>
              <h3 className="mt-4 font-display text-xl font-semibold text-forest">
                Customer reviews are published after approval
              </h3>
              <p className="mt-2 text-sm leading-6 text-muted">
                We do not show sample or illustrative reviews. Approved reviews from
                real customers will appear here once they are available.
              </p>
            </div>
          </Reveal>
        )}

        <div className="mt-12 rounded-3xl border border-line bg-white p-6 sm:p-8">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            <div className="rounded-2xl bg-sage/50 p-6">
              <h3 className="font-display text-lg font-semibold text-forest">
                Share your experience
              </h3>
              <p className="mt-2 text-sm leading-6 text-muted">
                Tried Real Sweetener? We would love to hear your honest thoughts.
                Contact our team to submit your feedback.
              </p>
              <Link
                href="/contact"
                className="mt-3 inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-forest underline-offset-4 hover:underline"
              >
                Contact support <ArrowRight className="size-3.5" aria-hidden="true" />
              </Link>
            </div>
            <div className="rounded-2xl bg-cream p-6">
              <h3 className="font-display text-lg font-semibold text-forest">
                How reviews work
              </h3>
              <p className="mt-2 text-sm leading-6 text-muted">
                We publish customer reviews only after review and approval. Sample
                or illustrative reviews are never shown.
              </p>
            </div>
            <div className="rounded-2xl bg-forest p-6 text-ivory">
              <span className="grid size-11 place-items-center rounded-full bg-champagne text-forest mb-4">
                <Leaf className="size-5" aria-hidden="true" />
              </span>
              <h3 className="font-display text-lg font-semibold">
                Join our community
              </h3>
              <p className="mt-2 text-sm leading-6 text-sage/90">
                Sign up for updates on new products, recipes and store announcements.
              </p>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
