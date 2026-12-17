import { Reveal } from "@/components/reveal";
import { Container, SectionHeading } from "@/components/ui/ui";
import { Icon } from "@/components/ui/icon";
import { benefits } from "@/lib/data/content";

export function Benefits({ heading = true }: { heading?: boolean }) {
  return (
    <section id="benefits" className="section-space scroll-mt-24 bg-sage">
      <Container>
        {heading ? (
          <Reveal>
            <SectionHeading
              eyebrow="The bigger picture"
              title="Six Practical Reasons to Choose Real Sweetener"
              description="Six practical reasons to bring a little more intention to your everyday sweetness."
              align="center"
            />
          </Reveal>
        ) : null}

        <div className="mt-8 grid gap-4 sm:mt-10 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
          {benefits.map((benefit, index) => (
            <Reveal
              key={benefit.title}
              delay={Math.min(index * 0.05, 0.25)}
              className="h-full"
            >
              <article className="group h-full rounded-3xl border border-white/70 bg-white/80 p-5 transition duration-300 hover:-translate-y-1 hover:border-champagne/60 hover:bg-white hover:shadow-card sm:p-6">
                <span className="relative grid size-11 place-items-center rounded-2xl bg-sage text-forest-light transition duration-300 group-hover:bg-forest group-hover:text-champagne sm:size-12">
                  <Icon name={benefit.icon} className="size-5" />
                  <span
                    aria-hidden="true"
                    className="absolute -right-1 -top-1 size-2 rounded-full bg-champagne opacity-0 transition group-hover:opacity-100"
                  />
                </span>
                <h3 className="mt-4 font-display text-card-title text-forest sm:mt-5">
                  {benefit.title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-charcoal/75">
                  {benefit.description}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
