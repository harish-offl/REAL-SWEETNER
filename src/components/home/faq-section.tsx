import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { FaqAccordion } from "@/components/faq-accordion";
import { Reveal } from "@/components/reveal";
import { Container, Eyebrow } from "@/components/ui/ui";
import { getPublicCompliance } from "@/lib/server/public-data";

export function FaqSection() {
  const { faqs } = getPublicCompliance();
  const featuredFaqs = faqs.slice(0, 6);

  return (
    <section className="py-16 sm:py-24">
      <Container className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
        <Reveal>
          <Eyebrow>Good to know</Eyebrow>
          <h2 className="mt-4 font-display text-[clamp(2rem,3.6vw,3.1rem)] leading-[1.04] tracking-[-0.02em] text-forest text-balance">
            Frequently Asked Questions
          </h2>
          <p className="mt-4 max-w-md text-[15px] leading-7 text-muted">
            Everything you need to know about our products, usage and orders. Can&apos;t
            find your answer?
          </p>
          <Link
            href="/faq"
            className="mt-5 inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.16em] text-forest underline-offset-4 hover:underline"
          >
            Read all FAQs
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
          <div className="mt-8 rounded-2xl border border-line bg-sage/50 p-5">
            <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-forest-light">
              Still curious?
            </p>
            <p className="mt-1.5 text-sm text-ink/75">
              Our team is happy to help with product details, ingredients and orders.
            </p>
            <Link
              href="/contact"
              className="mt-3 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.14em] text-forest"
            >
              Contact support <ArrowRight className="size-3.5" aria-hidden="true" />
            </Link>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          {featuredFaqs.length > 0 ? (
            <FaqAccordion items={featuredFaqs} />
          ) : (
            <div className="rounded-3xl border border-dashed border-sand bg-white p-8 text-sm leading-7 text-muted">
              Published answers will appear here as they are approved. For anything
              else, please contact our support team.
            </div>
          )}
        </Reveal>
      </Container>
    </section>
  );
}
