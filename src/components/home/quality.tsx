import Link from "next/link";
import { ArrowUpRight, FileText } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { Container, SectionHeading } from "@/components/ui/ui";
import { Icon } from "@/components/ui/icon";
import { qualityCards } from "@/lib/data/content";
import { formatDate } from "@/lib/format";
import { getPublicCompliance } from "@/lib/server/public-data";

export function Quality({ showCertificates = true }: { showCertificates?: boolean }) {
  const { licence, certifications } = getPublicCompliance();

  return (
    <section className="section-space bg-sage">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="Quality & transparency"
            title="Quality You Can Trust"
            description="At Real Sweetener, quality and transparency guide how we share product details and documentation."
            align="center"
          />
        </Reveal>

        <div className="mt-8 grid gap-4 sm:mt-10 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4">
          {qualityCards.map((card, index) => (
            <Reveal
              key={card.title}
              delay={Math.min(index * 0.05, 0.2)}
              className="h-full"
            >
              <article className="h-full rounded-3xl border border-white/70 bg-white/85 p-5 transition duration-300 hover:-translate-y-1 hover:border-champagne/60 hover:bg-white hover:shadow-card sm:p-6">
                <span className="grid size-11 place-items-center rounded-2xl bg-white text-forest-light">
                  <Icon name={card.icon} className="size-5" />
                </span>
                <h3 className="mt-4 font-display text-card-title text-forest">
                  {card.title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-muted">{card.description}</p>
              </article>
            </Reveal>
          ))}
        </div>

        {showCertificates ? (
          <div className="mt-10 sm:mt-12">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <Reveal>
                <h3 className="font-display text-2xl text-forest sm:text-3xl">
                  Licence &amp; Documentation
                </h3>
                <p className="mt-1.5 max-w-xl text-sm leading-6 text-muted">
                  We publish only documentation that has been issued and verified.
                  Nothing is displayed until it has been confirmed.
                </p>
              </Reveal>
              <Reveal delay={0.08}>
                <Link
                  href="/quality"
                  className="inline-flex min-h-11 items-center gap-1.5 text-xs font-bold uppercase tracking-[0.1em] text-forest underline-offset-4 hover:underline"
                >
                  Full quality &amp; transparency{" "}
                  <ArrowUpRight className="size-3.5" aria-hidden="true" />
                </Link>
              </Reveal>
            </div>

            {licence ? (
              <div className="mt-5 rounded-3xl border border-line bg-white p-5 sm:mt-6 sm:p-6">
                <h4 className="font-display text-lg font-semibold text-forest">
                  FSSAI Licence
                </h4>
                <dl className="mt-3 grid gap-2 sm:grid-cols-2 sm:gap-x-8">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-3 border-b border-line pb-2 text-sm">
                    <dt className="shrink-0 text-muted">Licence number</dt>
                    <dd className="font-semibold text-forest break-words text-right">
                      {licence.licenceNumber}
                    </dd>
                  </div>
                  <div className="flex flex-wrap items-baseline justify-between gap-x-3 border-b border-line pb-2 text-sm">
                    <dt className="shrink-0 text-muted">Licence holder</dt>
                    <dd className="font-semibold text-forest break-words text-right">
                      {licence.licenceHolder}
                    </dd>
                  </div>
                  <div className="flex flex-wrap items-baseline justify-between gap-x-3 border-b border-line pb-2 text-sm">
                    <dt className="shrink-0 text-muted">Category</dt>
                    <dd className="font-semibold text-forest break-words text-right">
                      {licence.licenceCategory}
                    </dd>
                  </div>
                  {licence.validityTo ? (
                    <div className="flex flex-wrap items-baseline justify-between gap-x-3 border-b border-line pb-2 text-sm">
                      <dt className="shrink-0 text-muted">Valid to</dt>
                      <dd className="font-semibold text-forest">
                        {formatDate(licence.validityTo)}
                      </dd>
                    </div>
                  ) : null}
                </dl>
                {licence.documentUrl ? (
                  <a
                    href={`/api/documents/${encodeURIComponent(licence.documentUrl)}`}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-4 inline-flex min-h-11 items-center gap-1.5 rounded-full bg-forest px-5 py-2.5 text-xs font-bold uppercase tracking-[0.08em] text-white"
                  >
                    <FileText className="size-4" aria-hidden="true" /> View licence
                    document
                  </a>
                ) : null}
              </div>
            ) : null}

            {certifications.length > 0 ? (
              <div className="mt-6 grid gap-4 sm:mt-8 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4">
                {certifications.map((certificate, index) => (
                  <Reveal
                    key={certificate.id}
                    delay={Math.min(index * 0.05, 0.2)}
                    className="h-full"
                  >
                    <article className="flex h-full flex-col rounded-3xl border border-line bg-white p-5">
                      <div className="flex aspect-[4/3] items-center justify-center rounded-2xl border border-dashed border-sand bg-cream">
                        <span className="flex flex-col items-center gap-2 text-muted">
                          <FileText className="size-7" aria-hidden="true" />
                          <span className="text-[11px] font-bold uppercase tracking-[0.1em]">
                            Verified document
                          </span>
                        </span>
                      </div>
                      <h4 className="mt-4 text-base font-semibold leading-snug text-forest">
                        {certificate.title}
                      </h4>
                      {certificate.authority ? (
                        <p className="mt-1 text-xs leading-5 text-muted">
                          {certificate.authority}
                        </p>
                      ) : null}
                      {certificate.product ? (
                        <p className="mt-0.5 text-xs leading-5 text-muted">
                          {certificate.product}
                        </p>
                      ) : null}
                      {certificate.expiryDate ? (
                        <p className="mt-1 text-xs leading-5 text-muted">
                          Valid to {formatDate(certificate.expiryDate)}
                        </p>
                      ) : null}
                      {certificate.documentUrl ? (
                        <a
                          href={`/api/documents/${encodeURIComponent(certificate.documentUrl)}`}
                          target="_blank"
                          rel="noreferrer"
                          className="mt-3 inline-flex min-h-11 items-center gap-1.5 self-start text-xs font-bold uppercase tracking-[0.08em] text-forest underline underline-offset-4"
                        >
                          View document
                        </a>
                      ) : null}
                    </article>
                  </Reveal>
                ))}
              </div>
            ) : null}

            {!licence && certifications.length === 0 ? (
              <div className="mt-5 rounded-3xl border border-dashed border-forest/20 bg-white/80 p-5 sm:mt-6 sm:p-6">
                <p className="text-sm leading-7 text-muted">
                  Verified licence and certification documents have not been
                  published yet. Until they are confirmed, no licence number or
                  certification claim is shown on this site. For product
                  information, always refer to the pack label or contact our team.
                </p>
              </div>
            ) : null}
          </div>
        ) : null}
      </Container>
    </section>
  );
}
