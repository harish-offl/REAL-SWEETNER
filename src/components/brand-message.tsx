import { Coffee, FlaskConical, Leaf } from "lucide-react";
import { Reveal } from "@/components/reveal";

const pillars = [
  {
    icon: Leaf,
    title: "Nature-Led",
    description: "Inspired by the natural sweetness of monk fruit.",
  },
  {
    icon: FlaskConical,
    title: "Thoughtful Innovation",
    description: "A modern approach to zero-sugar sweetening.",
  },
  {
    icon: Coffee,
    title: "Everyday Versatility",
    description: "Designed for beverages, recipes, and everyday moments.",
  },
];

function DecorativeLeaf({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 32 32"
      className={className}
      fill="none"
    >
      <path
        d="M27 5C14 5 6.5 11.5 5.2 27 20 27 27 19 27 5Z"
        fill="currentColor"
        fillOpacity="0.1"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      <path
        d="M7.5 24.5C12 17 18 12.5 24 9.5M12 19.5l-3.5.5M15.5 16l-2.8-2M19 13l-.8-3M5.2 27C3.8 28.4 3 30 2.5 31.5"
        stroke="currentColor"
        strokeWidth="1"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function BrandMessage() {
  return (
    <section
      id="brand"
      aria-labelledby="brand-heading"
      className="relative scroll-mt-24 overflow-hidden bg-white py-24 sm:py-28 lg:py-32"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <DecorativeLeaf className="absolute left-[8%] top-24 hidden size-9 text-forest/15 md:block" />
        <DecorativeLeaf className="absolute right-[10%] top-40 hidden size-6 -scale-x-100 text-forest/15 md:block" />
        <DecorativeLeaf className="absolute bottom-28 left-[14%] hidden size-5 text-forest/10 lg:block" />
        <div className="absolute -right-24 top-1/2 size-72 -translate-y-1/2 rounded-full bg-[radial-gradient(circle_at_center,#F3F7EA_0%,transparent_70%)]" />
        <div className="absolute -left-24 bottom-0 size-72 rounded-full bg-[radial-gradient(circle_at_center,#E9F0DF_0%,transparent_70%)]" />
      </div>

      <div className="relative mx-auto max-w-5xl px-5 text-center sm:px-8">
        <Reveal>
          <span className="mx-auto inline-flex size-12 items-center justify-center rounded-2xl border border-forest/10 bg-sage text-forest">
            <Leaf aria-hidden="true" className="size-5" strokeWidth={2} />
          </span>
        </Reveal>

        <Reveal delay={0.06}>
          <h2
            id="brand-heading"
            className="mx-auto mt-7 max-w-3xl font-display text-[clamp(2rem,4.5vw,3.4rem)] font-semibold leading-[1.06] tracking-[-0.03em] text-forest text-balance"
          >
            Pure Sweetness.{" "}
            <span className="block text-moss">Naturally Inspired.</span>
          </h2>
        </Reveal>

        <Reveal delay={0.12}>
          <p className="mx-auto mt-6 max-w-2xl text-[15px] leading-7 text-muted sm:text-lg sm:leading-8">
            At Real Sweetner, we are dedicated to bringing natural sweetness
            into everyday life through innovative zero-sugar sweetener products.
            Our new website is on its way.
          </p>
        </Reveal>

        <Reveal delay={0.18}>
          <div className="mt-14 grid divide-y divide-line border-t border-line sm:grid-cols-3 sm:divide-x sm:divide-y-0">
            {pillars.map((pillar) => {
              const Icon = pillar.icon;

              return (
                <div
                  key={pillar.title}
                  className="flex flex-col items-center px-2 py-8 sm:px-7"
                >
                  <span className="inline-flex size-11 items-center justify-center rounded-full bg-sage text-forest">
                    <Icon
                      aria-hidden="true"
                      className="size-[18px]"
                      strokeWidth={2}
                    />
                  </span>
                  <h3 className="mt-4 font-display text-base font-semibold tracking-[-0.01em] text-forest">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 max-w-[15rem] text-xs leading-relaxed text-muted">
                    {pillar.description}
                  </p>
                </div>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
