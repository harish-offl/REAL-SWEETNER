"use client";

import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Minus, Plus, X } from "lucide-react";
import { useCallback, useEffect, useMemo, useState } from "react";
import { useStore } from "@/components/providers/store";
import { ProductVisual } from "@/components/ui/product-visual";
import { Button, Price, Stars } from "@/components/ui/ui";
import { useBodyLock } from "@/lib/use-body-lock";
import type { Product } from "@/lib/types";

export function QuickView({
  product,
  open,
  onClose,
}: {
  product: Product;
  open: boolean;
  onClose: () => void;
}) {
  const { addToCart } = useStore();
  const reduceMotion = useReducedMotion();
  const [variantId, setVariantId] = useState<string | undefined>(
    product.variants?.[0]?.id,
  );
  const [quantity, setQuantity] = useState(1);
  useBodyLock(open);

  const handleClose = useCallback(() => {
    setQuantity(1);
    setVariantId(product.variants?.[0]?.id);
    onClose();
  }, [onClose, product.variants]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") handleClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, handleClose]);

  const activeVariantId = variantId ?? product.variants?.[0]?.id;

  const variant = useMemo(
    () => product.variants?.find((item) => item.id === activeVariantId),
    [product.variants, activeVariantId],
  );
  const price = variant?.price ?? product.price;
  const compareAt = variant?.compareAtPrice ?? product.compareAtPrice;

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          className="fixed inset-0 z-[85] flex items-end justify-center p-0 sm:items-center sm:p-6"
          initial={reduceMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <button
            type="button"
            aria-label="Close quick view"
            onClick={handleClose}
            className="absolute inset-0 bg-forest-dark/50 backdrop-blur-[3px]"
          />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={`Quick view — ${product.name}`}
            initial={reduceMotion ? false : { y: 30, opacity: 0, scale: 0.98 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 20, opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            className="relative max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-t-3xl bg-cream shadow-2xl sm:rounded-3xl"
          >
            <button
              type="button"
              onClick={handleClose}
              aria-label="Close"
              className="absolute right-3 top-3 z-10 grid size-9 place-items-center rounded-full bg-white/90 text-forest shadow-sm transition hover:bg-white"
            >
              <X className="size-5" aria-hidden="true" />
            </button>

            <div className="grid sm:grid-cols-2">
              <ProductVisual product={product} className="h-64 sm:h-full sm:min-h-[26rem]" />
              <div className="flex flex-col p-6 sm:p-7">
                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-muted">
                  {product.category} · {product.format}
                </p>
                <h2 className="mt-2 font-display text-2xl font-semibold leading-tight text-forest">
                  {product.name}
                </h2>
                {product.rating ? (
                  <div className="mt-2 flex items-center gap-2">
                    <Stars rating={product.rating} />
                    <span className="text-[11px] text-muted">
                      {product.rating.toFixed(1)} · {product.reviewCount} reviews
                    </span>
                  </div>
                ) : null}
                <p className="mt-3 text-sm leading-6 text-muted">{product.tagline}</p>
                <div className="mt-4">
                  <Price price={price} compareAtPrice={compareAt} size="lg" />
                </div>

                {product.variants && product.variants.length > 1 ? (
                  <div className="mt-4">
                    <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-muted">
                      Size
                    </p>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {product.variants.map((item) => (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => setVariantId(item.id)}
                          className={`rounded-full border px-3.5 py-1.5 text-xs font-semibold transition ${
                            activeVariantId === item.id
                              ? "border-forest bg-forest text-white"
                              : "border-line bg-white text-forest hover:border-forest/30"
                          }`}
                        >
                          {item.label}
                        </button>
                      ))}
                    </div>
                  </div>
                ) : null}

                <div className="mt-5 flex items-center gap-3">
                  <div className="inline-flex items-center rounded-full border border-line bg-white">
                    <button
                      type="button"
                      onClick={() => setQuantity((value) => Math.max(1, value - 1))}
                      aria-label="Decrease quantity"
                      className="grid size-10 place-items-center rounded-full text-forest hover:bg-forest/5"
                    >
                      <Minus className="size-4" aria-hidden="true" />
                    </button>
                    <span className="w-8 text-center text-sm font-semibold">{quantity}</span>
                    <button
                      type="button"
                      onClick={() => setQuantity((value) => Math.min(20, value + 1))}
                      aria-label="Increase quantity"
                      className="grid size-10 place-items-center rounded-full text-forest hover:bg-forest/5"
                    >
                      <Plus className="size-4" aria-hidden="true" />
                    </button>
                  </div>
                  <Button
                    onClick={() => {
                      addToCart(product.id, quantity, activeVariantId);
                      handleClose();
                    }}
                    className="flex-1"
                    size="md"
                  >
                    Add to bag · {new Intl.NumberFormat("en-IN").format(price * quantity)}
                  </Button>
                </div>

                <Link
                  href={`/shop/${product.slug}`}
                  onClick={handleClose}
                  className="mt-4 inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-forest underline underline-offset-4"
                >
                  View full details <ArrowRight className="size-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
