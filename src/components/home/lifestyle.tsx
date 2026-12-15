import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { Container, SectionHeading } from "@/components/ui/ui";
import { Icon } from "@/components/ui/icon";
import { lifestyleCategories } from "@/lib/data/content";

export function Lifestyle() {
  return (
    <section className="py-16 sm:py-24">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="In your day"
            title="Sweetness for Every Moment"
            description="From the first cup of tea to a weekend bake, find a format that fits the way you live."
            align="center"
          />
        </Reveal>

        <div className="mt-12 grid grid-cols-2 gap-3.5 sm:grid-cols-3 lg:grid-cols-4">
          {lifestyleCategories.map((category, index) => {
            const isRecipe = category.title !== "Cooking";
            const href = isRecipe
              ? `/recipes?category=${encodeURIComponent(category.title)}`
              : "/shop";
            return (
              <Reveal
                key={category.title}
                delay={Math.min(index * 0.04, 0.24)}
                className={index === 0 ? "col-span-2 sm:col-span-1" : ""}
              >
                <Link
                  href={href}
                  className="group relative flex aspect-[4/5] flex-col justify-end overflow-hidden rounded-3xl p-5 text-ivory transition duration-300 hover:-translate-y-1 sm:p-6"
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
                  <span className="absolute right-4 top-4 grid size-9 place-items-center rounded-full border border-white/25 text-ivory/80 transition group-hover:bg-lime group-hover:text-forest">
                    <ArrowUpRight className="size-4" aria-hidden="true" />
                  </span>
                  <span className="relative grid size-11 place-items-center rounded-2xl bg-white/15 backdrop-blur">
                    <Icon name={category.icon} className="size-5" />
                  </span>
                  <h3 className="relative mt-4 font-display text-xl font-semibold sm:text-2xl">
                    {category.title}
                  </h3>
                  <p className="relative mt-1 text-xs leading-5 text-ivory/75">
                    {category.description}
                  </p>
                </Link>
              </Reveal>
            );
          })}
          <Reveal delay={0.24}>
            <Link
              href="/shop"
              className="group flex aspect-[4/5] flex-col justify-between rounded-3xl border border-dashed border-forest/25 bg-sage/50 p-5 text-forest transition hover:-translate-y-1 hover:bg-sage sm:p-6"
            >
              <span className="grid size-11 place-items-center rounded-2xl bg-white text-forest">
                <ArrowUpRight className="size-5" aria-hidden="true" />
              </span>
              <div>
                <p className="font-display text-lg font-semibold sm:text-xl">
                  Find your format
                </p>
                <p className="mt-1 text-xs text-muted">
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
