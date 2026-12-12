import { Clock3, Leaf } from "lucide-react";
import { Reveal } from "@/components/reveal";

export function ComingSoonBadge() {
  return (
    <section
      aria-labelledby="status-heading"
      className="relative scroll-mt-24 border-y border-line/70 bg-sage/50 py-10 sm:py-12"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <Reveal>
          <div className="relative overflow-hidden rounded-[1.75rem] border border-forest/10 bg-white px-6 py-7 shadow-[0_24px_70px_-50px_rgba(20,61,43,0.45)] sm:rounded-[2rem] sm:px-9 sm:py-8">
            <div
              aria-hidden="true"
              className="absolute -right-16 -top-20 size-56 rounded-full bg-[radial-gradient(circle_at_center,#E6F7C4_0%,transparent_70%)]"
            />
            <div
              aria-hidden="true"
              className="absolute -bottom-14 left-1/3 size-40 rounded-full bg-[radial-gradient(circle_at_center,#E9F0DF_0%,transparent_70%)]"
            />

            <div className="relative grid gap-7 md:grid-cols-[auto_1fr_auto] md:items-center md:gap-9">
              <div className="flex items-center gap-4">
                <div className="relative grid size-[72px] shrink-0 place-items-center">
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 rounded-full bg-sage"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 animate-pulse-ring rounded-full border border-forest/25"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 animate-pulse-ring-delayed rounded-full border border-forest/20"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute inset-[9px] rounded-full border border-forest/15"
                  />
                  <span className="relative grid size-11 place-items-center rounded-full bg-forest text-lime shadow-button">
                    <Leaf
                      aria-hidden="true"
                      className="size-5"
                      strokeWidth={2}
                    />
                  </span>
                </div>
                <div>
                  <p className="text-[9px] font-bold uppercase tracking-[0.26em] text-forest">
                    Website status
                  </p>
                  <h2
                    id="status-heading"
                    className="mt-1.5 font-display text-xl font-semibold tracking-[-0.02em] text-forest"
                  >
                    Coming Soon
                  </h2>
                </div>
              </div>

              <div className="md:border-l md:border-line md:pl-9">
                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-forest sm:text-[11px]">
                  Our official website is under development
                </p>
                <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted">
                  We are thoughtfully preparing a new digital home for Real
                  Sweetner.
                </p>
              </div>

              <div className="flex md:justify-end">
                <span className="inline-flex items-center gap-2 rounded-full border border-line bg-cream px-4 py-2.5 text-[10px] font-bold uppercase tracking-[0.18em] text-forest">
                  <Clock3
                    aria-hidden="true"
                    className="size-3.5 text-moss"
                    strokeWidth={2}
                  />
                  Launching soon
                </span>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
