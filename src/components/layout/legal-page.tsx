import { Container, Eyebrow } from "@/components/ui/ui";
import { PageHero } from "@/components/layout/page-hero";
import { Reveal } from "@/components/reveal";
import { slugify } from "@/lib/format";

export type LegalSection = {
  heading: string;
  paragraphs?: string[];
  items?: string[];
};

export function LegalPage({
  title,
  description,
  updated,
  sections,
}: {
  title: string;
  description: string;
  updated: string;
  sections: LegalSection[];
}) {
  return (
    <>
      <PageHero eyebrow="Legal" title={title} description={description} breadcrumbs={[{ label: title }]} />
      <section className="py-12 sm:py-16">
        <Container className="grid gap-10 lg:grid-cols-[240px_1fr] lg:gap-14">
          <aside className="lg:sticky lg:top-24 lg:self-start">
            <div className="rounded-2xl border border-line bg-white p-5">
              <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-muted">
                Last updated
              </p>
              <p className="mt-1 text-sm font-semibold text-forest">{updated}</p>
              <nav aria-label="On this page" className="mt-4 grid gap-1.5">
                {sections.map((section) => (
                  <a
                    key={section.heading}
                    href={`#${slugify(section.heading)}`}
                    className="text-[12px] text-muted transition hover:text-forest"
                  >
                    {section.heading}
                  </a>
                ))}
              </nav>
            </div>
          </aside>

          <article className="max-w-3xl">
            <Reveal>
              {sections.map((section) => (
                <div
                  key={section.heading}
                  id={slugify(section.heading)}
                  className="scroll-mt-24 border-b border-line py-7 first:pt-0 last:border-0"
                >
                  <h2 className="font-display text-2xl font-semibold text-forest">
                    {section.heading}
                  </h2>
                  {section.paragraphs?.map((paragraph) => (
                    <p key={paragraph} className="mt-3 text-sm leading-7 text-muted">
                      {paragraph}
                    </p>
                  ))}
                  {section.items ? (
                    <ul className="mt-3 grid gap-2">
                      {section.items.map((item) => (
                        <li
                          key={item}
                          className="flex gap-2.5 text-sm leading-7 text-muted"
                        >
                          <span
                            aria-hidden="true"
                            className="mt-2.5 size-1.5 shrink-0 rounded-full bg-lime"
                          />
                          {item}
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </div>
              ))}
            </Reveal>
            <div className="mt-8 rounded-2xl bg-sage/50 p-5">
              <Eyebrow>Questions?</Eyebrow>
              <p className="mt-2 text-sm leading-6 text-ink/75">
                If anything here is unclear, contact us at{" "}
                <a href="mailto:hello@realsweetner.com" className="font-semibold text-forest underline underline-offset-4">
                  hello@realsweetner.com
                </a>{" "}
                and we&apos;ll be happy to help.
              </p>
            </div>
          </article>
        </Container>
      </section>
    </>
  );
}
