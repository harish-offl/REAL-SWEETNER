"use client";

import { useEffect, useState } from "react";
import { Heart, Menu, Search, ShoppingBag, UserRound } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Logo } from "@/components/logo";
import { Container } from "@/components/ui/ui";
import { useStore } from "@/components/providers/store";
import { announcements, mainNav } from "@/lib/site";

function AnnouncementBar() {
  const items = [...announcements, ...announcements];
  return (
    <div className="relative overflow-hidden bg-forest-dark text-cream">
      <div className="flex w-max animate-marquee items-center motion-reduce:animate-none">
        {items.map((item, index) => (
          <span
            key={`${item}-${index}`}
            className="flex items-center gap-4 whitespace-nowrap px-6 py-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-cream/85 sm:text-[11px]"
          >
            <span aria-hidden="true" className="size-1 rounded-full bg-lime" />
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
            ? "border-b border-line/80 bg-cream/92 shadow-[0_10px_30px_-24px_rgba(24,61,43,0.5)] backdrop-blur-md"
            : "border-b border-transparent bg-cream/70 backdrop-blur-sm"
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
                  className={`relative rounded-full px-4 py-2 text-[12px] font-semibold tracking-[0.02em] transition ${
                    active ? "text-forest" : "text-ink/70 hover:text-forest"
                  }`}
                >
                  {item.label}
                  {active ? (
                    <span className="absolute inset-x-4 -bottom-0.5 h-0.5 rounded-full bg-lime" />
                  ) : null}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-0.5 sm:gap-1">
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
