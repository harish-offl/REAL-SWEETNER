import type { Metadata } from "next";
import { PageHero } from "@/components/layout/page-hero";
import { Quality } from "@/components/home/quality";
import { FinalCta } from "@/components/home/final-cta";
import { Reveal } from "@/components/reveal";
import { Container, Eyebrow } from "@/components/ui/ui";

export const metadata: Metadata = {
  title: "Quality & Certifications",
  description:
    "Explore Real Sweetner's approach to manufacturing quality, ingredient transparency, product information and documentation.",
  alternates: { canonical: "/quality" },
};

const process = [
  {
    step: "01",
    title: "Careful sourcing",
    text: "We work to understand where ingredients come from and request the documentation we need.",
  },
  {
    step: "02",
    title: "Controlled production",
    text: "Production follows documented processes, with batch details available on request.",
  },
  {
    step: "03",
    title: "Clear labelling",
    text: "Ingredient and product information is printed clearly on every pack.",
  },
  {
    step: "04",
    title: "Ongoing review",
    text: "We review product information and documentation as our range grows.",
  },
];

export default function QualityPage() {
  return (
    <>
      <PageHero
        eyebrow="Quality & transparency"
        title="Quality You Can Trust"
        description="Quality and transparency are essential to the products we create. Here is how we think about it — and where to find the details."
        breadcrumbs={[{ label: "Quality" }]}
      />

      <Quality />

      <section className="py-14 sm:py-20">
        <Container>
          <Reveal>
            <Eyebrow>Our process</Eyebrow>
            <h2 className="mt-4 max-w-2xl font-display text-[clamp(1.9rem,3.6vw,3rem)] font-semibold leading-[1.05] tracking-[-0.02em] text-forest">
              A considered path from ingredient to pack
            </h2>
          </Reveal>
          <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {process.map((item, index) => (
              <Reveal key={item.step} delay={index * 0.05}>
                <article className="h-full rounded-3xl border border-line bg-white p-6">
                  <span className="font-display text-2xl font-semibold text-lime">
                    {item.step}
                  </span>
                  <h3 className="mt-3 font-display text-lg font-semibold text-forest">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-muted">{item.text}</p>
                </article>
              </Reveal>
            ))}
          </div>
          <Reveal delay={0.1} className="mt-6 rounded-3xl border border-dashed border-sand bg-white p-6">
            <h3 className="font-display text-lg font-semibold text-forest">
              Need a specific document?
            </h3>
            <p className="mt-1.5 max-w-2xl text-sm leading-6 text-muted">
              If you need the latest ingredient statement, specification sheet or
              manufacturing documentation for a product, contact our team and we will
              share what is available and verified.
            </p>
            <a
              href="/contact"
              className="mt-3 inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-forest underline underline-offset-4"
            >
              Contact our team
            </a>
          </Reveal>
        </Container>
      </section>

      <FinalCta />
    </>
  );
}
