import type { Metadata } from "next";
import { PageHero } from "@/components/layout/page-hero";
import { ShopCatalog } from "@/components/shop/shop-catalog";
import { Container } from "@/components/ui/ui";
import { ValueStrip } from "@/components/home/value-strip";

export const metadata: Metadata = {
  title: "Shop Sweetener Drops, Powder & Sachets",
  description:
    "Shop the Real Sweetener collection — sweetener drops, spoonable powder, everyday sachets and gift packs. Free shipping over ₹799.",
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
        description="Explore drops, powders, sachets and gift packs designed for your cup, your kitchen and your routine."
        breadcrumbs={[{ label: "Shop" }]}
      />
      <section className="section-space-sm">
        <Container>
          <ShopCatalog initialCategory={category} />
        </Container>
      </section>
      <ValueStrip />
    </>
  );
}
