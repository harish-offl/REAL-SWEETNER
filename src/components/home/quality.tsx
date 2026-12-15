import Link from "next/link";
import { ArrowUpRight, FileText, Lock } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { Container, DemoNote, SectionHeading } from "@/components/ui/ui";
import { Icon } from "@/components/ui/icon";
import { certifications, qualityCards } from "@/lib/data/content";

export function Quality({ showCertificates = true }: { showCertificates?: boolean }) {
  return (
    <section className="bg-sage py-16 sm:py-24">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="Quality & transparency"
            title="Quality You Can Trust"
            description="At Real Sweetner, quality and transparency are essential to the products we create."
            align="center"
          />
        </Reveal>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {qualityCards.map((card, index) => (
            <Reveal key={card.title} delay={Math.min(index * 0.05, 0.2)}>
              <article className="h-full rounded-3xl border border-white/70 bg-white/85 p-6 transition duration-300 hover:-translate-y-1 hover:border-champagne/60 hover:bg-white hover:shadow-card">
                <span className="grid size-11 place-items-center rounded-2xl bg-white text-forest-light">
                  <Icon name={card.icon} className="size-5" />
                </span>
                <h3 className="mt-4 font-display text-lg text-forest">
                  {card.title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-muted">{card.description}</p>
              </article>
            </Reveal>
          ))}
        </div>

        {showCertificates ? (
          <div className="mt-14">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <Reveal>
                <h3 className="font-display text-2xl text-forest sm:text-3xl">
                  Certificate Gallery
                </h3>
                <p className="mt-1.5 max-w-xl text-sm leading-6 text-muted">
                  We publish only documentation that has been issued and verified.
                </p>
              </Reveal>
              <Reveal delay={0.08}>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-forest underline-offset-4 hover:underline"
                >
                  Request a document <ArrowUpRight className="size-3.5" aria-hidden="true" />
                </Link>
              </Reveal>
            </div>

            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {certifications.map((certificate, index) => (
                <Reveal key={certificate.id} delay={Math.min(index * 0.05, 0.2)}>
                  <article className="flex h-full flex-col rounded-3xl border border-line bg-white p-5">
                    <div className="flex aspect-[4/3] items-center justify-center rounded-2xl border border-dashed border-sand bg-cream">
                      <span className="flex flex-col items-center gap-2 text-muted">
                        <FileText className="size-7" aria-hidden="true" />
                        <span className="text-[9px] font-bold uppercase tracking-[0.16em]">
                          Document pending
                        </span>
                      </span>
                    </div>
                    <h4 className="mt-4 text-sm font-semibold text-forest">
                      {certificate.title}
                    </h4>
                    <p className="mt-1 text-[11px] text-muted">
                      {certificate.authority}
                    </p>
                    <p className="mt-0.5 text-[11px] text-muted">
                      {certificate.product}
                    </p>
                    <span className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-sage px-2.5 py-1 text-[9px] font-bold uppercase tracking-[0.12em] text-forest">
                      <Lock className="size-3" aria-hidden="true" /> Awaiting publication
                    </span>
                  </article>
                </Reveal>
              ))}
            </div>

            <div className="mt-5">
              <DemoNote>
                No certificates, laboratory reports or certifications are displayed
                until they have been supplied and verified by the Real Sweetner team.
                Add real documents in the admin dashboard before launch.
              </DemoNote>
            </div>
          </div>
        ) : null}
      </Container>
    </section>
  );
}
