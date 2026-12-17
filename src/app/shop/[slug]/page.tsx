import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProductDetail } from "@/components/product/product-detail";
import { FaqAccordion } from "@/components/faq-accordion";
import { Container, SectionHeading } from "@/components/ui/ui";
import { getStorefrontProductBySlug, storefrontProducts } from "@/lib/data/products";
import { getPublicCompliance, getPublicProductCompliance } from "@/lib/server/public-data";
import { siteConfig } from "@/lib/site";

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
  const { faqs } = getPublicCompliance();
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
