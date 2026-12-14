"use client";

import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Minus, Plus, ShoppingBag, Trash2, X } from "lucide-react";
import { useEffect } from "react";
import { useStore } from "@/components/providers/store";
import { Button, Price } from "@/components/ui/ui";
import { formatINR } from "@/lib/format";
import { siteConfig } from "@/lib/site";
import { useBodyLock } from "@/lib/use-body-lock";

export function CartDrawer() {
  const {
    cartOpen,
    closeCart,
    cartLines,
    cartCount,
    cartSubtotal,
    setQuantity,
    removeFromCart,
    hydrated,
  } = useStore();
  const reduceMotion = useReducedMotion();
  useBodyLock(cartOpen);

  useEffect(() => {
    if (!cartOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeCart();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [cartOpen, closeCart]);

  const remaining = siteConfig.shipping.freeThreshold - cartSubtotal;
  const progress = Math.min(100, (cartSubtotal / siteConfig.shipping.freeThreshold) * 100);

  return (
    <AnimatePresence>
      {cartOpen ? (
        <motion.div
          className="fixed inset-0 z-[80]"
          initial={reduceMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <button
            type="button"
            aria-label="Close shopping bag"
            onClick={closeCart}
            className="absolute inset-0 bg-forest-dark/45 backdrop-blur-[2px]"
          />
          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-label="Shopping bag"
            initial={reduceMotion ? false : { x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "tween", duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
            className="absolute right-0 top-0 flex h-full w-full max-w-md flex-col bg-cream shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-line px-5 py-5 sm:px-6">
              <div className="flex items-center gap-2.5">
                <ShoppingBag className="size-5 text-forest" strokeWidth={1.8} aria-hidden="true" />
                <h2 className="font-display text-xl font-semibold text-forest">
                  Your Bag
                  <span className="ml-2 text-sm font-normal text-muted">({cartCount})</span>
                </h2>
              </div>
              <button
                type="button"
                onClick={closeCart}
                aria-label="Close"
                className="grid size-9 place-items-center rounded-full text-forest transition hover:bg-forest/8"
              >
                <X className="size-5" aria-hidden="true" />
              </button>
            </div>

            {cartLines.length > 0 ? (
              <div className="border-b border-line px-5 py-4 sm:px-6">
                {remaining > 0 ? (
                  <p className="text-[11px] font-semibold text-forest">
                    You&apos;re {formatINR(remaining)} away from free shipping
                  </p>
                ) : (
                  <p className="text-[11px] font-semibold text-moss">
                    You&apos;ve unlocked free shipping
                  </p>
                )}
                <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-sand">
                  <div
                    className="h-full rounded-full bg-lime transition-[width] duration-500"
                    style={{ width: `${progress}%` }}
                  />
                </div>
              </div>
            ) : null}

            <div className="flex-1 overflow-y-auto px-5 py-5 sm:px-6">
              {!hydrated ? (
                <div className="grid gap-4">
                  {[0, 1].map((item) => (
                    <div key={item} className="flex gap-4">
                      <div className="size-24 animate-pulse rounded-2xl bg-sand/60" />
                      <div className="flex-1 space-y-2 py-2">
                        <div className="h-3 w-2/3 animate-pulse rounded bg-sand/60" />
                        <div className="h-3 w-1/3 animate-pulse rounded bg-sand/60" />
                      </div>
                    </div>
                  ))}
                </div>
              ) : cartLines.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center gap-4 py-16 text-center">
                  <span className="grid size-16 place-items-center rounded-full bg-sage text-forest">
                    <ShoppingBag className="size-7" strokeWidth={1.6} aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-display text-xl font-semibold text-forest">
                      Your bag is empty
                    </p>
                    <p className="mt-1 text-sm text-muted">
                      A little sweetness is waiting for you.
                    </p>
                  </div>
                  <Button href="/shop" onClick={closeCart} size="sm">
                    Shop the collection
                  </Button>
                </div>
              ) : (
                <ul className="grid gap-5">
                  {cartLines.map((line) => (
                    <li
                      key={`${line.productId}-${line.variantId ?? "base"}`}
                      className="flex gap-4"
                    >
                      <Link
                        href={`/shop/${line.product.slug}`}
                        onClick={closeCart}
                        className="relative grid h-24 w-20 shrink-0 place-items-center overflow-hidden rounded-2xl"
                        style={{ backgroundColor: line.product.accentSoft }}
                      >
                        <span
                          aria-hidden="true"
                          className="absolute size-16 rounded-full opacity-20 blur-xl"
                          style={{ backgroundColor: line.product.accent }}
                        />
                        <span
                          className="relative rounded-md px-1.5 py-2 text-center text-[7px] font-bold uppercase leading-tight tracking-[0.12em] text-white"
                          style={{ backgroundColor: line.product.accent }}
                        >
                          {line.product.shortName}
                        </span>
                      </Link>
                      <div className="flex min-w-0 flex-1 flex-col">
                        <div className="flex items-start justify-between gap-2">
                          <div className="min-w-0">
                            <Link
                              href={`/shop/${line.product.slug}`}
                              onClick={closeCart}
                              className="block truncate text-sm font-semibold text-forest hover:underline"
                            >
                              {line.product.name}
                            </Link>
                            <p className="mt-0.5 text-[11px] uppercase tracking-[0.12em] text-muted">
                              {line.variantLabel ?? line.product.weight}
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => removeFromCart(line.productId, line.variantId)}
                            aria-label={`Remove ${line.product.name}`}
                            className="grid size-8 shrink-0 place-items-center rounded-full text-muted transition hover:bg-forest/8 hover:text-forest"
                          >
                            <Trash2 className="size-4" aria-hidden="true" />
                          </button>
                        </div>
                        <div className="mt-auto flex items-center justify-between gap-3 pt-2">
                          <div className="inline-flex items-center rounded-full border border-line bg-white">
                            <button
                              type="button"
                              onClick={() =>
                                setQuantity(
                                  line.productId,
                                  line.quantity - 1,
                                  line.variantId,
                                )
                              }
                              aria-label="Decrease quantity"
                              className="grid size-8 place-items-center rounded-full text-forest hover:bg-forest/5"
                            >
                              <Minus className="size-3.5" aria-hidden="true" />
                            </button>
                            <span className="w-7 text-center text-xs font-semibold text-ink">
                              {line.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() =>
                                setQuantity(
                                  line.productId,
                                  line.quantity + 1,
                                  line.variantId,
                                )
                              }
                              aria-label="Increase quantity"
                              className="grid size-8 place-items-center rounded-full text-forest hover:bg-forest/5"
                            >
                              <Plus className="size-3.5" aria-hidden="true" />
                            </button>
                          </div>
                          <span className="text-sm font-semibold text-forest">
                            {formatINR(line.lineTotal)}
                          </span>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {cartLines.length > 0 ? (
              <div className="border-t border-line bg-white/60 px-5 py-5 sm:px-6">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted">Subtotal</span>
                  <Price price={cartSubtotal} size="md" />
                </div>
                <p className="mt-1 text-[11px] text-muted">
                  Shipping and taxes calculated at checkout.
                </p>
                <div className="mt-4 grid gap-2.5">
                  <Button href="/checkout" onClick={closeCart} size="lg">
                    Checkout
                  </Button>
                  <Button href="/cart" onClick={closeCart} variant="secondary" size="md">
                    View bag
                  </Button>
                </div>
              </div>
            ) : null}
          </motion.aside>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
