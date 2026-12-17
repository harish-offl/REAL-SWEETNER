"use client";

import Link from "next/link";
import { Heart } from "lucide-react";
import { useStore } from "@/components/providers/store";
import { ProductCard } from "@/components/product/product-card";
import { Button } from "@/components/ui/ui";
import { storefrontProducts } from "@/lib/data/products";

export function WishlistView() {
  const { wishlist, hydrated } = useStore();
  const items = storefrontProducts.filter((product) => wishlist.includes(product.id));

  if (!hydrated) {
    return <div className="h-64 animate-pulse rounded-3xl bg-sand/40" />;
  }

  if (items.length === 0) {
    return (
      <div className="rounded-2xl border border-line bg-white px-5 py-12 text-center sm:rounded-[2rem] sm:px-6 sm:py-16">
        <span className="mx-auto grid size-14 place-items-center rounded-full bg-sage text-forest sm:size-16">
          <Heart className="size-6 sm:size-7" strokeWidth={1.6} aria-hidden="true" />
        </span>
        <h2 className="mt-5 font-display text-xl font-semibold text-forest sm:text-2xl">
          Your wishlist is empty
        </h2>
        <p className="mt-1.5 text-sm text-muted">
          Tap the heart on any product to save it here for later.
        </p>
        <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
          <Button href="/shop" size="md" className="w-full sm:w-auto">
            Explore products
          </Button>
          <Button href="/recipes" size="md" variant="secondary" className="w-full sm:w-auto">
            Browse recipes
          </Button>
        </div>
        <Link
          href="/account"
          className="mt-2 inline-flex min-h-11 items-center text-xs font-bold uppercase tracking-[0.08em] text-forest underline underline-offset-4"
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
      <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3 xl:grid-cols-4">
        {items.map((product, index) => (
          <ProductCard key={product.id} product={product} index={index} />
        ))}
      </div>
    </div>
  );
}
