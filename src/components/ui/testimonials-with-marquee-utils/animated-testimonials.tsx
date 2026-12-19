"use client";

import Image from "next/image";
import { BadgeCheck, Languages } from "lucide-react";
import { reviewInitials } from "@/lib/reviews";
import "../testimonials-with-marquee.css";

export type TestimonialItem = {
  id: string;
  name: string;
  location?: string;
  title?: string;
  quote: string;
  product: string;
  language?: string;
  rating: number;
  verified?: boolean;
  imageUrl?: string | null;
};

function Rating({ value }: { value: number }) {
  const rounded = Math.round(value);
  return (
    <span
      className="inline-flex items-center gap-0.5"
      aria-label={`Rated ${rounded} out of 5`}
    >
      {Array.from({ length: 5 }).map((_, index) => (
        <svg
          key={index}
          viewBox="0 0 24 24"
          className={`size-3.5 ${
            index < rounded ? "fill-champagne text-champagne" : "fill-transparent text-sand"
          }`}
          stroke="currentColor"
          strokeWidth={1.5}
          aria-hidden="true"
        >
          <path d="M12 2.5l2.9 6.05 6.6.9-4.8 4.62 1.18 6.55L12 17.5l-5.88 3.12L7.3 14.07 2.5 9.45l6.6-.9L12 2.5z" />
        </svg>
      ))}
    </span>
  );
}

function TestimonialCard({ item }: { item: TestimonialItem }) {
  return (
    <article className="at-card flex flex-col rounded-3xl border border-line bg-white p-5 shadow-card sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-2">
          <Rating value={item.rating} />
          {item.language ? (
            <span className="inline-flex items-center gap-1 rounded-full border border-line bg-cream px-2 py-1 text-[10px] font-semibold text-muted">
              <Languages className="size-3" aria-hidden="true" />
              {item.language}
            </span>
          ) : null}
        </div>
        {item.verified ? (
          <span className="inline-flex items-center gap-1 rounded-full border border-forest/20 bg-sage px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.1em] text-forest">
            <BadgeCheck className="size-3" aria-hidden="true" />
            Verified purchase
          </span>
        ) : null}
      </div>

      {item.imageUrl ? (
        <Image
          src={item.imageUrl}
          alt={`Product photo shared with a review for ${item.product}`}
          width={400}
          height={240}
          unoptimized
          loading="lazy"
          className="mt-4 h-36 w-full rounded-2xl object-cover sm:h-40"
        />
      ) : null}

      <div className="mt-4 flex-1">
        {item.title ? (
          <h3 className="font-display text-base font-semibold leading-snug text-forest">
            {item.title}
          </h3>
        ) : null}
        <p className="mt-2 line-clamp-4 text-sm leading-7 text-ink/75">
          &ldquo;{item.quote}&rdquo;
        </p>
      </div>

      <div className="mt-5 flex items-center gap-3 border-t border-line pt-4">
        <span className="grid size-10 shrink-0 place-items-center rounded-full bg-sage font-display text-xs font-semibold text-forest">
          {reviewInitials(item.name)}
        </span>
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-semibold text-forest">{item.name}</p>
          {item.location ? (
            <p className="truncate text-xs text-muted">{item.location}</p>
          ) : null}
          <p className="truncate text-[11px] text-muted">{item.product}</p>
        </div>
      </div>
    </article>
  );
}

export function AnimatedTestimonials({
  testimonials,
  className = "",
  speedSeconds = 60,
  label = "Customer testimonials",
}: {
  testimonials: TestimonialItem[];
  className?: string;
  speedSeconds?: number;
  label?: string;
}) {
  if (testimonials.length === 0) return null;

  return (
    <div
      role="region"
      aria-label={label}
      className={`at-marquee no-scrollbar ${className}`}
    >
      <div
        className="at-track"
        style={{ animationDuration: `${Math.max(20, speedSeconds)}s` }}
      >
        <div className="at-group">
          {testimonials.map((item) => (
            <TestimonialCard key={item.id} item={item} />
          ))}
        </div>
        <div className="at-group" aria-hidden="true">
          {testimonials.map((item) => (
            <TestimonialCard key={`duplicate-${item.id}`} item={item} />
          ))}
        </div>
      </div>
    </div>
  );
}
