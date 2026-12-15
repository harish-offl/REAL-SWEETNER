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
        className="pointer-events-none absolute -right-32 -top-24 size-[30rem] rounded-full bg-[radial-gradient(circle_at_center,#DDE7D8_0%,transparent_70%)]"
      />
      <Container className="relative py-12 sm:py-16">
        {breadcrumbs.length > 0 ? (
          <nav aria-label="Breadcrumb" className="mb-5">
            <ol className="flex flex-wrap items-center gap-1.5 text-[11px] text-muted">
              <li>
                <Link href="/" className="transition hover:text-forest-light">
                  Home
                </Link>
              </li>
              {breadcrumbs.map((crumb) => (
                <li key={crumb.label} className="flex items-center gap-1.5">
                  <ChevronRight className="size-3" aria-hidden="true" />
                  {crumb.href ? (
                    <Link href={crumb.href} className="transition hover:text-forest-light">
                      {crumb.label}
                    </Link>
                  ) : (
                    <span aria-current="page" className="text-forest">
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
          <h1 className="mt-3 max-w-3xl font-display text-[clamp(2.1rem,4.6vw,3.8rem)] leading-[1.02] tracking-[-0.025em] text-forest text-balance">
            {title}
          </h1>
          {description ? (
            <p className="mt-4 max-w-2xl text-[15px] leading-7 text-muted">{description}</p>
          ) : null}
        </Reveal>
      </Container>
    </section>
  );
}
