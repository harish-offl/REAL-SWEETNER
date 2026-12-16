"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { Eye, Heart, ShoppingBag } from "lucide-react";
import { useState } from "react";
import { useStore } from "@/components/providers/store";
import { ProductVisual } from "@/components/ui/product-visual";
import { Price, Stars } from "@/components/ui/ui";
import { QuickView } from "@/components/product/quick-view";
import type { Product } from "@/lib/types";

export function ProductCard({
  product,
  index = 0,
}: {
  product: Product;
  index?: number;
}) {
  const { addToCart, toggleWishlist, isWishlisted } = useStore();
  const [quickView, setQuickView] = useState(false);
  const reduceMotion = useReducedMotion();
  const wishlisted = isWishlisted(product.id);

  return (
    <>
      <motion.article
        initial={reduceMotion ? false : { opacity: 0, y: 22 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.55, delay: Math.min(index * 0.05, 0.3) }}
        whileHover={reduceMotion ? {} : { y: -6, scale: 1.02 }}
        className="group relative flex flex-col overflow-hidden rounded-3xl border border-line bg-white/80 backdrop-blur-sm shadow-[0_1px_2px_rgba(24,61,43,0.04)] transition-all duration-500 hover:border-champagne/60 hover:shadow-card hover:bg-white/90"
      >
        <div className="relative">
          <Link href={`/shop/${product.slug}`} aria-label={product.name}>
            <motion.div
              whileHover={reduceMotion ? {} : { scale: 1.03 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden"
            >
              <ProductVisual
                product={product}
                className="h-56 w-full transition-transform duration-700 group-hover:scale-[1.04] sm:h-60"
              />
            </motion.div>
          </Link>

          {product.badge ? (
            <span className="absolute left-3 top-3 rounded-full bg-sage px-3 py-1 text-[9px] font-bold uppercase tracking-[0.14em] text-forest backdrop-blur group-hover:bg-lime group-hover:text-forest-dark transition-colors">
              {product.badge}
            </span>
          ) : null}

          <button
            type="button"
            onClick={() => toggleWishlist(product.id)}
            aria-label={wishlisted ? "Remove from wishlist" : "Add to wishlist"}
            aria-pressed={wishlisted}
            className={`absolute right-3 top-3 grid size-9 place-items-center rounded-full shadow-sm backdrop-blur transition-all duration-300 hover:scale-110 ${
              wishlisted
                ? "bg-forest text-champagne"
                : "bg-white/90 text-forest hover:bg-white"
            }`}
          >
            <Heart
              className={`size-4 ${wishlisted ? "fill-champagne" : ""}`}
              aria-hidden="true"
            />
          </button>

          <button
            type="button"
            onClick={() => setQuickView(true)}
            className="absolute inset-x-3 bottom-3 hidden translate-y-2 items-center justify-center gap-1.5 rounded-full bg-forest/90 py-2.5 text-[10px] font-bold uppercase tracking-[0.14em] text-cream opacity-0 backdrop-blur transition duration-300 hover:bg-forest group-hover:translate-y-0 group-hover:opacity-100 sm:flex"
          >
            <Eye className="size-3.5" aria-hidden="true" /> Quick view
          </button>
        </div>

        <div className="flex flex-1 flex-col p-4 sm:p-5">
          <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-muted">
            {product.category} · {product.weight}
          </p>
          <h3 className="mt-1.5 font-sans text-lg font-bold leading-snug text-forest group-hover:text-forest-light transition-colors">
            <Link href={`/shop/${product.slug}`} className="hover:underline underline-offset-4">
              {product.shortName}
            </Link>
          </h3>
          {product.rating ? (
            <div className="mt-1.5 flex items-center gap-1.5">
              <Stars rating={product.rating} size={12} />
              <span className="text-[10px] text-muted">
                {product.rating.toFixed(1)}
                {product.reviewCount ? ` (${product.reviewCount})` : ""}
              </span>
            </div>
          ) : null}

          <div className="mt-auto pt-4">
            <Price price={product.price} compareAtPrice={product.compareAtPrice} />
            <div className="mt-3 flex gap-2">
              <motion.button
                whileHover={reduceMotion ? {} : { scale: 1.05 }}
                whileTap={reduceMotion ? {} : { scale: 0.95 }}
                type="button"
                onClick={() => addToCart(product.id)}
                disabled={!product.inStock}
                className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full bg-forest px-3 py-2.5 text-[10px] font-bold uppercase tracking-[0.12em] text-white transition-all duration-300 hover:bg-forest-light disabled:opacity-50"
              >
                <ShoppingBag className="size-3.5" aria-hidden="true" />
                {product.inStock ? "Add to bag" : "Sold out"}
              </motion.button>
              <button
                type="button"
                onClick={() => setQuickView(true)}
                aria-label={`Quick view ${product.name}`}
                className="grid size-10 shrink-0 place-items-center rounded-full border border-champagne/40 text-forest transition-all duration-300 hover:bg-soft-gold/30 hover:scale-110 sm:hidden"
              >
                <Eye className="size-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </motion.article>

      <QuickView product={product} open={quickView} onClose={() => setQuickView(false)} />
    </>
  );
}
