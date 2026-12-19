"use client";

import { Star, X } from "lucide-react";
import type { Notification } from "@/components/notifications/notification.types";

interface ReviewNotificationProps {
  notification: Extract<Notification, { type: "review_approved" }>;
  onDismiss?: () => void;
}

export function ReviewNotification({
  notification,
  onDismiss,
}: ReviewNotificationProps) {
  const stars = Array.from({ length: 5 }, (_, i) => i + 1);
  const displayName = notification.customerName
    ? notification.customerName.split(" ")[0]
    : "A customer";

  return (
    <article
      className="rounded-2xl border border-line bg-white px-4 py-3.5 shadow-card flex flex-wrap items-start gap-3"
      role="alert"
      aria-label="New customer review"
    >
      <button
        type="button"
        onClick={onDismiss}
        aria-label="Close notification"
        className="rounded-full p-1.5 text-muted hover:bg-sage/60 hover:text-forest transition"
      >
        <X className="size-4" aria-hidden="true" />
      </button>

      <div className="flex-1 min-w-0">
        <h3 className="text-[10px] font-bold uppercase tracking-[0.12em] text-moss">
          New Customer Review
        </h3>
        <p className="mt-0.5 text-sm font-semibold text-ink">
          {displayName}
        </p>
        <div className="mt-2 flex items-center gap-1">
          {stars.map((star) => (
            <Star
              key={star}
              width={12}
              height={12}
              className={
                star <= notification.rating
                  ? "fill-amber text-amber"
                  : "fill-transparent text-sand"
              }
              aria-hidden="true"
            />
          ))}
          {notification.isVerifiedPurchase ? (
            <span className="ml-1.5 inline-flex items-center gap-1 rounded-full border border-forest/20 bg-sage px-2 py-0.5 text-[9px] font-bold uppercase tracking-[0.06em] text-forest">
              Verified purchase
            </span>
          ) : null}
        </div>
        <p className="mt-2 text-sm leading-5 text-ink/80 line-clamp-2">
          {notification.reviewExcerpt}
        </p>
        <p className="mt-1.5 text-[10px] text-muted">
          {notification.productName}
        </p>
      </div>
    </article>
  );
}
