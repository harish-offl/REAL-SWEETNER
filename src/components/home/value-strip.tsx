import { Container, SectionHeading } from "@/components/ui/ui";
import { Icon } from "@/components/ui/icon";
import { Reveal } from "@/components/reveal";
import { brandValues } from "@/lib/data/content";

export function ValueStrip() {
  return (
    <section aria-label="Our benefits" className="section-space-sm bg-ivory/60">
      <Container>
        <SectionHeading
          eyebrow="Our benefits"
          title="Why Real Sweetener?"
          align="center"
        />
        <div className="mt-8 grid grid-cols-1 gap-4 sm:mt-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
          {brandValues.map((value, index) => (
            <Reveal key={value.title} delay={Math.min(index * 0.05, 0.2)} className="h-full">
              <article className="group flex h-full flex-row items-start gap-4 rounded-3xl border border-white/70 bg-white/60 p-5 backdrop-blur-sm transition duration-300 hover:-translate-y-1 hover:border-champagne/60 hover:bg-white hover:shadow-card sm:flex-col sm:gap-0">
                <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-sage text-forest-light shadow-[0_8px_24px_rgba(46,107,69,0.12)] transition duration-300 group-hover:bg-forest group-hover:text-champagne sm:mb-4 sm:size-12">
                  <Icon name={value.icon} className="size-5 sm:size-6" />
                </span>
                <div className="min-w-0">
                  <p className="font-display text-base font-semibold tracking-geometric text-forest sm:text-[17px]">
                    {value.title}
                  </p>
                  <p className="mt-1.5 text-sm leading-6 text-charcoal/75">
                    {value.description}
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
