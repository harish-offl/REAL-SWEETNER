import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { ProductCard } from "@/components/product/product-card";
import { Reveal } from "@/components/reveal";
import { Button, Container, SectionHeading } from "@/components/ui/ui";
import { featuredProducts } from "@/lib/data/products";

export function FeaturedProducts() {
  return (
    <section id="shop" className="scroll-mt-24 py-16 sm:py-24">
      <Container>
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <Reveal>
            <SectionHeading
              eyebrow="The collection"
              title="Discover Our Sweet Collection"
              description="Explore thoughtfully crafted sweetness for your everyday needs."
            />
          </Reveal>
          <Reveal delay={0.1}>
            <Link
              href="/shop"
              className="group inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.16em] text-forest underline-offset-4 hover:underline"
            >
              View All Products
              <ArrowRight
                className="size-4 transition-transform group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          </Reveal>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {featuredProducts.map((product, index) => (
            <ProductCard key={product.id} product={product} index={index} />
          ))}
        </div>

        <div className="mt-9 flex justify-center sm:hidden">
          <Button href="/shop" variant="secondary" size="md">
            View all products
          </Button>
        </div>
      </Container>
    </section>
  );
}
