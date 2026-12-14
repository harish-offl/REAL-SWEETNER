"use client";

import Link from "next/link";
import { Heart } from "lucide-react";
import { useStore } from "@/components/providers/store";
import { ProductCard } from "@/components/product/product-card";
import { Button } from "@/components/ui/ui";
import { products } from "@/lib/data/products";

export function WishlistView() {
  const { wishlist, hydrated } = useStore();
  const items = products.filter((product) => wishlist.includes(product.id));

  if (!hydrated) {
    return <div className="h-64 animate-pulse rounded-3xl bg-sand/40" />;
  }

  if (items.length === 0) {
    return (
      <div className="rounded-[2rem] border border-line bg-white px-6 py-16 text-center">
        <span className="mx-auto grid size-16 place-items-center rounded-full bg-sage text-forest">
          <Heart className="size-7" strokeWidth={1.6} aria-hidden="true" />
        </span>
        <h2 className="mt-5 font-display text-2xl font-semibold text-forest">
          Your wishlist is empty
        </h2>
        <p className="mt-1.5 text-sm text-muted">
          Tap the heart on any product to save it here for later.
        </p>
        <div className="mt-6 flex justify-center gap-2">
          <Button href="/shop" size="md">
            Explore products
          </Button>
          <Button href="/recipes" size="md" variant="secondary">
            Browse recipes
          </Button>
        </div>
        <Link
          href="/account"
          className="mt-4 inline-block text-[11px] font-bold uppercase tracking-[0.14em] text-forest underline underline-offset-4"
        >
          Go to account
        </Link>
      </div>
    );
  }

  return (
    <div>
      <p className="text-xs text-muted">
        <span className="font-semibold text-forest">{items.length}</span>{" "}
        {items.length === 1 ? "item" : "items"} saved
      </p>
      <div className="mt-4 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {items.map((product, index) => (
          <ProductCard key={product.id} product={product} index={index} />
        ))}
      </div>
    </div>
  );
}
