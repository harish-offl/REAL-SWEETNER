"use client";

import { useEffect, useState } from "react";
import { Heart, Menu, Package, ShoppingBag, Sliders, UserRound } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import PillNav from "@/components/ui/pill-nav";
import { Container } from "@/components/ui/ui";
import { Logo } from "@/components/logo";
import { useStore } from "@/components/providers/store";
import { announcements, mainNav } from "@/config/site";

function AnnouncementBar() {
  const items = [...announcements, ...announcements];
  return (
    <div className="relative overflow-hidden bg-forest text-ivory">
      <div className="flex w-max animate-marquee items-center motion-reduce:animate-none">
        {items.map((item, index) => (
          <span
            key={`${item}-${index}`}
            className="flex items-center gap-3 whitespace-nowrap px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-ivory/85 sm:px-6 sm:text-xs"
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
    "relative grid size-11 shrink-0 place-items-center rounded-full text-forest transition hover:bg-forest/8 lg:size-10 xl:size-11";
  const content = (
    <>
      {children}
      {typeof count === "number" && count > 0 ? (
        <span className="absolute -right-0.5 -top-0.5 grid size-5 place-items-center rounded-full bg-forest text-[11px] font-bold leading-none text-white ring-2 ring-cream">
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
  const { cartCount, wishlist, openCart, openMenu } = useStore();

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
        className={`sticky top-0 z-40 transition-all duration-500 ${
          scrolled
            ? "border-b border-line/90 bg-ivory/90 shadow-[0_20px_40px_-24px_rgba(23,61,43,0.35)] backdrop-blur-[18px] -webkit-backdrop-blur-[18px]"
            : "border-b border-transparent bg-transparent backdrop-blur-none"
        }`}
      >
        <Container
          className={`flex min-h-[72px] items-center justify-between gap-4 lg:min-h-[88px] lg:gap-1.5 xl:gap-4 relative ${scrolled ? "border-b border-champagne/25" : "border-b border-transparent"}`}
        >
          <Logo priority className="relative z-10 h-12 sm:h-14 lg:h-12 xl:h-14" />

          <div className="hidden flex-1 justify-center lg:flex">
            <PillNav
              logo={undefined}
              items={mainNav.map((item) => ({ ...item }))}
              activeHref={pathname}
              theme="light"
              layout="joined"
              itemStyle="pill"
              hoverEffect="fill"
              indicator="dot"
              surface="glass"
              size="md"
              style={{ "--pn-x": "clamp(11px, calc(1.953125vw - 9px), 16px)" }}
              highlightColor="#C8A96A"
              highlightTextColor="#173D2B"
              ariaLabel="Primary"
              intro={false}
              collapse="never"
              onItemClick={undefined}
              onMenuToggle={undefined}
              barColor={undefined}
              textColor={undefined}
            />
          </div>

          <div className="flex items-center gap-x-1 sm:gap-x-1.5 lg:gap-x-1 xl:gap-x-2">
            <span className="hidden sm:contents">
              <IconButton label="Wishlist" href="/wishlist" count={wishlist.length}>
                <Heart className="size-[19px]" strokeWidth={1.8} aria-hidden="true" />
              </IconButton>
              <IconButton label="Track order" href="/track-order">
                <Package className="size-[19px]" strokeWidth={1.8} aria-hidden="true" />
              </IconButton>
              <IconButton label="Admin dashboard" href="/admin">
                <Sliders className="size-[19px]" strokeWidth={1.8} aria-hidden="true" />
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
              className="grid size-11 shrink-0 place-items-center rounded-full text-forest transition hover:bg-forest/8 lg:hidden"
            >
              <Menu className="size-5" strokeWidth={1.8} aria-hidden="true" />
            </button>
          </div>
        </Container>
      </header>
    </>
  );
}
