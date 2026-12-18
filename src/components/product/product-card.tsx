"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Eye, Heart } from "lucide-react";
import { useState } from "react";
import { useStore } from "@/components/providers/store";
import { ProductVisual } from "@/components/ui/product-visual";
import { Price } from "@/components/ui/ui";
import { QuickView } from "@/components/product/quick-view";
import type { Product } from "@/lib/types";

export function ProductCard({
  product,
  index = 0,
}: {
  product: Product;
  index?: number;
}) {
  const { toggleWishlist, isWishlisted } = useStore();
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
        className="group relative flex flex-col overflow-hidden rounded-[1.35rem] bg-white shadow-[0_18px_48px_-30px_rgba(23,61,43,0.35)] transition-shadow duration-500 hover:shadow-[0_24px_56px_-28px_rgba(23,61,43,0.4)]"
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
                scale={1.45}
                background="#f1ecdf"
                className="aspect-[4/3] w-full transition-transform duration-700 group-hover:scale-[1.04]"
              />
            </motion.div>
          </Link>

          <span className="absolute left-4 top-4 rounded-full bg-[#8b7139]/95 px-3.5 py-2 text-[10px] font-bold uppercase tracking-[0.12em] text-white shadow-sm sm:left-5 sm:top-5">
            {product.weight}
          </span>

          <button
            type="button"
            onClick={() => toggleWishlist(product.id)}
            aria-label={wishlisted ? "Remove from wishlist" : "Add to wishlist"}
            aria-pressed={wishlisted}
            className={`absolute right-4 top-4 grid size-10 place-items-center rounded-full shadow-sm backdrop-blur transition-all duration-300 hover:scale-105 sm:right-5 sm:top-5 ${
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

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[#b99a45]/75 opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-within:opacity-100"
          />
          <button
            type="button"
            onClick={() => setQuickView(true)}
            className="absolute left-1/2 top-1/2 hidden min-h-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-bold text-[#806b34] opacity-0 shadow-lg transition duration-300 hover:scale-105 focus-visible:opacity-100 group-hover:opacity-100 group-focus-within:opacity-100 lg:flex"
          >
            <Eye className="size-4" aria-hidden="true" /> Quick View
          </button>
          <button
            type="button"
            onClick={() => setQuickView(true)}
            aria-label={`Quick view ${product.name}`}
            className="absolute bottom-4 right-4 grid size-11 place-items-center rounded-full bg-white/95 text-forest shadow-md transition hover:scale-105 lg:hidden"
          >
            <Eye className="size-4" aria-hidden="true" />
          </button>
        </div>

        <div className="flex flex-1 flex-col p-5 sm:p-6">
          <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#89764a]">
            {product.category}
          </p>
          <h3 className="mt-2 font-display text-xl font-semibold leading-snug text-forest">
            <Link href={`/shop/${product.slug}`} className="hover:text-forest-light">
              {product.shortName}
            </Link>
          </h3>

          <div className="mt-auto pt-5">
            <Price
              price={product.price}
              compareAtPrice={product.compareAtPrice}
              size="lg"
              showDiscount={false}
            />
            <Link
              href={`/shop/${product.slug}`}
              className="group/link mt-6 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-[linear-gradient(110deg,#8b7139,#d0ad43)] px-5 py-3 text-sm font-bold text-white shadow-[0_10px_22px_-14px_rgba(89,67,23,0.65)] transition duration-300 hover:-translate-y-0.5 hover:brightness-105 focus-visible:outline-offset-4"
            >
              <ArrowRight
                className="size-4 transition-transform group-hover/link:translate-x-0.5"
                aria-hidden="true"
              />
              View More
            </Link>
          </div>
        </div>
      </motion.article>

      <QuickView product={product} open={quickView} onClose={() => setQuickView(false)} />
    </>
  );
}
