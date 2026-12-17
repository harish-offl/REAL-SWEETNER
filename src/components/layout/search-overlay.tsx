"use client";

import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Search, X } from "lucide-react";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useStore } from "@/components/providers/store";
import { ProductVisual } from "@/components/ui/product-visual";
import { formatINR } from "@/lib/format";
import { products } from "@/lib/data/products";
import { useBodyLock } from "@/lib/use-body-lock";

const popular = ["Drops", "Powder", "Sachets", "Gift pack"];

export function SearchOverlay() {
  const { searchOpen, closeSearch } = useStore();
  const reduceMotion = useReducedMotion();
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  useBodyLock(searchOpen);

  const handleClose = useCallback(() => {
    setQuery("");
    closeSearch();
  }, [closeSearch]);

  useEffect(() => {
    if (!searchOpen) return;
    const timer = window.setTimeout(() => inputRef.current?.focus(), 120);
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") handleClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("keydown", onKey);
    };
  }, [searchOpen, handleClose]);

  const results = useMemo(() => {
    const term = query.trim().toLowerCase();
    if (!term) return [];
    return products.filter((product) =>
      `${product.name} ${product.category} ${product.tagline} ${product.format}`
        .toLowerCase()
        .includes(term),
    );
  }, [query]);

  return (
    <AnimatePresence>
      {searchOpen ? (
        <motion.div
          className="fixed inset-0 z-[80]"
          initial={reduceMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <button
            type="button"
            aria-label="Close search"
            onClick={handleClose}
            className="absolute inset-0 bg-forest-dark/45 backdrop-blur-[2px]"
          />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Search products"
            initial={reduceMotion ? false : { y: -24, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -24, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-x-0 top-0 max-h-[90vh] overflow-y-auto bg-cream shadow-2xl"
          >
            <div className="mx-auto w-full max-w-3xl px-5 py-5 sm:px-8 sm:py-8">
              <div className="flex items-center justify-between gap-3">
                <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-forest-light sm:tracking-[0.24em]">
                  Search Real Sweetener
                </p>
                <button
                  type="button"
                  onClick={handleClose}
                  aria-label="Close search"
                  className="grid size-11 shrink-0 place-items-center rounded-full text-forest transition hover:bg-forest/8"
                >
                  <X className="size-5" aria-hidden="true" />
                </button>
              </div>

              <div className="mt-3 flex items-center gap-3 border-b border-forest/20 pb-2">
                <Search className="size-5 shrink-0 text-forest" strokeWidth={1.8} aria-hidden="true" />
                <input
                  ref={inputRef}
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  type="search"
                  placeholder="Search drops, powders, recipes…"
                  aria-label="Search"
                  className="min-h-11 w-full min-w-0 bg-transparent py-2 font-display text-lg text-forest outline-none placeholder:text-muted/70 sm:text-2xl"
                />
              </div>

              {query.trim() === "" ? (
                <div className="mt-5">
                  <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-muted">
                    Popular searches
                  </p>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {popular.map((item) => (
                      <button
                        key={item}
                        type="button"
                        onClick={() => setQuery(item)}
                        className="inline-flex min-h-11 items-center rounded-full border border-line bg-white px-4 py-2 text-xs font-semibold text-forest transition hover:border-forest/30 hover:bg-sage/50"
                      >
                        {item}
                      </button>
                    ))}
                  </div>
                  <div className="mt-6 grid gap-1">
                    {products.slice(0, 3).map((product) => (
                      <Link
                        key={product.id}
                        href={`/shop/${product.slug}`}
                        onClick={handleClose}
                        className="flex min-h-11 items-center gap-4 rounded-2xl p-2 transition hover:bg-white"
                      >
                        <ProductVisual
                          product={product}
                          scale={0.38}
                          className="size-14 shrink-0 rounded-xl"
                        />
                        <span className="min-w-0 flex-1">
                          <span className="block text-sm font-semibold text-forest">
                            {product.name}
                          </span>
                          <span className="block text-xs uppercase tracking-[0.06em] text-muted">
                            {product.category} · {product.weight}
                          </span>
                        </span>
                        <span className="shrink-0 text-sm font-semibold text-forest">
                          {formatINR(product.price)}
                        </span>
                      </Link>
                    ))}
                  </div>
                </div>
              ) : results.length === 0 ? (
                <div className="py-10 text-center">
                  <p className="break-words px-2 font-display text-lg text-forest">
                    No products found for “{query}”
                  </p>
                  <p className="mt-1 text-sm text-muted">
                    Try “drops”, “powder” or browse the full shop.
                  </p>
                  <Link
                    href="/shop"
                    onClick={handleClose}
                    className="mt-3 inline-flex min-h-11 items-center gap-1.5 text-xs font-bold uppercase tracking-[0.1em] text-forest underline underline-offset-4"
                  >
                    Browse all products <ArrowRight className="size-3.5" aria-hidden="true" />
                  </Link>
                </div>
              ) : (
                <ul className="mt-5 grid gap-1">
                  {results.map((product) => (
                    <li key={product.id}>
                      <Link
                        href={`/shop/${product.slug}`}
                        onClick={handleClose}
                        className="flex min-h-11 items-center gap-4 rounded-2xl p-2 transition hover:bg-white"
                      >
                        <ProductVisual
                          product={product}
                          scale={0.38}
                          className="size-14 shrink-0 rounded-xl"
                        />
                        <span className="min-w-0 flex-1">
                          <span className="block text-sm font-semibold text-forest">
                            {product.name}
                          </span>
                          <span className="block text-xs uppercase tracking-[0.06em] text-muted">
                            {product.category} · {product.weight}
                          </span>
                        </span>
                        <span className="shrink-0 text-sm font-semibold text-forest">
                          {formatINR(product.price)}
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
