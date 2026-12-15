import { Check, Sparkles } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { Button, Container, DemoNote, SectionHeading } from "@/components/ui/ui";
import { comparison } from "@/lib/data/content";

export function Comparison() {
  return (
    <section className="bg-white py-16 sm:py-24">
      <Container>
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <Reveal>
            <SectionHeading
              eyebrow="Compare"
              title="Find Your Everyday Sweetener"
              description="A simple look at how Real Sweetner fits alongside traditional sugar and other options."
            />
          </Reveal>
          <Reveal delay={0.1}>
            <Button href="/shop" size="md" variant="secondary">
              Explore the collection
            </Button>
          </Reveal>
        </div>

        <Reveal delay={0.15} className="mt-10">
          <div className="no-scrollbar overflow-x-auto rounded-3xl border border-line bg-cream">
            <table className="w-full min-w-[680px] border-collapse text-left">
              <thead>
                <tr>
                  <th className="w-[26%] p-4 sm:p-5" scope="col">
                    <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-muted">
                      At a glance
                    </span>
                  </th>
                  <th
                    scope="col"
                    className="p-4 text-center text-sm font-bold text-ink/70 sm:p-5"
                  >
                    Traditional Sugar
                  </th>
                  <th scope="col" className="p-2 sm:p-3">
                    <div className="relative overflow-hidden rounded-2xl bg-forest px-4 py-5 text-center text-cream">
                      <Sparkles
                        aria-hidden="true"
                        className="mx-auto size-4 text-champagne"
                      />
                      <p className="mt-1.5 font-display text-base sm:text-lg">
                        Real Sweetner
                      </p>
                      <p className="mt-0.5 text-[9px] font-bold uppercase tracking-[0.16em] text-champagne">
                        The everyday choice
                      </p>
                    </div>
                  </th>
                  <th
                    scope="col"
                    className="p-4 text-center text-sm font-bold text-ink/70 sm:p-5"
                  >
                    Other Options
                  </th>
                </tr>
              </thead>
              <tbody>
                {comparison.rows.map((row, rowIndex) => (
                  <tr
                    key={row.label}
                    className={rowIndex % 2 === 0 ? "bg-white/60" : ""}
                  >
                    <th
                      scope="row"
                      className="border-t border-line p-4 text-left text-xs font-bold uppercase tracking-[0.12em] text-muted sm:p-5"
                    >
                      {row.label}
                    </th>
                    <td className="border-t border-line p-4 text-center text-sm text-ink/70 sm:p-5">
                      {row.values[0]}
                    </td>
                    <td className="border-t border-forest/10 bg-sage/60 p-4 text-center text-sm font-semibold text-forest sm:p-5">
                      <span className="inline-flex items-center gap-1.5">
                        <Check className="size-3.5 text-forest-light" aria-hidden="true" />
                        {row.values[1]}
                      </span>
                    </td>
                    <td className="border-t border-line p-4 text-center text-sm text-ink/70 sm:p-5">
                      {row.values[2]}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Reveal>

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
