import type { CustomerReview } from "@/lib/types";
import type { ReviewRegion } from "@/lib/data/regions";
import { regionForState } from "@/lib/data/regions";
import {
  DEFAULT_REVIEW_LANGUAGE,
  isReviewLanguage,
  REVIEW_LANGUAGES,
  type ReviewLanguage,
} from "@/lib/data/languages";

export const REVIEW_STAR_FILTERS = [5, 4, 3, 2, 1] as const;

export type ReviewAggregate = {
  total: number;
  average: number;
  distribution: Record<1 | 2 | 3 | 4 | 5, number>;
  productCounts: { product: string; count: number; average: number }[];
  languageCounts: Record<ReviewLanguage, number>;
};

export type ReviewStats = ReviewAggregate & {
  verifiedCount: number;
  regionCounts: Record<ReviewRegion, number>;
};

export type ReviewSort = "recent" | "highest" | "lowest";

export type ReviewFilterState = {
  stars: number | "all";
  product: string | "all";
  language: ReviewLanguage | "all";
  region: ReviewRegion | "all";
  state: string | "all";
  sort: ReviewSort;
  search: string;
};

export const defaultReviewFilters: ReviewFilterState = {
  stars: "all",
  product: "all",
  language: "all",
  region: "all",
  state: "all",
  sort: "recent",
  search: "",
};

export function isPublishedReview(review: CustomerReview): boolean {
  return (
    review.status === "APPROVED" &&
    Boolean(review.customerName.trim()) &&
    Boolean(review.customerCity.trim()) &&
    Boolean(review.customerState.trim()) &&
    isReviewLanguage(review.language) &&
    Boolean(review.description.trim())
  );
}

function clampRating(value: number): 1 | 2 | 3 | 4 | 5 {
  const rounded = Math.round(value);
  if (rounded <= 1) return 1;
  if (rounded >= 5) return 5;
  return rounded as 2 | 3 | 4;
}

function aggregateReviews(reviews: CustomerReview[]): ReviewAggregate {
  const distribution: Record<1 | 2 | 3 | 4 | 5, number> = {
    1: 0,
    2: 0,
    3: 0,
    4: 0,
    5: 0,
  };
  const productMap = new Map<string, { count: number; sum: number }>();
  const languageCounts = Object.fromEntries(
    REVIEW_LANGUAGES.map((language) => [language, 0]),
  ) as Record<ReviewLanguage, number>;
  let sum = 0;

  for (const review of reviews) {
    const rating = clampRating(review.rating);
    distribution[rating] += 1;
    sum += rating;

    const language = isReviewLanguage(review.language)
      ? review.language
      : DEFAULT_REVIEW_LANGUAGE;
    languageCounts[language] += 1;

    const product = review.productPurchased.trim() || "Unspecified";
    const entry = productMap.get(product) ?? { count: 0, sum: 0 };
    entry.count += 1;
    entry.sum += rating;
    productMap.set(product, entry);
  }

  const total = reviews.length;

  return {
    total,
    average: total ? Math.round((sum / total) * 10) / 10 : 0,
    distribution,
    productCounts: [...productMap.entries()]
      .map(([product, entry]) => ({
        product,
        count: entry.count,
        average: Math.round((entry.sum / entry.count) * 10) / 10,
      }))
      .sort((a, b) => b.count - a.count),
    languageCounts,
  };
}

export function computeReviewStats(reviews: CustomerReview[]): ReviewStats {
  const published = reviews.filter(isPublishedReview);
  const verifiedCount = published.filter((review) => review.verifiedPurchase).length;
  const regionCounts: Record<ReviewRegion, number> = {
    "South India": 0,
    "Central India": 0,
  };

  for (const review of published) {
    const region = regionForState(review.customerState);
    if (region) regionCounts[region] += 1;
  }

  return {
    ...aggregateReviews(published),
    verifiedCount,
    regionCounts,
  };
}

export function filterReviews(
  reviews: CustomerReview[],
  filters: ReviewFilterState,
): CustomerReview[] {
  const search = filters.search.trim().toLowerCase();

  const filtered = reviews.filter((review) => {
    if (!isPublishedReview(review)) return false;
    if (filters.stars !== "all" && clampRating(review.rating) !== filters.stars) {
      return false;
    }
    if (filters.product !== "all" && review.productPurchased !== filters.product) {
      return false;
    }
    if (filters.language !== "all" && review.language !== filters.language) {
      return false;
    }
    const reviewRegion = regionForState(review.customerState);
    if (filters.region !== "all" && reviewRegion !== filters.region) return false;
    if (filters.state !== "all" && review.customerState !== filters.state) return false;
    if (search) {
      const haystack = `${review.customerName} ${review.customerCity} ${
        review.customerState
      } ${review.reviewTitle ?? ""} ${review.description} ${
        review.productPurchased
      } ${review.language}`.toLowerCase();
      if (!haystack.includes(search)) return false;
    }
    return true;
  });

  return sortReviews(filtered, filters.sort);
}

export function sortReviews(
  reviews: CustomerReview[],
  sort: ReviewSort,
): CustomerReview[] {
  const copy = [...reviews];
  if (sort === "highest") {
    return copy.sort(
      (a, b) =>
        clampRating(b.rating) - clampRating(a.rating) ||
        (b.reviewDate || "").localeCompare(a.reviewDate || ""),
    );
  }
  if (sort === "lowest") {
    return copy.sort(
      (a, b) =>
        clampRating(a.rating) - clampRating(b.rating) ||
        (b.reviewDate || "").localeCompare(a.reviewDate || ""),
    );
  }
  return copy.sort(
    (a, b) => (b.reviewDate || "").localeCompare(a.reviewDate || ""),
  );
}

export function reviewInitials(name: string): string {
  const parts = name
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2);
  if (parts.length === 0) return "?";
  return parts.map((part) => part.charAt(0).toUpperCase()).join("");
}

export function productNamesFromReviews(reviews: CustomerReview[]): string[] {
  return [...new Set(reviews.map((review) => review.productPurchased.trim()).filter(Boolean))];
}
