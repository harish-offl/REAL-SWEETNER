import type { Metadata } from "next";
import { PageHero } from "@/components/layout/page-hero";
import { ShopCatalog } from "@/components/shop/shop-catalog";
import { Container } from "@/components/ui/ui";
import { ValueStrip } from "@/components/home/value-strip";
import { storefrontProducts } from "@/lib/data/products";

export const metadata: Metadata = {
  title: "Shop Sweetener Drops & Powder",
  description:
    "Shop Real Sweetener drops and spoonable powder for everyday drinks, baking and recipes. Free shipping over ₹799.",
  alternates: { canonical: "/shop" },
};

export default async function ShopPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}) {
  const { category } = await searchParams;

  return (
    <>
      <PageHero
        eyebrow="The collection"
        title="Everyday Sweetness, Thoughtfully Made"
        description="Explore drops and spoonable powder designed for your cup, your kitchen and your routine."
        breadcrumbs={[{ label: "Shop" }]}
      />
      <section className="section-space-sm">
        <Container>
          <ShopCatalog initialCategory={category} products={storefrontProducts} />
        </Container>
      </section>
      <ValueStrip />
    </>
  );
}
