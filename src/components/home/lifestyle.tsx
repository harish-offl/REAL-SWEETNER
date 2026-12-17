import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { Container, SectionHeading } from "@/components/ui/ui";
import { Icon } from "@/components/ui/icon";
import { lifestyleCategories } from "@/lib/data/content";

export function Lifestyle() {
  return (
    <section className="section-space">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="In your day"
            title="Sweetness for Every Moment"
            description="From the first cup of tea to a weekend bake, find a format that fits the way you live."
            align="center"
          />
        </Reveal>

        <div className="mt-8 grid grid-cols-2 gap-3 sm:mt-10 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4 lg:gap-5">
          {lifestyleCategories.map((category, index) => {
            const isRecipe = category.title !== "Cooking";
            const href = isRecipe
              ? `/recipes?category=${encodeURIComponent(category.title)}`
              : "/shop";
            return (
              <Reveal
                key={category.title}
                delay={Math.min(index * 0.04, 0.24)}
                className={`h-full ${index === 0 ? "col-span-2 sm:col-span-1" : ""}`}
              >
                <Link
                  href={href}
                  className={`group relative flex h-full flex-col justify-end overflow-hidden rounded-2xl p-4 text-ivory transition duration-300 hover:-translate-y-1 sm:rounded-3xl sm:p-5 lg:p-6 ${
                    index === 0 ? "aspect-[16/9] sm:aspect-[4/5]" : "aspect-[3/4] sm:aspect-[4/5]"
                  }`}
                  style={{
                    background: `linear-gradient(155deg, ${category.accent} 0%, color-mix(in srgb, ${category.accent} 55%, #102B1E) 100%)`,
                  }}
                >
                  <span
                    aria-hidden="true"
                    className="absolute -right-8 -top-8 size-32 rounded-full bg-white/10 blur-xl transition group-hover:bg-white/20"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 opacity-15 [background-image:radial-gradient(circle_at_1px_1px,white_1px,transparent_0)] [background-size:18px_18px]"
                  />
                  <span className="absolute right-3 top-3 grid size-8 place-items-center rounded-full border border-white/25 text-ivory/80 transition group-hover:bg-lime group-hover:text-forest sm:right-4 sm:top-4 sm:size-9">
                    <ArrowUpRight className="size-4" aria-hidden="true" />
                  </span>
                  <span className="relative grid size-9 place-items-center rounded-xl bg-white/15 backdrop-blur sm:size-11 sm:rounded-2xl">
                    <Icon name={category.icon} className="size-5" />
                  </span>
                  <h3 className="relative mt-2.5 font-display text-base font-semibold leading-tight sm:mt-4 sm:text-xl lg:text-2xl">
                    {category.title}
                  </h3>
                  <p className="relative mt-1 text-xs leading-5 text-ivory/75">
                    {category.description}
                  </p>
                </Link>
              </Reveal>
            );
          })}
          <Reveal delay={0.24} className="col-span-2 h-full sm:col-span-1">
            <Link
              href="/shop"
              className="group flex h-full min-h-[7.5rem] flex-row items-center justify-between gap-4 rounded-2xl border border-dashed border-forest/25 bg-sage/50 p-4 text-forest transition hover:-translate-y-1 hover:bg-sage sm:aspect-[4/5] sm:min-h-0 sm:flex-col sm:items-stretch sm:justify-between sm:rounded-3xl sm:p-5 lg:p-6"
            >
              <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-white text-forest sm:size-11 sm:rounded-2xl">
                <ArrowUpRight className="size-5" aria-hidden="true" />
              </span>
              <div className="min-w-0 flex-1 sm:flex-none">
                <p className="font-display text-base font-semibold sm:text-lg lg:text-xl">
                  Find your format
                </p>
                <p className="mt-1 text-xs leading-5 text-muted">
                  Shop drops, powders and sachets.
                </p>
              </div>
            </Link>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
