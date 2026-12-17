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
    <section className="section-space">
      <Container className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14">
        <Reveal>
          <Eyebrow>Good to know</Eyebrow>
          <h2 className="mt-4 font-display text-section-title text-forest text-balance">
            Frequently Asked Questions
          </h2>
          <p className="mt-4 max-w-md text-lead text-muted">
            Everything you need to know about our products, usage and orders. Can&apos;t
            find your answer?
          </p>
          <Link
            href="/faq"
            className="mt-4 inline-flex min-h-11 items-center gap-2 text-xs font-bold uppercase tracking-[0.1em] text-forest underline-offset-4 hover:underline"
          >
            Read all FAQs
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
          <div className="mt-6 rounded-2xl border border-line bg-sage/50 p-5 sm:mt-8 sm:p-6">
            <p className="text-xs font-bold uppercase tracking-[0.12em] text-forest-light">
              Still curious?
            </p>
            <p className="mt-1.5 text-sm leading-6 text-ink/75">
              Our team is happy to help with product details, ingredients and orders.
            </p>
            <Link
              href="/contact"
              className="mt-2 inline-flex min-h-11 items-center gap-1.5 text-xs font-bold uppercase tracking-[0.1em] text-forest"
            >
              Contact support <ArrowRight className="size-3.5" aria-hidden="true" />
            </Link>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          {featuredFaqs.length > 0 ? (
            <FaqAccordion items={featuredFaqs} />
          ) : (
            <div className="rounded-3xl border border-dashed border-sand bg-white p-6 text-sm leading-7 text-muted sm:p-8">
              Published answers will appear here as they are approved. For anything
              else, please contact our support team.
            </div>
          )}
        </Reveal>
      </Container>
    </section>
  );
}
