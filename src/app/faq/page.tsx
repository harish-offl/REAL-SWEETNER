import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHero } from "@/components/layout/page-hero";
import { FaqBrowser } from "@/components/faq-browser";
import { Reveal } from "@/components/reveal";
import { Container } from "@/components/ui/ui";
import { siteConfig } from "@/lib/site";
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
      <section className="py-12 sm:py-16">
        <Container className="grid gap-10 lg:grid-cols-[1.25fr_0.75fr] lg:gap-14">
          {faqs.length > 0 ? (
            <FaqBrowser items={faqs} />
          ) : (
            <div className="rounded-3xl border border-dashed border-sand bg-white p-8 text-sm leading-7 text-muted">
              Published answers will appear here as they are approved. For anything
              else, please contact our support team.
            </div>
          )}
          <Reveal delay={0.1} className="lg:sticky lg:top-24 lg:self-start">
            <div className="rounded-3xl bg-forest p-6 text-cream">
              <h2 className="font-display text-xl font-semibold">Still have a question?</h2>
              <p className="mt-2 text-sm leading-6 text-cream/70">
                Our team is happy to help with product details, ingredients and orders.
              </p>
              <a
                href={`mailto:${siteConfig.email}`}
                className="mt-4 flex items-center gap-2 text-sm font-semibold text-lime"
              >
                {siteConfig.email}
                <ArrowRight className="size-4" aria-hidden="true" />
              </a>
              <Link
                href="/contact"
                className="mt-5 inline-flex items-center justify-center rounded-full bg-lime px-5 py-3 text-[10px] font-bold uppercase tracking-[0.14em] text-forest transition hover:bg-lime-soft"
              >
                Contact support
              </Link>
            </div>
            <div className="mt-3 rounded-3xl border border-line bg-white p-6">
              <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-muted">
                Helpful links
              </p>
              <ul className="mt-3 grid gap-2 text-sm text-forest">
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
                      className="flex items-center justify-between rounded-lg py-1.5 hover:text-moss"
                    >
                      {link.label}
                      <ArrowRight className="size-3.5 text-muted" aria-hidden="true" />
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
