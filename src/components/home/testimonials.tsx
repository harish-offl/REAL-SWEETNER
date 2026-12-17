import Link from "next/link";
import { ArrowRight, Leaf, MessagesSquare } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { Container, SectionHeading, Stars } from "@/components/ui/ui";
import { getPublicCompliance } from "@/lib/server/public-data";
import { formatDate } from "@/lib/format";

export function Testimonials() {
  const { reviews } = getPublicCompliance();

  return (
    <section className="section-space">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="Customer reviews"
            title="Real Sweetness, Honestly Shared"
            description="We are building Real Sweetener one thoughtful product at a time. Your feedback helps us grow."
            align="center"
          />
        </Reveal>

        {reviews.length > 0 ? (
          <div
            role="region"
            aria-label="Customer reviews"
            tabIndex={0}
            className="no-scrollbar -mx-[var(--page-gutter)] mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto overscroll-x-contain px-[var(--page-gutter)] pb-2 outline-none focus-visible:ring-2 focus-visible:ring-champagne sm:mt-10 lg:mx-0 lg:px-0"
          >
            {reviews.map((review) => (
              <article
                key={review.id}
                className="flex min-w-[86%] snap-start flex-col rounded-2xl border border-line bg-white p-5 sm:min-w-[48%] sm:rounded-3xl sm:p-6 lg:min-w-[calc(33.333%-0.75rem)]"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <Stars rating={review.rating} />
                  {review.verifiedPurchase ? (
                    <span className="rounded-full border border-forest/20 bg-sage px-2 py-1 text-[11px] font-bold uppercase tracking-[0.06em] text-forest">
                      Verified purchase
                    </span>
                  ) : null}
                </div>
                <p className="mt-4 flex-1 text-sm leading-7 text-ink/80">
                  “{review.description}”
                </p>
                <div className="mt-5 flex items-center gap-3 border-t border-line pt-4">
                  <span className="grid size-10 shrink-0 place-items-center rounded-full bg-sage font-display text-sm text-forest">
                    {review.customerName.charAt(0)}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-semibold text-forest">
                      {review.customerName}
                    </p>
                    <p className="text-xs text-muted">
                      {review.productPurchased}
                      {review.reviewDate ? ` · ${formatDate(review.reviewDate)}` : ""}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <Reveal delay={0.05} className="mt-8 sm:mt-10">
            <div className="mx-auto flex max-w-2xl flex-col items-center rounded-3xl border border-dashed border-sand bg-white px-5 py-8 text-center sm:px-6 sm:py-10">
              <span className="grid size-12 place-items-center rounded-full bg-sage text-forest">
                <MessagesSquare className="size-5" aria-hidden="true" />
              </span>
              <h3 className="mt-4 font-display text-card-title font-semibold text-forest">
                Customer reviews are published after approval
              </h3>
              <p className="mt-2 text-sm leading-6 text-muted">
                We do not show sample or illustrative reviews. Approved reviews from
                real customers will appear here once they are available.
              </p>
            </div>
          </Reveal>
        )}

        <div className="mt-8 rounded-3xl border border-line bg-white p-4 sm:mt-10 sm:p-6 lg:p-8">
          <div className="grid gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
            <div className="rounded-2xl bg-sage/50 p-5 sm:p-6">
              <h3 className="font-display text-lg font-semibold text-forest">
                Share your experience
              </h3>
              <p className="mt-2 text-sm leading-6 text-muted">
                Tried Real Sweetener? We would love to hear your honest thoughts.
                Contact our team to submit your feedback.
              </p>
              <Link
                href="/contact"
                className="mt-3 inline-flex min-h-11 items-center gap-1.5 text-xs font-bold uppercase tracking-[0.1em] text-forest underline-offset-4 hover:underline"
              >
                Contact support <ArrowRight className="size-3.5" aria-hidden="true" />
              </Link>
            </div>
            <div className="rounded-2xl bg-cream p-5 sm:p-6">
              <h3 className="font-display text-lg font-semibold text-forest">
                How reviews work
              </h3>
              <p className="mt-2 text-sm leading-6 text-muted">
                We publish customer reviews only after review and approval. Sample
                or illustrative reviews are never shown.
              </p>
            </div>
            <div className="rounded-2xl bg-forest p-5 text-ivory sm:col-span-2 sm:p-6 lg:col-span-1">
              <span className="mb-4 grid size-11 place-items-center rounded-full bg-champagne text-forest">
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
