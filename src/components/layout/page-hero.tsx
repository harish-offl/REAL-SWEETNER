import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { Container, Eyebrow } from "@/components/ui/ui";
import { Reveal } from "@/components/reveal";

export function PageHero({
  eyebrow,
  title,
  description,
  breadcrumbs = [],
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  breadcrumbs?: { label: string; href?: string }[];
}) {
  return (
    <section className="relative overflow-hidden border-b border-line bg-ivory">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-20 -top-16 size-80 rounded-full bg-[radial-gradient(circle_at_center,#DDE7D8_0%,transparent_70%)] sm:-right-32 sm:-top-24 sm:size-[30rem]"
      />
      <Container className="relative py-9 sm:py-14 lg:py-16">
        {breadcrumbs.length > 0 ? (
          <nav aria-label="Breadcrumb" className="mb-3 sm:mb-5">
            <ol className="flex flex-wrap items-center gap-x-1 gap-y-0.5 text-xs text-muted">
              <li>
                <Link
                  href="/"
                  className="inline-flex min-h-11 items-center transition hover:text-forest-light"
                >
                  Home
                </Link>
              </li>
              {breadcrumbs.map((crumb) => (
                <li key={crumb.label} className="flex min-w-0 items-center gap-1">
                  <ChevronRight className="size-3 shrink-0" aria-hidden="true" />
                  {crumb.href ? (
                    <Link
                      href={crumb.href}
                      className="inline-flex min-h-11 items-center transition hover:text-forest-light"
                    >
                      {crumb.label}
                    </Link>
                  ) : (
                    <span aria-current="page" className="break-words py-2 text-forest">
                      {crumb.label}
                    </span>
                  )}
                </li>
              ))}
            </ol>
          </nav>
        ) : null}
        <Reveal>
          {eyebrow ? <Eyebrow>{eyebrow}</Eyebrow> : null}
          <h1 className="mt-3 max-w-3xl font-display text-[clamp(2rem,4.6vw,3.8rem)] leading-[1.04] tracking-[-0.025em] text-forest text-balance">
            {title}
          </h1>
          {description ? (
            <p className="mt-4 max-w-2xl text-lead text-muted">{description}</p>
          ) : null}
        </Reveal>
      </Container>
    </section>
  );
}
