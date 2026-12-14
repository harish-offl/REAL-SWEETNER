import { Reveal } from "@/components/reveal";
import { Container, SectionHeading } from "@/components/ui/ui";
import { Icon } from "@/components/ui/icon";
import { benefits } from "@/lib/data/content";

export function Benefits({ heading = true }: { heading?: boolean }) {
  return (
    <section id="benefits" className="scroll-mt-24 bg-forest py-16 text-cream sm:py-24">
      <Container>
        {heading ? (
          <Reveal>
            <SectionHeading
              eyebrow="Why Real Sweetner"
              title="Why Choose Real Sweetner?"
              description="Six considered reasons to bring a little more intention to your everyday sweetness."
              tone="light"
              align="center"
            />
          </Reveal>
        ) : null}

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {benefits.map((benefit, index) => (
            <Reveal key={benefit.title} delay={Math.min(index * 0.05, 0.25)}>
              <article className="group h-full rounded-3xl border border-cream/12 bg-cream/[0.04] p-6 transition duration-300 hover:-translate-y-1 hover:border-lime/30 hover:bg-cream/[0.07] sm:p-7">
                <span className="grid size-11 place-items-center rounded-2xl bg-lime/15 text-lime transition group-hover:bg-lime group-hover:text-forest">
                  <Icon name={benefit.icon} className="size-5" />
                </span>
                <h3 className="mt-5 font-display text-xl font-semibold text-cream">
                  {benefit.title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-cream/65">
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
