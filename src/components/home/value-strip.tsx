import { Container } from "@/components/ui/ui";
import { Icon } from "@/components/ui/icon";
import { Reveal } from "@/components/reveal";
import { brandValues } from "@/lib/data/content";

export function ValueStrip() {
  return (
    <section aria-label="Brand values" className="border-y border-line bg-ivory/80">
      <Container className="grid grid-cols-2 divide-line sm:grid-cols-4 sm:divide-x">
        {brandValues.map((value, index) => (
          <Reveal
            key={value.title}
            delay={index * 0.05}
            className={`flex items-center gap-3 py-5 sm:justify-center sm:px-4 sm:py-7 ${
              index < 2 ? "border-b border-line sm:border-b-0" : ""
            } ${index % 2 === 1 ? "border-l border-line pl-3 sm:border-l-0 sm:pl-0" : ""}`}
          >
            <span className="grid size-10 shrink-0 place-items-center rounded-full bg-sage text-forest-light">
              <Icon name={value.icon} className="size-[18px]" />
            </span>
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-forest">
                {value.title}
              </p>
              <p className="mt-0.5 hidden text-[11px] leading-snug text-muted sm:block">
                {value.description}
              </p>
            </div>
          </Reveal>
        ))}
      </Container>
    </section>
  );
}
