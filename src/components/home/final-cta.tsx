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
    <section className="pb-14 sm:pb-20 lg:pb-24">
      <Container>
        <Reveal>
          <div className="relative isolate overflow-hidden rounded-[2rem] bg-forest px-5 py-10 text-ivory sm:rounded-[2.25rem] sm:px-8 sm:py-14 lg:px-14 lg:py-16">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-24 -top-24 size-80 rounded-full bg-forest-light/35 blur-3xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-10 [background-image:radial-gradient(circle_at_1px_1px,white_1px,transparent_0)] [background-size:22px_22px]"
            />

            <div className="relative grid items-center gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:gap-10">
              <div>
                <Eyebrow tone="light">A sweeter everyday</Eyebrow>
                <h2 className="mt-4 font-display text-[clamp(2rem,4.5vw,3.6rem)] leading-[1.04] tracking-[-0.02em] text-balance">
                  Make Every Sweet Moment Count.
                </h2>
                <p className="mt-4 max-w-lg text-lead text-sage">
                  Discover Real Sweetener and explore a thoughtful approach to
                  everyday sweetness — in your cup, your kitchen and beyond.
                </p>
                <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                  <Button
                    href="/shop"
                    variant="lime"
                    size="lg"
                    className="w-full sm:w-auto"
                  >
                    Shop Real Sweetener
                    <ArrowRight className="size-3.5" aria-hidden="true" />
                  </Button>
                  <Button
                    href="/recipes"
                    variant="secondary"
                    size="lg"
                    className="w-full border-champagne/50 text-ivory hover:border-champagne hover:bg-white/10 sm:w-auto"
                  >
                    Browse recipes
                  </Button>
                </div>
                <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 text-[11px] font-bold uppercase tracking-[0.1em] text-sage/80 sm:text-xs">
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
                      className={`h-36 overflow-hidden rounded-2xl [--pv-scale:0.6] sm:h-48 sm:[--pv-scale:0.86] lg:h-52 lg:[--pv-scale:0.74] xl:[--pv-scale:0.92] ${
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
