"use client";

import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  Heart,
  LayoutDashboard,
  LogIn,
  Mail,
  Search,
  ShoppingBag,
  Truck,
  X,
} from "lucide-react";
import { useEffect } from "react";
import { useStore } from "@/components/providers/store";
import { useBodyLock } from "@/lib/use-body-lock";
import { mainNav, footerNav, siteConfig } from "@/config/site";

export function MobileMenu() {
  const { menuOpen, closeMenu, wishlist, cartCount, openSearch } = useStore();
  const reduceMotion = useReducedMotion();
  useBodyLock(menuOpen);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeMenu();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen, closeMenu]);

  return (
    <AnimatePresence>
      {menuOpen ? (
        <motion.div
          className="fixed inset-0 z-[80] lg:hidden"
          initial={reduceMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <button
            type="button"
            aria-label="Close menu"
            onClick={closeMenu}
            className="absolute inset-0 bg-forest-dark/45 backdrop-blur-[2px]"
          />
          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            initial={reduceMotion ? false : { x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "tween", duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
            className="absolute right-0 top-0 flex h-full w-[calc(100%-1rem)] max-w-sm flex-col bg-cream shadow-2xl sm:w-[86%]"
          >
            <div className="flex items-center justify-between border-b border-line px-5 py-4">
              <button
                type="button"
                onClick={closeMenu}
                aria-label="Close menu"
                className="grid size-11 place-items-center rounded-full text-forest transition hover:bg-forest/8"
              >
                <X className="size-5" aria-hidden="true" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-5 py-5">
              <button
                type="button"
                onClick={() => {
                  closeMenu();
                  openSearch();
                }}
                className="flex min-h-11 w-full items-center gap-3 rounded-2xl border border-line bg-white px-4 py-3 text-sm text-muted"
              >
                <Search className="size-4" aria-hidden="true" />
                Search products
              </button>

              <nav aria-label="Mobile primary" className="mt-5">
                <ul className="grid">
                  {mainNav.map((item, index) => (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        onClick={closeMenu}
                        className="flex min-h-11 items-center justify-between border-b border-line/70 py-3 font-display text-xl text-forest"
                      >
                        {item.label}
                        <span className="font-sans text-xs font-bold tracking-[0.12em] text-muted">
                          0{index + 1}
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>

              <div className="mt-5 grid grid-cols-2 gap-2">
                <Link
                  href="/wishlist"
                  onClick={closeMenu}
                  className="flex min-h-11 items-center gap-2 rounded-xl bg-sage px-3 py-2.5 text-xs font-semibold text-forest"
                >
                  <Heart className="size-4 shrink-0" aria-hidden="true" /> Wishlist ({wishlist.length})
                </Link>
                <Link
                  href="/cart"
                  onClick={closeMenu}
                  className="flex min-h-11 items-center gap-2 rounded-xl bg-sage px-3 py-2.5 text-xs font-semibold text-forest"
                >
                  <ShoppingBag className="size-4 shrink-0" aria-hidden="true" /> Bag ({cartCount})
                </Link>
                <Link
                  href="/account"
                  onClick={closeMenu}
                  className="flex min-h-11 items-center gap-2 rounded-xl bg-sage px-3 py-2.5 text-xs font-semibold text-forest"
                >
                  <LogIn className="size-4 shrink-0" aria-hidden="true" /> Account
                </Link>
                <Link
                  href="/track-order"
                  onClick={closeMenu}
                  className="flex min-h-11 items-center gap-2 rounded-xl bg-sage px-3 py-2.5 text-xs font-semibold text-forest"
                >
                  <Truck className="size-4 shrink-0" aria-hidden="true" /> Track order
                </Link>
                <Link
                  href="/admin"
                  onClick={closeMenu}
                  className="flex min-h-11 items-center gap-2 rounded-xl bg-sage px-3 py-2.5 text-xs font-semibold text-forest"
                >
                  <LayoutDashboard className="size-4 shrink-0" aria-hidden="true" /> Admin panel
                </Link>
              </div>

              <div className="mt-6">
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-muted">
                  Support
                </p>
                <ul className="mt-2 grid gap-0.5">
                  {footerNav.support.slice(0, 4).map((item) => (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        onClick={closeMenu}
                        className="flex min-h-11 items-center justify-between rounded-lg py-2 text-sm text-ink/75 hover:text-forest"
                      >
                        {item.label}
                        <ArrowRight className="size-3.5 text-muted" aria-hidden="true" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="border-t border-line px-5 py-4">
              <a
                href={`mailto:${siteConfig.email}`}
                className="flex min-h-11 items-center gap-2 break-all text-xs font-semibold text-forest"
              >
                <Mail className="size-4 shrink-0" aria-hidden="true" /> {siteConfig.email}
              </a>
              <div className="mt-1 flex flex-wrap gap-x-4 text-[11px] font-semibold uppercase tracking-[0.12em] text-muted">
                <a
                  href={siteConfig.socials.instagram}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-11 items-center"
                >
                  Instagram
                </a>
                <a
                  href={siteConfig.socials.facebook}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-11 items-center"
                >
                  Facebook
                </a>
                <a
                  href={siteConfig.socials.youtube}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-11 items-center"
                >
                  YouTube
                </a>
              </div>
            </div>
          </motion.aside>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
