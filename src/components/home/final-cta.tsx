import { ArrowRight, Droplets } from "lucide-react";
import { ProductVisual } from "@/components/ui/product-visual";
import { Reveal } from "@/components/reveal";
import { Button, Container, Eyebrow } from "@/components/ui/ui";
import { getProductBySlug } from "@/lib/data/products";
import { formatINR } from "@/lib/format";
import { siteConfig } from "@/lib/site";

export function FinalCta() {
  const drops = getProductBySlug("sweetener-drops");
  const powder = getProductBySlug("sweetener-powder");
  const sachets = getProductBySlug("everyday-sweetener-sachets");
  const featured = [drops, powder, sachets].filter(Boolean);

  return (
    <section className="pb-16 sm:pb-24">
      <Container>
        <Reveal>
          <div className="relative isolate overflow-hidden rounded-[2.25rem] bg-forest px-6 py-12 text-ivory sm:px-10 sm:py-16 lg:px-14">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-24 -top-24 size-80 rounded-full bg-forest-light/35 blur-3xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-10 [background-image:radial-gradient(circle_at_1px_1px,white_1px,transparent_0)] [background-size:22px_22px]"
            />

            <div className="relative grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]">
              <div>
                <Eyebrow tone="light">A sweeter everyday</Eyebrow>
                <h2 className="mt-4 font-display text-[clamp(2.1rem,4.4vw,3.7rem)] leading-[1.02] tracking-[-0.02em] text-balance">
                  Make Every Sweet Moment Count.
                </h2>
                <p className="mt-4 max-w-lg text-[15px] leading-7 text-sage">
                  Discover Real Sweetener and explore a thoughtful approach to
                  everyday sweetness — in your cup, your kitchen and beyond.
                </p>
                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  <Button href="/shop" variant="lime" size="lg">
                    Shop Real Sweetener
                    <ArrowRight className="size-3.5" aria-hidden="true" />
                  </Button>
                  <Button
                    href="/recipes"
                    variant="secondary"
                    size="lg"
                    className="border-champagne/50 text-ivory hover:border-champagne hover:bg-white/10"
                  >
                    Browse recipes
                  </Button>
                </div>
                <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2 text-[10px] font-bold uppercase tracking-[0.16em] text-sage/80">
                  <span className="inline-flex items-center gap-1.5">
                    <Droplets className="size-3.5 text-champagne" aria-hidden="true" /> Drops,
                    powder &amp; sachets
                  </span>
                  <span>Free shipping over {formatINR(siteConfig.shipping.freeThreshold)}</span>
                  <span>Easy 7-day returns</span>
                </div>
              </div>

              <div className="relative grid grid-cols-3 items-end gap-2 sm:gap-3">
                {featured.map((product) =>
                  product ? (
                    <ProductVisual
                      key={product.id}
                      product={product}
                      scale={0.85}
                      className={`h-40 overflow-hidden rounded-2xl sm:h-52 ${
                        product.id === "p-powder-250" ? "mb-4" : ""
                      }`}
                    />
                  ) : null,
                )}
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
