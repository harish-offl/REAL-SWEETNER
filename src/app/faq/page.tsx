import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHero } from "@/components/layout/page-hero";
import { FaqBrowser } from "@/components/faq-browser";
import { Reveal } from "@/components/reveal";
import { Container } from "@/components/ui/ui";
import { siteConfig } from "@/config/site";
import { getPublicCompliance } from "@/lib/server/public-data";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Frequently Asked Questions",
  description:
    "Answers to common questions about Real Sweetener products, usage, orders, shipping and support.",
  alternates: { canonical: "/faq" },
};

export default function FaqPage() {
  const { faqs } = getPublicCompliance();

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer ?? "",
      },
    })),
  };

  return (
    <>
      {faqs.length > 0 ? (
        <script
          type="application/ld+json"
          suppressHydrationWarning
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
        />
      ) : null}
      <PageHero
        eyebrow="Good to know"
        title="Frequently Asked Questions"
        description="Answers about our products, usage, orders and shipping. If you need anything else, our team is a message away."
        breadcrumbs={[{ label: "FAQ" }]}
      />
      <section className="section-space-sm">
        <Container className="grid gap-8 lg:grid-cols-[1.25fr_0.75fr] lg:gap-14">
          {faqs.length > 0 ? (
            <FaqBrowser items={faqs} />
          ) : (
            <div className="rounded-3xl border border-dashed border-sand bg-white p-6 text-sm leading-7 text-muted sm:p-8">
              Published answers will appear here as they are approved. For anything
              else, please contact our support team.
            </div>
          )}
          <Reveal delay={0.1} className="lg:sticky lg:top-24 lg:self-start">
            <div className="rounded-3xl bg-forest p-5 text-cream sm:p-6">
              <h2 className="font-display text-xl font-semibold">Still have a question?</h2>
              <p className="mt-2 text-sm leading-6 text-cream/70">
                Our team is happy to help with product details, ingredients and orders.
              </p>
              <a
                href={`mailto:${siteConfig.email}`}
                className="mt-3 inline-flex min-h-11 flex-wrap items-center gap-2 break-all text-sm font-semibold text-lime"
              >
                {siteConfig.email}
                <ArrowRight className="size-4 shrink-0" aria-hidden="true" />
              </a>
              <Link
                href="/contact"
                className="mt-4 flex min-h-11 items-center justify-center rounded-full bg-lime px-5 py-3 text-xs font-bold uppercase tracking-[0.08em] text-forest transition hover:bg-lime-soft"
              >
                Contact support
              </Link>
            </div>
            <div className="mt-3 rounded-3xl border border-line bg-white p-5 sm:p-6">
              <p className="text-xs font-bold uppercase tracking-[0.08em] text-muted">
                Helpful links
              </p>
              <ul className="mt-2 text-sm text-forest">
                {[
                  { label: "Shipping policy", href: "/shipping" },
                  { label: "Returns & refunds", href: "/returns" },
                  { label: "Track your order", href: "/track-order" },
                  { label: "Quality & transparency", href: "/quality" },
                  { label: "Our story", href: "/about" },
                ].map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="flex min-h-11 items-center justify-between gap-3 rounded-lg py-2 hover:text-moss"
                    >
                      <span>{link.label}</span>
                      <ArrowRight className="size-3.5 shrink-0 text-muted" aria-hidden="true" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
