import type { Metadata } from "next";
import Image from "next/image";
import { FileText, Sparkles, Sprout } from "lucide-react";
import { PageHero } from "@/components/layout/page-hero";
import { ValueStrip } from "@/components/home/value-strip";
import { Benefits } from "@/components/home/benefits";
import { Quality } from "@/components/home/quality";
import { FinalCta } from "@/components/home/final-cta";
import { Reveal } from "@/components/reveal";
import { Button, Container, Eyebrow } from "@/components/ui/ui";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Our Story",
  description:
    "Learn about Real Sweetener — a sweetener brand built around thoughtful product development, clear information and everyday convenience.",
  alternates: { canonical: "/about" },
};

const principles = [
  {
    icon: Sprout,
    title: "Start with intention",
    text: "Every format begins with a simple question: how can everyday sweetness feel more considered?",
  },
  {
    icon: FileText,
    title: "Be clear about what's inside",
    text: "We publish product details only after they have been verified, and we say so when information is still pending.",
  },
  {
    icon: Sparkles,
    title: "Make it effortless",
    text: "Good products should fit your routine — not ask you to change it.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="Our story"
        title="A Thoughtful Approach to Everyday Sweetness"
        description="Real Sweetener was created for people who want to rethink the way sweetness shows up in their daily lives — without giving up the small pleasures."
        breadcrumbs={[{ label: "Our Story" }]}
      />

      <section className="py-14 sm:py-20">
        <Container className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <Reveal className="relative">
            <div className="relative aspect-[5/4] overflow-hidden rounded-[2rem] bg-forest-dark shadow-soft">
              <Image
                src="/images/botanical-stage.jpg"
                alt="A botanical setting with Real Sweetener packaging"
                fill
                sizes="(min-width: 1024px) 46vw, 92vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-forest-dark/60 via-transparent to-transparent" />
            </div>
            <div className="absolute -bottom-5 right-5 rounded-2xl border border-line bg-white px-5 py-4 shadow-lift">
              <p className="font-display text-2xl font-semibold text-forest">Everyday</p>
              <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-muted">
                sweetness, rethought
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <Eyebrow>Why we started</Eyebrow>
            <h2 className="mt-4 font-display text-[clamp(2rem,4vw,3.2rem)] font-semibold leading-[1.04] tracking-[-0.02em] text-forest text-balance">
              Rethinking the way we enjoy sweet
            </h2>
            <div className="mt-5 space-y-4 text-[15px] leading-7 text-muted">
              <p>
                Sweetness is woven into everyday life — a cup of tea in the morning, a
                spoon stirred into coffee, a weekend bake shared with family. We wanted
                to build a brand that respects those moments while offering a more
                intentional way to enjoy them.
              </p>
              <p>
                Real Sweetener brings together thoughtful product development, a focus
                on quality and a belief that everyday products should be simple to use
                and clear about what is inside.
              </p>
              <p>
                We are building slowly and carefully — adding formats, sharing recipes
                and publishing clear product information as we grow.
              </p>
            </div>
            <div className="mt-7 flex flex-wrap gap-3">
              <Button href="/shop" size="md">
                Explore the collection
              </Button>
              <Button href="/quality" variant="secondary" size="md">
                Quality &amp; transparency
              </Button>
            </div>
          </Reveal>
        </Container>
      </section>

      <ValueStrip />

      <section className="py-14 sm:py-20">
        <Container>
          <Reveal>
            <Eyebrow>Our principles</Eyebrow>
            <h2 className="mt-4 max-w-2xl font-display text-[clamp(1.9rem,3.6vw,3rem)] font-semibold leading-[1.05] tracking-[-0.02em] text-forest">
              Three ideas guide what we make
            </h2>
          </Reveal>
          <div className="mt-9 grid gap-4 sm:grid-cols-3">
            {principles.map((principle, index) => {
              const IconCmp = principle.icon;
              return (
                <Reveal key={principle.title} delay={index * 0.06}>
                  <article className="h-full rounded-3xl border border-line bg-white p-6">
                    <span className="grid size-11 place-items-center rounded-2xl bg-sage text-forest">
                      <IconCmp className="size-5" strokeWidth={1.6} aria-hidden="true" />
                    </span>
                    <h3 className="mt-4 font-display text-lg font-semibold text-forest">
                      {principle.title}
                    </h3>
                    <p className="mt-2 text-sm leading-6 text-muted">{principle.text}</p>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </Container>
      </section>

      <Benefits />
      <Quality showCertificates={false} />
      <FinalCta />
    </>
  );
}
