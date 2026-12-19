import Image from "next/image";
import { BadgeCheck, Languages, MapPin } from "lucide-react";
import { Stars } from "@/components/ui/ui";
import { formatDate } from "@/lib/format";
import { reviewInitials } from "@/lib/reviews";
import { reviewLocation } from "@/lib/data/regions";
import type { CustomerReview } from "@/lib/types";

export function ReviewCard({
  review,
  className = "",
}: {
  review: CustomerReview;
  className?: string;
}) {
  const location = reviewLocation(review.customerCity, review.customerState);

  return (
    <article
      className={`flex h-full flex-col rounded-2xl border border-line bg-white p-5 transition duration-300 hover:-translate-y-0.5 hover:border-champagne/50 hover:shadow-card sm:rounded-3xl sm:p-6 ${className}`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-2">
          <Stars rating={review.rating} />
          <span className="inline-flex items-center gap-1 rounded-full border border-line bg-cream px-2 py-1 text-[10px] font-semibold text-muted">
            <Languages className="size-3" aria-hidden="true" />
            {review.language}
          </span>
        </div>
        {review.verifiedPurchase ? (
          <span className="inline-flex items-center gap-1 rounded-full border border-forest/20 bg-sage px-2 py-1 text-[10px] font-bold uppercase tracking-[0.06em] text-forest">
            <BadgeCheck className="size-3" aria-hidden="true" />
            Verified purchase
          </span>
        ) : null}
      </div>

      {review.imageUrl ? (
        <Image
          src={review.imageUrl}
          alt={`Product photo shared with a review for ${review.productPurchased}`}
          width={480}
          height={300}
          unoptimized
          loading="lazy"
          className="mt-4 h-40 w-full rounded-2xl object-cover"
        />
      ) : null}

      {review.reviewTitle ? (
        <h3 className="mt-4 font-display text-base font-semibold leading-snug text-forest">
          {review.reviewTitle}
        </h3>
      ) : null}
      <p className="mt-2 flex-1 text-sm leading-7 text-ink/80">
        &ldquo;{review.description}&rdquo;
      </p>

      <div className="mt-5 flex items-center gap-3 border-t border-line pt-4">
        <span className="grid size-10 shrink-0 place-items-center rounded-full bg-sage font-display text-xs font-semibold text-forest">
          {reviewInitials(review.customerName)}
        </span>
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-semibold text-forest">{review.customerName}</p>
          {location ? (
            <p className="flex items-center gap-1 truncate text-xs text-muted">
              <MapPin className="size-3 shrink-0" aria-hidden="true" />
              {location}
            </p>
          ) : null}
          <p className="truncate text-[11px] text-muted">
            {review.productPurchased}
            {review.reviewDate ? ` · ${formatDate(review.reviewDate)}` : ""}
          </p>
        </div>
      </div>
    </article>
  );
}
