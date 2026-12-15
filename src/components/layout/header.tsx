"use client";

import { useEffect, useState } from "react";
import { ChevronDown, Globe2, Heart, Menu, Phone, Search, ShoppingBag, UserRound } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Logo } from "@/components/logo";
import { Button, Container } from "@/components/ui/ui";
import { useStore } from "@/components/providers/store";
import { announcements, mainNav, siteConfig } from "@/lib/site";

function AnnouncementBar() {
  const items = [...announcements, ...announcements];
  return (
    <div className="relative overflow-hidden bg-forest text-ivory">
      <div className="flex w-max animate-marquee items-center motion-reduce:animate-none">
        {items.map((item, index) => (
          <span
            key={`${item}-${index}`}
            className="flex items-center gap-4 whitespace-nowrap px-6 py-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-ivory/80 sm:text-[11px]"
          >
            <span aria-hidden="true" className="size-1 rounded-full bg-champagne" />
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}

function IconButton({
  label,
  onClick,
  href,
  children,
  count,
}: {
  label: string;
  onClick?: () => void;
  href?: string;
  children: React.ReactNode;
  count?: number;
}) {
  const classes =
    "relative grid size-10 place-items-center rounded-full text-forest transition hover:bg-forest/8 sm:size-11";
  const content = (
    <>
      {children}
      {typeof count === "number" && count > 0 ? (
        <span className="absolute -right-0.5 -top-0.5 grid size-[18px] place-items-center rounded-full bg-forest text-[10px] font-bold text-white ring-2 ring-cream">
          {count > 99 ? "99+" : count}
        </span>
      ) : null}
    </>
  );
  if (href) {
    return (
      <Link href={href} aria-label={label} className={classes}>
        {content}
      </Link>
    );
  }
  return (
    <button type="button" aria-label={label} onClick={onClick} className={classes}>
      {content}
    </button>
  );
}

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [languageOpen, setLanguageOpen] = useState(false);
  const [language, setLanguage] = useState("English");
  const { cartCount, wishlist, openSearch, openCart, openMenu } = useStore();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <AnnouncementBar />
      <header
        className={`sticky top-0 z-40 transition-all duration-300 ${
          scrolled
            ? "border-b border-line/80 bg-ivory/95 shadow-[0_10px_30px_-26px_rgba(23,61,43,0.45)] backdrop-blur-md"
            : "border-b border-transparent bg-ivory/80 backdrop-blur-sm"
        }`}
      >
        <Container className="flex h-16 items-center justify-between gap-4 sm:h-[72px]">
          <Logo />

          <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
            {mainNav.map((item) => {
              const active =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href.split("#")[0]) &&
                    item.href.split("#")[0] !== "/";
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`relative rounded-full px-4 py-2 text-[13px] font-semibold tracking-[0.02em] transition duration-300 ${
                    active ? "text-forest" : "text-ink/70 hover:text-forest-light"
                  }`}
                >
                  {item.label}
                  {active ? (
                    <span className="absolute inset-x-4 -bottom-0.5 h-0.5 rounded-full bg-champagne" />
                  ) : null}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-0.5 sm:gap-1">
            <a
              href={`tel:${siteConfig.phone.replace(/\s/g, "")}`}
              aria-label={`Call ${siteConfig.phone}`}
              className="mr-0.5 hidden min-h-11 items-center gap-2 rounded-full px-2 text-sm font-semibold text-forest transition hover:bg-sage/60 md:flex lg:mr-1 lg:px-3"
            >
              <Phone className="size-4 text-champagne" strokeWidth={1.8} aria-hidden="true" />
              <span>{siteConfig.phone}</span>
            </a>
            <div className="relative mr-0 sm:mr-1">
              <button
                type="button"
                aria-haspopup="listbox"
                aria-expanded={languageOpen}
                aria-label={`Language: ${language}`}
                onClick={() => setLanguageOpen((open) => !open)}
                className="flex min-h-11 items-center gap-2 rounded-full border border-champagne bg-white/70 px-2.5 text-sm font-medium text-ink transition hover:bg-white sm:px-3.5 lg:gap-3 lg:px-4"
              >
                <Globe2 className="size-[18px] text-champagne" strokeWidth={1.8} aria-hidden="true" />
                <span className="hidden md:inline">{language}</span>
                <ChevronDown
                  className={`size-4 text-champagne transition-transform ${languageOpen ? "rotate-180" : ""}`}
                  aria-hidden="true"
                />
              </button>
              {languageOpen ? (
                <div
                  role="listbox"
                  aria-label="Choose language"
                  className="absolute right-0 top-[calc(100%+0.5rem)] z-50 w-48 overflow-hidden border border-line bg-white py-1 shadow-lift"
                >
                  {["English", "Hindi", "Kannada", "Malayalam", "Tamil", "Telugu"].map((item) => (
                    <button
                      key={item}
                      type="button"
                      role="option"
                      aria-selected={language === item}
                      onClick={() => {
                        setLanguage(item);
                        setLanguageOpen(false);
                      }}
                      className={`flex min-h-11 w-full items-center px-5 text-left text-sm transition hover:bg-sage/60 ${
                        language === item ? "bg-forest text-white" : "text-ink/80"
                      }`}
                    >
                      {item}
                    </button>
                  ))}
                </div>
              ) : null}
            </div>
            <div className="mr-2 hidden xl:block">
              <Button href="/shop" size="sm">
                Shop Now
              </Button>
            </div>
            <IconButton label="Search products" onClick={openSearch}>
              <Search className="size-[19px]" strokeWidth={1.8} aria-hidden="true" />
            </IconButton>
            <span className="hidden sm:contents">
              <IconButton label="Wishlist" href="/wishlist" count={wishlist.length}>
                <Heart className="size-[19px]" strokeWidth={1.8} aria-hidden="true" />
              </IconButton>
              <IconButton label="My account" href="/account">
                <UserRound className="size-[19px]" strokeWidth={1.8} aria-hidden="true" />
              </IconButton>
            </span>
            <IconButton label="Open shopping bag" onClick={openCart} count={cartCount}>
              <ShoppingBag className="size-[19px]" strokeWidth={1.8} aria-hidden="true" />
            </IconButton>
            <button
              type="button"
              onClick={openMenu}
              aria-label="Open menu"
              className="grid size-10 place-items-center rounded-full text-forest transition hover:bg-forest/8 lg:hidden"
            >
              <Menu className="size-5" strokeWidth={1.8} aria-hidden="true" />
            </button>
          </div>
        </Container>
      </header>
    </>
  );
}
