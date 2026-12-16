import { Container } from "@/components/ui/ui";
import { Icon } from "@/components/ui/icon";
import { Reveal } from "@/components/reveal";
import { brandValues } from "@/lib/data/content";

export function ValueStrip() {
  return (
    <section aria-label="Brand values" className="bg-ivory/60">
      <Container className="grid grid-cols-2 sm:grid-cols-4 gap-6 sm:gap-8">
        {brandValues.map((value, index) => (
          <Reveal
            key={value.title}
            delay={index * 0.05}
            className="flex items-center gap-4 py-8 sm:py-10 px-4 sm:px-6 rounded-2xl bg-white/50 backdrop-blur-sm border border-white/60 transition-all duration-300 hover:bg-white/70 hover:border-white/80 hover:shadow-soft"
          >
            <div className="grid size-14 shrink-0 place-items-center rounded-full bg-sage/20 text-forest shadow-[0_8px_24px_rgba(46,107,69,0.12)]">
              <Icon name={value.icon} className="size-6 text-forest-light" />
            </div>
            <div>
              <p className="font-display text-sm font-semibold tracking-geometric text-forest">
                {value.title}
              </p>
              <p className="mt-1.5 text-[12px] leading-snug text-muted/80 sm:text-base">
                {value.description}
              </p>
            </div>
          </Reveal>
        ))}
      </Container>
    </section>
  );
}
