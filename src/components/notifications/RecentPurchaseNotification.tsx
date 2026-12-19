"use client";

import Image from "next/image";
import type { Notification } from "@/components/notifications/notification.types";

interface RecentPurchaseNotificationProps {
  notification: Extract<Notification, { type: "recent_purchase" }>;
  onDismiss?: () => void;
}

export function RecentPurchaseNotification({
  notification,
  onDismiss,
}: RecentPurchaseNotificationProps) {
  const displayName = notification.customerName
    ? notification.customerName.split(" ")[0]
    : "A customer";

  return (
    <article
      className="rounded-2xl border border-line bg-white px-4 py-3.5 shadow-card flex flex-wrap items-start gap-3"
      role="alert"
      aria-label="Recent purchase"
    >
      <button
        type="button"
        onClick={onDismiss}
        aria-label="Close notification"
        className="rounded-full p-1.5 text-muted hover:bg-sage/60 hover:text-forest transition"
      >
        <svg
          className="size-4"
          aria-hidden="true"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M6 18L18 6M6 6l12 12"
          />
        </svg>
      </button>

      <div className="flex-1 min-w-0">
        <h3 className="text-[10px] font-bold uppercase tracking-[0.12em] text-moss">
          Recent Purchase
        </h3>
        <p className="mt-0.5 text-sm font-semibold text-ink">
          {displayName}
        </p>
        <p className="mt-1 text-sm leading-5 text-ink/80">
          Just purchased{" "}
          <span className="font-semibold text-forest">
            {notification.productName}
          </span>
        </p>
        {notification.productImage ? (
          <div className="mt-2 flex items-center gap-2">
            <Image
              src={notification.productImage}
              alt={notification.productName}
              width={32}
              height={32}
              className="rounded-xl object-cover"
              unoptimized
            />
            <span className="text-[10px] text-muted">
              {notification.quantity ? `${notification.quantity}x` : ""} Recently
            </span>
          </div>
        ) : (
          <p className="mt-2 text-[10px] text-muted">
            {notification.quantity ? `${notification.quantity}x ` : ""}Recently
          </p>
        )}
      </div>
    </article>
  );
}
