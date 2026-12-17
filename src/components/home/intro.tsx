import Image from "next/image";
import { Check, Leaf } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { Button, Container, Eyebrow } from "@/components/ui/ui";

const points = [
  "Thoughtful product development",
  "Formats for drinks, breakfast and baking",
  "Clear product information, shared as it is verified",
];

export function Intro() {
  return (
    <section className="section-space relative overflow-hidden">
      <Container className="grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
        <Reveal className="max-w-xl">
          <Eyebrow>Our approach</Eyebrow>
          <h2 className="mt-4 font-display text-section-title text-forest text-balance">
            Discover a New Kind of Sweetness
          </h2>
          <p className="mt-5 text-lead text-muted">
            Real Sweetener brings a straightforward approach to everyday
            sweetness, combining thoughtful product development with a focus on
            format, taste and convenience. From a few drops in your tea to a
            spoon in your favourite bake, our formats are designed to fit real
            routines.
          </p>
          <ul className="mt-6 grid gap-3">
            {points.map((point) => (
              <li key={point} className="flex items-start gap-3 text-[15px] leading-6 text-ink/80 sm:items-center sm:text-base">
                <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-sage text-forest sm:mt-0">
                  <Check className="size-3.5" strokeWidth={2.4} aria-hidden="true" />
                </span>
                {point}
              </li>
            ))}
          </ul>
          <div className="mt-8">
            <Button href="/about" variant="primary" size="md">
              Learn More About Us
            </Button>
          </div>
        </Reveal>

        <Reveal delay={0.1} className="relative mx-auto w-full max-w-[520px]">
          <div
            aria-hidden="true"
            className="absolute -left-3 -top-3 -z-10 size-20 rounded-full border border-dashed border-forest/15 sm:-left-6 sm:-top-6 sm:size-28"
          />
          <div className="relative aspect-[5/4] overflow-hidden rounded-3xl bg-forest shadow-soft sm:rounded-[2rem]">
            <Image
              src="/images/botanical-launch.jpg"
              alt="Real Sweetener packaging illustration in a warm, botanical setting"
              fill
              priority
              quality={85}
              sizes="(min-width: 1024px) 44vw, 90vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-forest/70 via-transparent to-forest/10" />
            <div className="absolute bottom-3 left-3 right-3 flex items-center gap-3 rounded-2xl border border-white/20 bg-white/12 px-3 py-3 backdrop-blur-md sm:bottom-4 sm:left-4 sm:right-4 sm:px-4">
              <span className="grid size-9 shrink-0 place-items-center rounded-full bg-champagne text-forest">
                <Leaf className="size-4" aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-cream/75">
                  At the heart of it
                </p>
                <p className="font-display text-sm text-cream">
                  Simple, everyday sweetness
                </p>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
