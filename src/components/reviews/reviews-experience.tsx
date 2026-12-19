"use client";

import { useMemo, useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Filter,
  Leaf,
  MapPin,
  MessagesSquare,
  Search,
  Star,
} from "lucide-react";
import { Reveal } from "@/components/reveal";
import { ReviewsOverview } from "@/components/reviews/reviews-overview";
import { ReviewCard } from "@/components/reviews/review-card";
import { ReviewForm } from "@/components/reviews/review-form";
import TestimonialsMarquee from "@/components/ui/testimonials-with-marquee";
import type { TestimonialItem } from "@/components/ui/testimonials-with-marquee-utils/animated-testimonials";
import {
  REVIEW_REGIONS,
  reviewLocation,
  statesForRegion,
  type ReviewRegion,
} from "@/lib/data/regions";
import {
  REVIEW_LANGUAGES,
  type ReviewLanguage,
} from "@/lib/data/languages";
import {
  computeReviewStats,
  defaultReviewFilters,
  filterReviews,
  isPublishedReview,
  REVIEW_STAR_FILTERS,
  type ReviewFilterState,
  type ReviewSort,
} from "@/lib/reviews";
import type { CustomerReview } from "@/lib/types";

const PAGE_SIZE = 12;

const selectClass =
  "min-h-11 w-full rounded-xl border border-line bg-cream px-3 py-2 text-sm text-ink outline-none transition focus:border-forest/40";

type StarFilter = ReviewFilterState["stars"];

export function ReviewsExperience({
  reviews,
  productNames,
}: {
  reviews: CustomerReview[];
  productNames: string[];
}) {
  const [filters, setFilters] = useState<ReviewFilterState>(defaultReviewFilters);
  const [page, setPage] = useState(1);

  const stats = useMemo(() => computeReviewStats(reviews), [reviews]);
  const publishedCount = stats.total;

  const filtered = useMemo(() => filterReviews(reviews, filters), [reviews, filters]);
  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const pageReviews = filtered.slice(
    (safePage - 1) * PAGE_SIZE,
    safePage * PAGE_SIZE,
  );
  const pageNumbers = useMemo(() => {
    const start = Math.max(1, safePage - 1);
    const end = Math.min(totalPages, safePage + 1);
    const numbers: number[] = [];
    for (let pageNumber = start; pageNumber <= end; pageNumber += 1) {
      numbers.push(pageNumber);
    }
    return numbers;
  }, [safePage, totalPages]);

  const starCounts = useMemo(() => {
    const counts: Record<number, number> = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };
    for (const review of reviews) {
      if (!isPublishedReview(review)) continue;
      const rating = Math.round(review.rating);
      if (rating >= 1 && rating <= 5) counts[rating] += 1;
    }
    return counts;
  }, [reviews]);

  const stateOptions = useMemo(() => statesForRegion(filters.region), [filters.region]);

  const marqueeItems = useMemo<TestimonialItem[]>(() => {
    const pool = reviews.filter(isPublishedReview);
    if (pool.length === 0) return [];
    const step = Math.max(1, Math.floor(pool.length / 12));
    return pool
      .filter((_, index) => index % step === 0)
      .slice(0, 12)
      .map((review) => ({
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
  }, [reviews]);

  function updateFilters(patch: Partial<ReviewFilterState>) {
    setFilters((prev) => {
      const next = { ...prev, ...patch };
      if (patch.region !== undefined && patch.region !== prev.region) {
        if (
          next.state !== "all" &&
          !statesForRegion(next.region).includes(next.state)
        ) {
          next.state = "all";
        }
      }
      return next;
    });
    setPage(1);
  }

  function resetFilters() {
    setFilters(defaultReviewFilters);
    setPage(1);
  }

  const activeFilterCount =
    (filters.stars !== "all" ? 1 : 0) +
    (filters.product !== "all" ? 1 : 0) +
    (filters.language !== "all" ? 1 : 0) +
    (filters.region !== "all" ? 1 : 0) +
    (filters.state !== "all" ? 1 : 0) +
    (filters.sort !== "recent" ? 1 : 0) +
    (filters.search.trim() ? 1 : 0);

  return (
    <div>
      <Reveal>
        <ReviewsOverview stats={stats} />
      </Reveal>

      {marqueeItems.length > 0 ? (
        <section aria-labelledby="reviews-marquee-heading" className="mt-10 sm:mt-12">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <h2
                id="reviews-marquee-heading"
                className="font-display text-2xl font-semibold text-forest sm:text-3xl"
              >
                From our community
              </h2>
              <p className="mt-1.5 text-sm text-muted">
                Published reviews from customers across South and Central India in Tamil,
                Thanglish, English, Kannada, Malayalam and Telugu. Hover or tap to pause and
                read.
              </p>
            </div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-white px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.1em] text-muted">
              <MapPin className="size-3.5 text-champagne" aria-hidden="true" />
              Published reviews
            </span>
          </div>
          <div className="mt-5">
            <TestimonialsMarquee
              testimonials={marqueeItems}
              speedSeconds={72}
              label="Published customer review highlights"
            />
          </div>
        </section>
      ) : null}

      <section
        id="all-reviews"
        aria-labelledby="all-reviews-heading"
        className="mt-10 scroll-mt-28 sm:mt-14"
      >
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2
              id="all-reviews-heading"
              className="font-display text-2xl font-semibold text-forest sm:text-3xl"
            >
              Browse reviews
            </h2>
            <p className="mt-1.5 text-sm text-muted">
              {filtered.length} of {publishedCount} published review
              {publishedCount === 1 ? "" : "s"}
              {activeFilterCount > 0 ? " match your filters" : ""}.
            </p>
          </div>
          {activeFilterCount > 0 ? (
            <button
              type="button"
              onClick={resetFilters}
              className="inline-flex min-h-10 items-center gap-1.5 rounded-full border border-line bg-white px-4 py-2 text-[10px] font-bold uppercase tracking-[0.1em] text-forest transition hover:border-forest/40"
            >
              Clear filters
            </button>
          ) : null}
        </div>

        <div className="mt-5 rounded-3xl border border-line bg-white p-4 sm:p-5">
          <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.12em] text-muted">
            <Filter className="size-3.5" aria-hidden="true" />
            Filter by rating
          </div>
          <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label="Filter by star rating">
            <button
              type="button"
              aria-pressed={filters.stars === "all"}
              onClick={() => updateFilters({ stars: "all" })}
              className={`inline-flex min-h-10 items-center gap-1.5 rounded-full border px-3.5 py-2 text-xs font-semibold transition ${
                filters.stars === "all"
                  ? "border-forest bg-forest text-white"
                  : "border-line bg-cream text-forest hover:border-forest/40"
              }`}
            >
              All stars
              <span className="text-[10px] opacity-70">({publishedCount})</span>
            </button>
            {REVIEW_STAR_FILTERS.map((star) => (
              <button
                key={star}
                type="button"
                aria-pressed={filters.stars === star}
                onClick={() =>
                  updateFilters({ stars: filters.stars === star ? "all" : (star as StarFilter) })
                }
                className={`inline-flex min-h-10 items-center gap-1 rounded-full border px-3.5 py-2 text-xs font-semibold transition ${
                  filters.stars === star
                    ? "border-forest bg-forest text-white"
                    : "border-line bg-cream text-forest hover:border-forest/40"
                }`}
              >
                {star}
                <Star
                  className="size-3 fill-champagne text-champagne"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
                <span className="text-[10px] opacity-70">({starCounts[star] ?? 0})</span>
              </button>
            ))}
          </div>

          <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
            <div>
              <label htmlFor="review-filter-product" className="sr-only">
                Filter by product
              </label>
              <select
                id="review-filter-product"
                value={filters.product}
                onChange={(event) => updateFilters({ product: event.target.value })}
                className={selectClass}
              >
                <option value="all">All products</option>
                {productNames.map((name) => (
                  <option key={name} value={name}>
                    {name}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="review-filter-language" className="sr-only">
                Filter by language
              </label>
              <select
                id="review-filter-language"
                value={filters.language}
                onChange={(event) =>
                  updateFilters({ language: event.target.value as ReviewLanguage | "all" })
                }
                className={selectClass}
              >
                <option value="all">All languages</option>
                {REVIEW_LANGUAGES.map((language) => (
                  <option key={language} value={language}>
                    {language}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="review-filter-region" className="sr-only">
                Filter by region
              </label>
              <select
                id="review-filter-region"
                value={filters.region}
                onChange={(event) =>
                  updateFilters({ region: event.target.value as ReviewRegion | "all" })
                }
                className={selectClass}
              >
                <option value="all">All regions</option>
                {REVIEW_REGIONS.map((region) => (
                  <option key={region} value={region}>
                    {region}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="review-filter-state" className="sr-only">
                Filter by state
              </label>
              <select
                id="review-filter-state"
                value={filters.state}
                onChange={(event) => updateFilters({ state: event.target.value })}
                className={selectClass}
              >
                <option value="all">All states</option>
                {stateOptions.map((state) => (
                  <option key={state} value={state}>
                    {state}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="review-filter-sort" className="sr-only">
                Sort reviews
              </label>
              <select
                id="review-filter-sort"
                value={filters.sort}
                onChange={(event) =>
                  updateFilters({ sort: event.target.value as ReviewSort })
                }
                className={selectClass}
              >
                <option value="recent">Most recent</option>
                <option value="highest">Highest rated</option>
                <option value="lowest">Lowest rated</option>
              </select>
            </div>
            <div>
              <label htmlFor="review-filter-search" className="sr-only">
                Search reviews
              </label>
              <div className="relative">
                <Search
                  className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted"
                  aria-hidden="true"
                />
                <input
                  id="review-filter-search"
                  type="search"
                  value={filters.search}
                  onChange={(event) => updateFilters({ search: event.target.value })}
                  placeholder="Search reviews"
                  className={`${selectClass} pl-9`}
                />
              </div>
            </div>
          </div>
        </div>

        {pageReviews.length > 0 ? (
          <>
            <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {pageReviews.map((review) => (
                <ReviewCard key={review.id} review={review} />
              ))}
            </div>
            {totalPages > 1 ? (
              <nav
                aria-label="Review pagination"
                className="mt-7 flex flex-wrap items-center justify-center gap-2"
              >
                <button
                  type="button"
                  onClick={() => setPage(Math.max(1, safePage - 1))}
                  disabled={safePage === 1}
                  aria-label="Previous page"
                  className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-full border border-line bg-white text-forest transition hover:border-forest/40 disabled:opacity-40"
                >
                  <ChevronLeft className="size-4" aria-hidden="true" />
                </button>
                {pageNumbers.map((pageNumber) => (
                  <button
                    key={pageNumber}
                    type="button"
                    onClick={() => setPage(pageNumber)}
                    aria-label={`Page ${pageNumber}`}
                    aria-current={safePage === pageNumber ? "page" : undefined}
                    className={`inline-flex min-h-11 min-w-11 items-center justify-center rounded-full border px-4 text-xs font-bold transition ${
                      safePage === pageNumber
                        ? "border-forest bg-forest text-white"
                        : "border-line bg-white text-forest hover:border-forest/40"
                    }`}
                  >
                    {pageNumber}
                  </button>
                ))}
                <button
                  type="button"
                  onClick={() => setPage(Math.min(totalPages, safePage + 1))}
                  disabled={safePage === totalPages}
                  aria-label="Next page"
                  className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-full border border-line bg-white text-forest transition hover:border-forest/40 disabled:opacity-40"
                >
                  <ChevronRight className="size-4" aria-hidden="true" />
                </button>
              </nav>
            ) : null}
          </>
        ) : (
          <div className="mt-5 flex flex-col items-center rounded-3xl border border-dashed border-sand bg-white px-5 py-10 text-center">
            <span className="grid size-12 place-items-center rounded-full bg-sage text-forest">
              <MessagesSquare className="size-5" aria-hidden="true" />
            </span>
            <h3 className="mt-4 font-display text-card-title font-semibold text-forest">
              {publishedCount === 0 ? "No reviews published yet" : "No reviews match these filters"}
            </h3>
            <p className="mt-2 max-w-md text-sm leading-6 text-muted">
              {publishedCount === 0
                ? "Customer reviews are published after approval. Be the first to share your experience with Real Sweetener."
                : "Try clearing a filter or choosing a different language, region, star rating or product."}
            </p>
            {activeFilterCount > 0 ? (
              <button
                type="button"
                onClick={resetFilters}
                className="mt-4 inline-flex min-h-11 items-center gap-1.5 rounded-full bg-forest px-5 py-2.5 text-[10px] font-bold uppercase tracking-[0.1em] text-white transition hover:bg-forest-dark"
              >
                Show all reviews
              </button>
            ) : null}
          </div>
        )}
      </section>

      <section className="mt-10 scroll-mt-28 sm:mt-14">
        <div className="grid gap-4 lg:grid-cols-[1.45fr_1fr] lg:gap-5">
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
                  Every review comes from a customer submission and is published only after
                  moderation. Ratings and regional counts update automatically from approved
                  reviews.
                </p>
                <ul className="mt-3 grid gap-1.5 text-xs leading-5 text-muted">
                  <li>· Submissions start as pending and are never auto-published.</li>
                  <li>· Verified purchase badges are added only after an order check.</li>
                  <li>· Customer email addresses are never shown publicly.</li>
                </ul>
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <div className="h-full rounded-2xl bg-forest p-5 text-ivory sm:p-6">
                <span className="mb-4 grid size-11 place-items-center rounded-full bg-champagne text-forest">
                  <Leaf className="size-5" aria-hidden="true" />
                </span>
                <h3 className="font-display text-lg font-semibold">Join our community</h3>
                <p className="mt-2 text-sm leading-6 text-sage/90">
                  Share how you use Real Sweetener in tea, coffee, baking and everyday
                  cooking — your experience helps other shoppers choose with confidence.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </div>
  );
}
