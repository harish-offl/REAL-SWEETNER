import { Box, FlaskConical, Sparkles } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { Button, Container, DemoNote, SectionHeading } from "@/components/ui/ui";
import { comparison } from "@/lib/data/content";

const comparisonIcons = [Box, Sparkles, FlaskConical] as const;

export function Comparison() {
  return (
    <section className="section-space bg-sage/20">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="At a glance"
            title="Compare Everyday Sweetener Options"
            description="A simple look at how Real Sweetener fits alongside traditional sugar and other options."
            align="center"
          />
        </Reveal>

        <div className="mx-auto mt-10 grid max-w-6xl grid-cols-1 items-stretch gap-6 lg:mt-14 lg:grid-cols-3">
          {comparison.columns.map((column, columnIndex) => {
            const Icon = comparisonIcons[columnIndex];
            const isFeatured = columnIndex === 1;

            return (
              <Reveal
                key={column}
                delay={columnIndex * 0.08}
                className={`h-full ${isFeatured ? "relative z-10 lg:-translate-y-2" : ""}`}
              >
                <article
                  aria-labelledby={`comparison-column-${columnIndex}`}
                  className={`relative flex h-full flex-col rounded-3xl border bg-white px-5 pb-6 pt-7 sm:px-6 sm:pb-7 ${
                    isFeatured
                      ? "border-champagne shadow-lift"
                      : "border-white shadow-soft"
                  }`}
                >
                  {isFeatured ? (
                    <span className="absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/2 whitespace-nowrap rounded-full bg-champagne px-5 py-2 text-[10px] font-bold uppercase tracking-[0.12em] text-white">
                      Our range
                    </span>
                  ) : null}
                  <div
                    className={`mx-auto grid size-14 place-items-center rounded-full ${
                      isFeatured ? "bg-forest text-champagne" : "bg-soft-gold/35 text-amber"
                    }`}
                  >
                    <Icon className="size-6" strokeWidth={1.8} aria-hidden="true" />
                  </div>
                  <h3
                    id={`comparison-column-${columnIndex}`}
                    className="mt-4 text-center font-display text-lg font-semibold text-forest"
                  >
                    {column}
                  </h3>
                  <div className="mb-1 mt-5 border-t border-sand/60" />
                  <ul className="flex-1">
                    {comparison.rows.map((row) => (
                      <li
                        key={row.label}
                        className="flex gap-3 border-b border-line/70 py-3 text-sm leading-5 text-ink/75 last:border-b-0"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-1.5 size-2 shrink-0 rounded-full bg-champagne"
                        />
                        <span>
                          <span className="block text-[10px] font-bold uppercase tracking-[0.08em] text-muted">
                            {row.label}
                          </span>
                          <span
                            className={`mt-0.5 block ${
                              isFeatured ? "font-semibold text-forest" : ""
                            }`}
                          >
                            {row.values[columnIndex]}
                          </span>
                        </span>
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            );
          })}
        </div>

        <div className="mt-8 flex justify-center">
          <Button href="/shop" size="md" variant="secondary">
            Explore the collection
          </Button>
        </div>

        <div className="mt-4">
          <DemoNote>
            Nutrition and ingredient details vary by product. Always refer to the
            pack label for the complete, current information.
          </DemoNote>
        </div>
      </Container>
    </section>
  );
}
