import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProductDetail } from "@/components/product/product-detail";
import { FaqAccordion } from "@/components/faq-accordion";
import { Container, DemoNote, SectionHeading, Stars } from "@/components/ui/ui";
import { getProductBySlug, products } from "@/lib/data/products";
import { faqs, testimonials } from "@/lib/data/content";
import { siteConfig } from "@/lib/site";

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) return { title: "Product not found" };
  const description = `${product.tagline} ${product.description}`.slice(0, 158);
  return {
    title: product.name,
    description,
    alternates: { canonical: `/shop/${product.slug}` },
    openGraph: {
      title: `${product.name} · Real Sweetner`,
      description,
      url: `/shop/${product.slug}`,
      images: [{ url: "/images/og-image.jpg", width: 1200, height: 630, alt: product.name }],
    },
  };
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) notFound();

  const related = [
    ...products.filter((item) => item.category === product.category && item.id !== product.id),
    ...products.filter((item) => item.category !== product.category && item.id !== product.id),
  ].slice(0, 3);

  const productFaqs = faqs.filter((faq) =>
    ["Products", "Usage", "Shipping"].includes(faq.category),
  );

  const productJsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.description,
    category: product.category,
    sku: product.id,
    brand: { "@type": "Brand", name: "Real Sweetner" },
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

      <ProductDetail product={product} related={related} />

      <section className="border-t border-line bg-white py-14 sm:py-20">
        <Container>
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading
              eyebrow="Reviews"
              title="What customers are saying"
              description="A space for verified feedback from people who have tried this product."
            />
            {product.rating ? (
              <div className="rounded-2xl border border-line bg-cream px-5 py-4 text-center">
                <div className="font-display text-3xl font-semibold text-forest">
                  {product.rating.toFixed(1)}
                </div>
                <Stars rating={product.rating} className="mt-1 justify-center" />
                <p className="mt-1 text-[11px] text-muted">{product.reviewCount} reviews</p>
              </div>
            ) : null}
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {testimonials.slice(0, 3).map((review) => (
              <article
                key={review.id}
                className="rounded-3xl border border-line bg-cream/60 p-5"
              >
                <div className="flex items-center justify-between">
                  <Stars rating={review.rating} size={13} />
                  <span className="rounded-full border border-dashed border-sand px-2 py-0.5 text-[8px] font-bold uppercase tracking-[0.14em] text-muted">
                    Illustrative
                  </span>
                </div>
                <p className="mt-3 text-sm leading-6 text-ink/80">“{review.quote}”</p>
                <p className="mt-3 text-[11px] font-semibold text-forest">
                  {review.name} · {review.location}
                </p>
              </article>
            ))}
          </div>
          <div className="mt-5">
            <DemoNote>
              Reviews are illustrative placeholders. Connect verified reviews before
              publishing customer feedback.
            </DemoNote>
          </div>

          <div className="mt-12">
            <SectionHeading eyebrow="Questions" title="Product FAQs" />
            <div className="mt-6 max-w-3xl">
              <FaqAccordion items={productFaqs.slice(0, 3)} />
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
