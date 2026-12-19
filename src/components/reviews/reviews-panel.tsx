import { ReviewsExperience } from "@/components/reviews/reviews-experience";
import { storefrontProducts } from "@/lib/data/products";
import type { CustomerReview } from "@/lib/types";

export function ReviewsPanel({ reviews }: { reviews: CustomerReview[] }) {
  const productNames = storefrontProducts.map((product) => product.name);
  return <ReviewsExperience reviews={reviews} productNames={productNames} />;
}
