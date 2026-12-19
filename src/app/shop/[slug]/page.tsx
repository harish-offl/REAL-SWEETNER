import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { notFound } from "next/navigation";
import { ProductDetail } from "@/components/product/product-detail";
import { FaqAccordion } from "@/components/faq-accordion";
import { ReviewCard } from "@/components/reviews/review-card";
import { Container, SectionHeading } from "@/components/ui/ui";
import { getStorefrontProductBySlug, storefrontProducts } from "@/lib/data/products";
import { getProductReviews } from "@/lib/compliance";
import { getPublicCompliance, getPublicProductCompliance } from "@/lib/server/public-data";
import { siteConfig } from "@/config/site";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = getStorefrontProductBySlug(slug);
  if (!product) return { title: "Product not found" };
  const description = `${product.tagline} ${product.description}`.slice(0, 158);
  return {
    title: product.name,
    description,
    alternates: { canonical: `/shop/${product.slug}` },
    openGraph: {
      title: `${product.name} · Real Sweetener`,
      description,
      url: `/shop/${product.slug}`,
      images: [
        product.image
          ? {
              url: product.image.src,
              width: product.image.width,
              height: product.image.height,
              alt: product.image.alt,
            }
          : { url: "/images/og-image.jpg", width: 1200, height: 630, alt: product.name },
      ],
    },
  };
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getStorefrontProductBySlug(slug);
  if (!product) notFound();

  const related = [
    ...storefrontProducts.filter(
      (item) => item.category === product.category && item.id !== product.id,
    ),
    ...storefrontProducts.filter(
      (item) => item.category !== product.category && item.id !== product.id,
    ),
  ].slice(0, 3);

  const compliance = getPublicProductCompliance(product.id);
  const { reviews, faqs } = getPublicCompliance();
  const productReviews = getProductReviews(reviews, [product.name, product.shortName]);
  const visibleReviews = productReviews.slice(0, 6);
  const productFaqs = faqs.filter((faq) =>
    ["Products", "Usage", "Shipping"].includes(faq.category),
  );

  const productJsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.description,
    ...(product.image
      ? { image: [`${siteConfig.url}${product.image.src}`] }
      : {}),
    category: product.category,
    sku: product.id,
    brand: { "@type": "Brand", name: "Real Sweetener" },
    offers: {
      "@type": "Offer",
      url: `${siteConfig.url}/shop/${product.slug}`,
      priceCurrency: "INR",
      price: product.price,
      availability: product.inStock
        ? "https://schema.org/InStock"
        : "https://schema.org/OutOfStock",
    },
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: siteConfig.url },
      { "@type": "ListItem", position: 2, name: "Shop", item: `${siteConfig.url}/shop` },
      {
        "@type": "ListItem",
        position: 3,
        name: product.name,
        item: `${siteConfig.url}/shop/${product.slug}`,
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        suppressHydrationWarning
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([productJsonLd, breadcrumbJsonLd]),
        }}
      />

      <ProductDetail product={product} related={related} compliance={compliance} />

      <section className="border-t border-line bg-cream py-14 sm:py-20">
        <Container>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading
              eyebrow="Customer reviews"
              title={`Reviews for ${product.shortName}`}
              description="Approved reviews from genuine customers who purchased this product."
            />
            <Link
              href="/reviews#write-review"
              className="inline-flex min-h-11 shrink-0 items-center gap-1.5 text-xs font-bold uppercase tracking-[0.1em] text-forest underline-offset-4 hover:underline"
            >
              Write a review <ArrowRight className="size-3.5" aria-hidden="true" />
            </Link>
          </div>

          {visibleReviews.length > 0 ? (
            <>
              <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {visibleReviews.map((review) => (
                  <ReviewCard key={review.id} review={review} />
                ))}
              </div>
              {productReviews.length > visibleReviews.length ? (
                <div className="mt-6">
                  <Link
                    href="/reviews#all-reviews"
                    className="inline-flex min-h-11 items-center gap-1.5 text-xs font-bold uppercase tracking-[0.1em] text-forest underline-offset-4 hover:underline"
                  >
                    Read all {productReviews.length} reviews for {product.shortName}
                    <ArrowRight className="size-3.5" aria-hidden="true" />
                  </Link>
                </div>
              ) : null}
            </>
          ) : (
            <p className="mt-6 rounded-3xl border border-dashed border-sand bg-white p-6 text-sm leading-7 text-muted">
              No approved reviews for this product yet. If you have tried it, we would
              love to hear your honest experience.
            </p>
          )}
        </Container>
      </section>

      <section className="border-t border-line bg-white py-14 sm:py-20">
        <Container>
          <div className="mt-2">
            <SectionHeading eyebrow="Questions" title="Product FAQs" />
            <div className="mt-6 max-w-3xl">
              {productFaqs.length > 0 ? (
                <FaqAccordion items={productFaqs.slice(0, 3)} />
              ) : (
                <p className="rounded-3xl border border-dashed border-sand bg-cream p-6 text-sm leading-7 text-muted">
                  Product FAQs will be published here once approved. In the meantime,
                  please refer to the pack label or contact our support team.
                </p>
              )}
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
