import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { Container } from "@/components/ui/ui";
import { LogoTile } from "@/components/logo";
import { NewsletterForm } from "@/components/layout/newsletter-form";
import { footerNav, siteConfig } from "@/lib/site";

function InstagramGlyph({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" className={className} aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

function FacebookGlyph({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M13.5 21v-7h2.4l.4-3h-2.8V9.1c0-.9.3-1.5 1.6-1.5h1.3V5c-.2 0-1-.1-1.9-.1-2 0-3.4 1.2-3.4 3.5V11H8.5v3h2.6v7h2.4Z" />
    </svg>
  );
}

function YoutubeGlyph({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" className={className} aria-hidden="true">
      <rect x="2.5" y="5.5" width="19" height="13" rx="4" />
      <path d="M10 9.2v5.6l5-2.8-5-2.8Z" fill="currentColor" stroke="none" />
    </svg>
  );
}

const socials = [
  { label: "Instagram", href: siteConfig.socials.instagram, Icon: InstagramGlyph },
  { label: "Facebook", href: siteConfig.socials.facebook, Icon: FacebookGlyph },
  { label: "YouTube", href: siteConfig.socials.youtube, Icon: YoutubeGlyph },
];

const columns = [
  { title: "Explore", links: footerNav.explore },
  { title: "Customer Support", links: footerNav.support },
  { title: "Legal", links: footerNav.legal },
];

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-forest text-ivory">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 size-72 rounded-full bg-forest-light/30 blur-3xl"
      />
        <Container className="section-space-sm relative">
          <div className="grid gap-10 lg:grid-cols-[1.4fr_2fr] lg:gap-14">
            <div>
              <LogoTile className="size-28 sm:size-32" />

              <p className="mt-5 max-w-sm text-sm leading-7 text-sage/90">
              Drops, powder and sachets for tea, coffee, breakfast and baking —
              with clear product information shared as it is verified.
            </p>

            <div className="mt-6">
              <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-champagne">
                Join the sweetness list
              </p>
              <p className="mt-1.5 text-xs leading-5 text-sage/75">
                New products, recipes and store updates.
              </p>
              <div className="mt-3 max-w-sm">
                <NewsletterForm />
              </div>
            </div>

            <div className="mt-5 flex gap-2.5">
              {socials.map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  className="grid size-11 place-items-center rounded-full border border-champagne/25 text-sage transition hover:border-champagne/60 hover:text-champagne"
                >
                  <Icon className="size-4" />
                </a>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-x-5 gap-y-8 sm:grid-cols-3 sm:gap-x-6">
            {columns.map((column) => {
              const isLegal = column.title === "Legal";
              return (
                <nav
                  key={column.title}
                  aria-label={column.title}
                  className={isLegal ? "col-span-2 sm:col-span-1" : undefined}
                >
                  <h3 className="text-[11px] font-bold uppercase tracking-[0.14em] text-white sm:tracking-[0.2em]">
                    {column.title}
                  </h3>
                  <ul
                    className={`mt-2 grid gap-0.5 ${
                      isLegal ? "grid-cols-2 gap-x-4 sm:grid-cols-1" : ""
                    }`}
                  >
                    {column.links.map((link) => (
                      <li key={`${column.title}-${link.href}-${link.label}`}>
                        <Link
                          href={link.href}
                          className="inline-flex min-h-11 items-center py-1 text-sm leading-5 text-sage/90 transition hover:text-champagne"
                        >
                          {link.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </nav>
              );
            })}
          </div>
        </div>

        <div className="mt-8 grid gap-1 border-t border-champagne/20 pt-4 sm:grid-cols-2 sm:gap-3 lg:grid-cols-4">
          <a
            href={`mailto:${siteConfig.email}`}
            className="flex min-h-11 items-center gap-2.5 break-all text-sm text-sage/90 transition hover:text-champagne"
          >
            <Mail className="size-4 shrink-0 text-champagne" aria-hidden="true" />
            {siteConfig.email}
          </a>
          <a
            href={`tel:${siteConfig.phone.replace(/\s/g, "")}`}
            className="flex min-h-11 items-center gap-2.5 text-sm text-sage/90 transition hover:text-champagne"
          >
            <Phone className="size-4 shrink-0 text-champagne" aria-hidden="true" />
            {siteConfig.phone}
          </a>
          <p className="flex min-h-11 items-center gap-2.5 text-sm leading-5 text-sage/90">
            <MapPin className="size-4 shrink-0 text-champagne" aria-hidden="true" />
            {siteConfig.address.line2}, {siteConfig.address.country}
          </p>
          <a
            href={`https://wa.me/${siteConfig.whatsapp}`}
            target="_blank"
            rel="noreferrer"
            className="flex min-h-11 items-center gap-2.5 text-sm text-sage/90 transition hover:text-champagne"
          >
            <span className="grid size-4 shrink-0 place-items-center text-champagne" aria-hidden="true">
              <svg viewBox="0 0 24 24" className="size-4" fill="currentColor">
                <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm5.1 14.3c-.2.6-1.2 1.2-1.7 1.2-.4 0-1 .1-3.2-.9-2.6-1.2-4.2-4-4.3-4.2-.1-.2-1-1.4-1-2.6 0-1.2.6-1.8.9-2.1.2-.2.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.8 1.9c.1.2.1.4 0 .5l-.4.5c-.1.2-.3.3-.1.6.1.2.6 1 1.3 1.6.8.7 1.5 1 1.7 1.1.2.1.4.1.6-.1l.7-.9c.2-.2.3-.2.6-.1l1.8.9c.2.1.4.2.4.3.1.2.1.7-.1 1.2Z" />
              </svg>
            </span>
            WhatsApp
          </a>
        </div>

        <div className="mt-6 flex flex-col gap-4 border-t border-champagne/20 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-sage/70">
            © {new Date().getFullYear()} Real Sweetener. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs uppercase tracking-[0.1em] text-sage/65">
              Secure payments
            </span>
            {["UPI", "Visa", "Mastercard", "RuPay", "COD"].map((method) => (
              <span
                key={method}
                className="rounded-md border border-champagne/25 px-2 py-1 text-[11px] font-bold uppercase tracking-wide text-sage/80"
              >
                {method}
              </span>
            ))}
          </div>
        </div>
        <p className="mt-4 text-xs leading-5 text-sage/60">
          Product information is provided for general guidance only. Always refer
          to the pack label for the complete ingredient and nutrition statement.
        </p>
      </Container>
    </footer>
  );
}
