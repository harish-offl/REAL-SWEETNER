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
    <section className="relative overflow-hidden py-16 sm:py-24">
      <Container className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <Reveal className="max-w-xl">
          <Eyebrow>Our approach</Eyebrow>
          <h2 className="mt-4 font-display text-[clamp(2rem,4vw,3.4rem)] leading-[1.03] tracking-[-0.02em] text-forest text-balance">
            Discover a New Kind of Sweetness
          </h2>
          <p className="mt-5 text-[15px] leading-7 text-muted">
            Real Sweetener brings a straightforward approach to everyday
            sweetness, combining thoughtful product development with a focus on
            format, taste and convenience. From a few drops in your tea to a
            spoon in your favourite bake, our formats are designed to fit real
            routines.
          </p>
          <ul className="mt-6 grid gap-3">
            {points.map((point) => (
              <li key={point} className="flex items-center gap-3 text-sm text-ink/80">
                <span className="grid size-6 shrink-0 place-items-center rounded-full bg-sage text-forest">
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
            className="absolute -left-6 -top-6 -z-10 size-28 rounded-full border border-dashed border-forest/15"
          />
          <div className="relative aspect-[5/4] overflow-hidden rounded-[2rem] bg-forest shadow-soft">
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
            <div className="absolute bottom-4 left-4 right-4 flex items-center gap-3 rounded-2xl border border-white/20 bg-white/12 px-4 py-3 backdrop-blur-md">
              <span className="grid size-9 place-items-center rounded-full bg-champagne text-forest">
                <Leaf className="size-4" aria-hidden="true" />
              </span>
              <div>
                <p className="text-[9px] font-bold uppercase tracking-[0.18em] text-cream/70">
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
