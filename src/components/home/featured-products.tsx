import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { ProductCard } from "@/components/product/product-card";
import { Reveal } from "@/components/reveal";
import { Button, Container, SectionHeading } from "@/components/ui/ui";
import { storefrontProducts } from "@/lib/data/products";

export function FeaturedProducts() {
  return (
    <section id="shop" className="section-space scroll-mt-24 bg-[#eaf1dd]">
      <Container>
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <Reveal>
            <SectionHeading
              eyebrow="The collection"
              title="Discover Our Sweet Collection"
              description="Simple formats for your cup, your kitchen, and every day."
            />
          </Reveal>
          <Reveal delay={0.1}>
            <Link
              href="/shop"
              className="group inline-flex min-h-11 items-center gap-2 text-xs font-bold uppercase tracking-[0.12em] text-forest underline-offset-4 hover:underline"
            >
              View All Products
              <ArrowRight
                className="size-4 transition-transform group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          </Reveal>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-5 sm:mt-10 sm:grid-cols-2 sm:gap-6">
          {storefrontProducts.map((product, index) => (
            <ProductCard key={product.id} product={product} index={index} />
          ))}
        </div>

        <div className="mt-8 flex justify-center sm:hidden">
          <Button href="/shop" variant="secondary" size="md" className="w-full">
            View all products
          </Button>
        </div>
      </Container>
    </section>
  );
}
