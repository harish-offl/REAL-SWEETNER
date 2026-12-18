import Link from "next/link";
import { ArrowRight, Leaf, MessagesSquare } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { ReviewCard } from "@/components/reviews/review-card";
import { ReviewForm } from "@/components/reviews/review-form";
import { storefrontProducts } from "@/lib/data/products";
import type { CustomerReview } from "@/lib/types";

export function ReviewsPanel({ reviews }: { reviews: CustomerReview[] }) {
  const productNames = storefrontProducts.map((product) => product.name);

  return (
    <>
      {reviews.length > 0 ? (
        <div
          role="region"
          aria-label="Customer reviews"
          tabIndex={0}
          className="no-scrollbar -mx-[var(--page-gutter)] mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto overscroll-x-contain px-[var(--page-gutter)] pb-2 outline-none focus-visible:ring-2 focus-visible:ring-champagne sm:mt-10 lg:mx-0 lg:px-0"
        >
          {reviews.map((review) => (
            <ReviewCard
              key={review.id}
              review={review}
              className="min-w-[86%] snap-start sm:min-w-[48%] lg:min-w-[calc(33.333%-0.75rem)]"
            />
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
              We do not show sample or illustrative reviews. Approved reviews from real
              customers will appear here once they are available.
            </p>
            <Link
              href="#write-review"
              className="mt-4 inline-flex min-h-11 items-center gap-1.5 text-xs font-bold uppercase tracking-[0.1em] text-forest underline-offset-4 hover:underline"
            >
              Write the first review <ArrowRight className="size-3.5" aria-hidden="true" />
            </Link>
          </div>
        </Reveal>
      )}

      <div className="mt-8 grid gap-4 sm:mt-10 lg:grid-cols-[1.45fr_1fr] lg:gap-5">
        <Reveal className="h-full">
          <div
            id="write-review"
            className="h-full scroll-mt-28 rounded-3xl border border-line bg-white p-5 sm:p-6 lg:p-7"
          >
            <ReviewForm productNames={productNames} />
          </div>
        </Reveal>

        <div className="grid gap-4">
          <Reveal delay={0.05}>
            <div className="h-full rounded-2xl bg-cream p-5 sm:p-6">
              <h3 className="font-display text-lg font-semibold text-forest">
                How reviews work
              </h3>
              <p className="mt-2 text-sm leading-6 text-muted">
                We publish customer reviews only after review and approval. Sample or
                illustrative reviews are never shown.
              </p>
              <Link
                href="/reviews"
                className="mt-3 inline-flex min-h-11 items-center gap-1.5 text-xs font-bold uppercase tracking-[0.1em] text-forest underline-offset-4 hover:underline"
              >
                Read all reviews <ArrowRight className="size-3.5" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="h-full rounded-2xl bg-forest p-5 text-ivory sm:p-6">
              <span className="mb-4 grid size-11 place-items-center rounded-full bg-champagne text-forest">
                <Leaf className="size-5" aria-hidden="true" />
              </span>
              <h3 className="font-display text-lg font-semibold">Join our community</h3>
              <p className="mt-2 text-sm leading-6 text-sage/90">
                Sign up for updates on new products, recipes and store announcements.
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </>
  );
}
