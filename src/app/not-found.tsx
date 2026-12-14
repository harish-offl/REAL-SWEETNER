import type { Metadata } from "next";
import { ArrowUpRight, Leaf } from "lucide-react";
import Link from "next/link";
import { Container } from "@/components/ui/ui";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: false },
};

const links = [
  { label: "Shop all products", href: "/shop" },
  { label: "Explore recipes", href: "/recipes" },
  { label: "Read our story", href: "/about" },
  { label: "Get in touch", href: "/contact" },
];

export default function NotFound() {
  return (
    <section className="py-20 sm:py-28">
      <Container className="text-center">
        <span className="mx-auto grid size-20 place-items-center rounded-full bg-forest text-lime">
          <Leaf className="size-9" strokeWidth={1.4} aria-hidden="true" />
        </span>
        <p className="mt-6 text-[11px] font-bold uppercase tracking-[0.2em] text-muted">
          404
        </p>
        <h1 className="mt-2 font-display text-4xl font-semibold text-forest sm:text-5xl">
          This page took a coffee break
        </h1>
        <p className="mx-auto mt-3 max-w-md text-sm leading-7 text-muted">
          We couldn&apos;t find the page you were looking for. It may have moved, or the
          link might be out of date.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link
            href="/"
            className="inline-flex items-center justify-center rounded-full bg-forest px-6 py-3.5 text-[11px] font-bold uppercase tracking-[0.14em] text-white transition hover:bg-forest-dark"
          >
            Back to home
          </Link>
          <Link
            href="/shop"
            className="inline-flex items-center justify-center rounded-full border border-forest/20 px-6 py-3.5 text-[11px] font-bold uppercase tracking-[0.14em] text-forest transition hover:bg-forest/5"
          >
            Browse the shop
          </Link>
        </div>
        <ul className="mx-auto mt-10 flex max-w-xl flex-wrap justify-center gap-x-6 gap-y-2">
          {links.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className="inline-flex items-center gap-1 text-sm font-semibold text-forest underline-offset-4 hover:underline"
              >
                {link.label}
                <ArrowUpRight className="size-3.5" aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}

