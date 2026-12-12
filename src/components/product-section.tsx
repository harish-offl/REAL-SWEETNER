import Image from "next/image";
import { Coffee, Droplets, Leaf } from "lucide-react";
import { MonkFruitCluster } from "@/components/monk-fruit";
import { ProductBottle } from "@/components/product-bottle";
import { Reveal } from "@/components/reveal";

const features = [
  {
    icon: Leaf,
    title: "Monk Fruit",
    description: "The inspiration behind our signature drops.",
  },
  {
    icon: Droplets,
    title: "Zero Sugar",
    description: "Natural sweetness, without the sugar.",
  },
  {
    icon: Coffee,
    title: "Everyday Use",
    description: "For beverages, recipes, and daily rituals.",
  },
];

export function ProductSection() {
  return (
    <section
      id="product"
      aria-labelledby="product-heading"
      className="relative scroll-mt-24 overflow-hidden bg-sage/40 py-24 sm:py-28 lg:py-32"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="leaf-grid absolute inset-y-0 right-0 hidden w-[42%] opacity-50 [mask-image:radial-gradient(ellipse_at_60%_40%,black_5%,transparent_70%)] lg:block" />
        <div className="absolute -left-24 top-1/3 size-72 rounded-full bg-[radial-gradient(circle_at_center,#F3F7EA_0%,transparent_70%)]" />
      </div>

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <Reveal>
          <div className="mx-auto max-w-3xl text-center">
            <p className="inline-flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.3em] text-moss sm:text-[11px]">
              <span aria-hidden="true" className="h-px w-6 bg-moss/40" />
              Our Signature Product
              <span aria-hidden="true" className="h-px w-6 bg-moss/40" />
            </p>
            <h2
              id="product-heading"
              className="mt-5 font-display text-[clamp(2.1rem,4.6vw,3.5rem)] font-semibold leading-[1.04] tracking-[-0.03em] text-forest text-balance"
            >
              Meet the Sweetness of Nature.
            </h2>
            <p className="mt-4 text-[11px] font-bold uppercase tracking-[0.2em] text-muted sm:text-xs">
              Zero Sugar. Natural Sweetness.
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.08} amount={0.15}>
          <div className="mt-12 overflow-hidden rounded-[2rem] bg-white shadow-soft ring-1 ring-forest/5 sm:rounded-[2.5rem] lg:mt-16">
            <div className="grid lg:grid-cols-[1.02fr_0.98fr]">
              <div className="relative min-h-[440px] overflow-hidden bg-forest-dark lg:min-h-[580px]">
                <Image
                  src="/images/botanical-launch.jpg"
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  className="object-cover object-[50%_45%] opacity-85"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-b from-forest-dark/25 via-forest-dark/40 to-forest-dark/85"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-[radial-gradient(circle_at_48%_36%,rgba(183,232,79,0.28),transparent_55%)]"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-r from-forest-dark/40 via-transparent to-forest-dark/35"
                />
                <div
                  aria-hidden="true"
                  className="absolute left-1/2 top-1/2 size-[68%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/10"
                />
                <div
                  aria-hidden="true"
                  className="absolute left-1/2 top-1/2 size-[54%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-lime/15"
                />

                <div className="absolute inset-0 flex items-center justify-center p-8 pb-14">
                  <ProductBottle className="h-[82%] w-auto drop-shadow-[0_35px_45px_rgba(0,0,0,0.45)]" />
                </div>

                <MonkFruitCluster className="absolute -left-3 bottom-4 w-[34%] max-w-[180px] drop-shadow-[0_18px_24px_rgba(0,0,0,0.35)] sm:bottom-7 sm:left-3" />

                <span className="absolute left-4 top-4 z-20 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-2 text-[9px] font-bold uppercase tracking-[0.18em] text-white backdrop-blur sm:left-6 sm:top-6">
                  <Leaf
                    aria-hidden="true"
                    className="size-3.5 text-lime"
                    strokeWidth={2}
                  />
                  Real Sweetner
                </span>
                <span className="absolute right-4 top-4 z-20 rounded-full bg-lime px-3.5 py-2 text-[9px] font-bold uppercase tracking-[0.18em] text-forest shadow-lg sm:right-6 sm:top-6">
                  Zero Sugar
                </span>
              </div>

              <div className="relative flex flex-col justify-center p-7 sm:p-10 lg:p-12 xl:p-14">
                <p className="text-[10px] font-bold uppercase tracking-[0.28em] text-moss">
                  Real Sweetner
                </p>
                <h3 className="mt-3 font-display text-[clamp(2.2rem,4vw,3.2rem)] font-semibold leading-[1.02] tracking-[-0.03em] text-forest text-balance">
                  Monk Fruit Drops
                </h3>
                <p className="mt-4 inline-flex items-center gap-2.5 text-[11px] font-bold uppercase tracking-[0.18em] text-forest">
                  <span
                    aria-hidden="true"
                    className="size-1.5 rounded-full bg-lime ring-2 ring-forest/10"
                  />
                  Zero Sugar. Natural Sweetness.
                </p>
                <p className="mt-5 text-[15px] leading-7 text-muted sm:text-base sm:leading-8">
                  Discover our Monk Fruit Drops, designed to bring natural
                  sweetness to your everyday beverages and recipes.
                </p>

                <div className="mt-8 grid gap-4 border-t border-line pt-7">
                  {features.map((feature) => {
                    const Icon = feature.icon;

                    return (
                      <div
                        key={feature.title}
                        className="flex items-start gap-3.5"
                      >
                        <span className="mt-0.5 inline-flex size-9 shrink-0 items-center justify-center rounded-full bg-sage text-forest">
                          <Icon
                            aria-hidden="true"
                            className="size-4"
                            strokeWidth={2}
                          />
                        </span>
                        <div>
                          <p className="text-sm font-semibold text-forest">
                            {feature.title}
                          </p>
                          <p className="mt-0.5 text-xs leading-relaxed text-muted">
                            {feature.description}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-3 border-t border-line pt-6">
                  <span className="inline-flex items-center gap-2 rounded-full border border-forest/10 bg-sage/60 px-3.5 py-2 text-[9px] font-bold uppercase tracking-[0.18em] text-forest">
                    <span className="relative flex size-1.5">
                      <span className="absolute inline-flex size-full animate-ping rounded-full bg-forest opacity-60" />
                      <span className="relative inline-flex size-1.5 rounded-full bg-forest" />
                    </span>
                    Launching soon
                  </span>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-muted">
                    Arriving with our official website
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
