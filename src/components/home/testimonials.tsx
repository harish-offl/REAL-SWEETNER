"use client";

import { ArrowLeft, ArrowRight, Quote } from "lucide-react";
import { useRef } from "react";
import { Reveal } from "@/components/reveal";
import { Container, DemoNote, SectionHeading, Stars } from "@/components/ui/ui";
import { testimonials } from "@/lib/data/content";

export function Testimonials() {
  const trackRef = useRef<HTMLDivElement>(null);

  const scrollBy = (direction: number) => {
    const node = trackRef.current;
    if (!node) return;
    node.scrollBy({ left: direction * node.clientWidth * 0.85, behavior: "smooth" });
  };

  return (
    <section className="py-16 sm:py-24">
      <Container>
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <Reveal>
            <SectionHeading
              eyebrow="Kind words"
              title="Sweet Words From Our Customers"
              description="The little moments where a thoughtful sweetness made a difference."
            />
          </Reveal>
          <Reveal delay={0.1} className="flex gap-2">
            <button
              type="button"
              onClick={() => scrollBy(-1)}
              aria-label="Previous testimonials"
              className="grid size-10 place-items-center rounded-full border border-forest/20 bg-white text-forest transition hover:border-forest/40"
            >
              <ArrowLeft className="size-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => scrollBy(1)}
              aria-label="Next testimonials"
              className="grid size-10 place-items-center rounded-full border border-forest/20 bg-white text-forest transition hover:border-forest/40"
            >
              <ArrowRight className="size-4" aria-hidden="true" />
            </button>
          </Reveal>
        </div>

        <div
          ref={trackRef}
          className="no-scrollbar -mx-5 mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-2 sm:-mx-8 sm:px-8 lg:-mx-0 lg:px-0"
        >
          {testimonials.map((testimonial) => (
            <article
              key={testimonial.id}
              className="flex min-w-[86%] snap-start flex-col rounded-3xl border border-line bg-white p-6 sm:min-w-[48%] lg:min-w-[calc(33.333%-0.75rem)] sm:p-7"
            >
              <div className="flex items-center justify-between">
                <Quote className="size-7 text-lime" aria-hidden="true" />
                <span className="rounded-full border border-dashed border-sand px-2.5 py-1 text-[8px] font-bold uppercase tracking-[0.14em] text-muted">
                  Illustrative
                </span>
              </div>
              <p className="mt-4 flex-1 text-sm leading-7 text-ink/80">
                “{testimonial.quote}”
              </p>
              <div className="mt-5 flex items-center gap-3 border-t border-line pt-4">
                <span className="grid size-10 place-items-center rounded-full bg-sage font-display text-sm font-semibold text-forest">
                  {testimonial.name.charAt(0)}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-semibold text-forest">{testimonial.name}</p>
                  <p className="text-[11px] text-muted">
                    {testimonial.location} · {testimonial.product}
                  </p>
                </div>
                <Stars rating={testimonial.rating} size={12} />
              </div>
            </article>
          ))}
        </div>

        <div className="mt-5">
          <DemoNote>
            Reviews shown here are illustrative placeholders for layout. Replace
            them with verified customer feedback before launch.
          </DemoNote>
        </div>
      </Container>
    </section>
  );
}
