import { Stars } from "@/components/ui/ui";
import { formatDate } from "@/lib/format";
import type { CustomerReview } from "@/lib/types";

export function ReviewCard({
  review,
  className = "",
}: {
  review: CustomerReview;
  className?: string;
}) {
  return (
    <article
      className={`flex h-full flex-col rounded-2xl border border-line bg-white p-5 sm:rounded-3xl sm:p-6 ${className}`}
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
          <p className="text-sm font-semibold text-forest">{review.customerName}</p>
          <p className="text-xs text-muted">
            {review.productPurchased}
            {review.reviewDate ? ` · ${formatDate(review.reviewDate)}` : ""}
          </p>
        </div>
      </div>
    </article>
  );
}
