"use client";

import Link from "next/link";
import { Minus, Plus, ShoppingBag, Tag, Trash2, X } from "lucide-react";
import { useState } from "react";
import { useStore } from "@/components/providers/store";
import { ProductVisual } from "@/components/ui/product-visual";
import { Button } from "@/components/ui/ui";
import { formatINR } from "@/lib/format";
import { siteConfig } from "@/lib/site";

export function CartView() {
  const {
    hydrated,
    cartLines,
    cartCount,
    cartSubtotal,
    shipping,
    discount,
    total,
    coupon,
    applyCoupon,
    clearCoupon,
    setQuantity,
    removeFromCart,
  } = useStore();
  const [code, setCode] = useState("");

  if (!hydrated) {
    return (
      <div className="grid gap-5 lg:grid-cols-[1.4fr_0.6fr]">
        <div className="h-64 animate-pulse rounded-3xl bg-sand/40" />
        <div className="h-64 animate-pulse rounded-3xl bg-sand/40" />
      </div>
    );
  }

  if (cartLines.length === 0) {
    return (
      <div className="rounded-[2rem] border border-line bg-white px-6 py-16 text-center">
        <span className="mx-auto grid size-16 place-items-center rounded-full bg-sage text-forest">
          <ShoppingBag className="size-7" strokeWidth={1.6} aria-hidden="true" />
        </span>
        <h2 className="mt-5 font-display text-2xl font-semibold text-forest">
          Your bag is empty
        </h2>
        <p className="mt-1.5 text-sm text-muted">
          Add a little sweetness to your day — explore the collection.
        </p>
        <div className="mt-6 flex justify-center">
          <Button href="/shop" size="md">
            Shop the collection
          </Button>
        </div>
        <Link
          href="/recipes"
          className="mt-4 inline-block text-[11px] font-bold uppercase tracking-[0.14em] text-forest underline underline-offset-4"
        >
          Or browse recipes
        </Link>
      </div>
    );
  }

  return (
    <div className="grid gap-8 lg:grid-cols-[1.45fr_0.55fr] lg:gap-10">
      <div>
        <div className="flex items-center justify-between">
          <h2 className="font-display text-xl font-semibold text-forest">
            Your bag ({cartCount})
          </h2>
          <Link
            href="/shop"
            className="text-[11px] font-bold uppercase tracking-[0.14em] text-forest underline underline-offset-4"
          >
            Continue shopping
          </Link>
        </div>

        <ul className="mt-4 divide-y divide-line rounded-3xl border border-line bg-white">
          {cartLines.map((line) => (
            <li
              key={`${line.productId}-${line.variantId ?? "base"}`}
              className="flex gap-4 p-4 sm:p-5"
            >
              <Link
                href={`/shop/${line.product.slug}`}
                className="shrink-0 overflow-hidden rounded-2xl"
              >
                <ProductVisual
                  product={line.product}
                  scale={0.5}
                  className="h-28 w-24 sm:h-32 sm:w-28"
                />
              </Link>
              <div className="flex min-w-0 flex-1 flex-col">
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <p className="text-[9px] font-bold uppercase tracking-[0.16em] text-muted">
                      {line.product.category}
                    </p>
                    <h3 className="mt-0.5 font-display text-lg font-semibold leading-snug text-forest">
                      <Link href={`/shop/${line.product.slug}`} className="hover:underline">
                        {line.product.name}
                      </Link>
                    </h3>
                    <p className="mt-0.5 text-[11px] uppercase tracking-[0.1em] text-muted">
                      {line.variantLabel ?? line.product.weight}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => removeFromCart(line.productId, line.variantId)}
                    aria-label={`Remove ${line.product.name}`}
                    className="grid size-9 shrink-0 place-items-center rounded-full text-muted transition hover:bg-forest/8 hover:text-forest"
                  >
                    <Trash2 className="size-4" aria-hidden="true" />
                  </button>
                </div>

                <div className="mt-auto flex flex-wrap items-end justify-between gap-3 pt-3">
                  <div className="inline-flex items-center rounded-full border border-line">
                    <button
                      type="button"
                      onClick={() => setQuantity(line.productId, line.quantity - 1, line.variantId)}
                      aria-label="Decrease quantity"
                      className="grid size-9 place-items-center rounded-full text-forest hover:bg-forest/5"
                    >
                      <Minus className="size-3.5" aria-hidden="true" />
                    </button>
                    <span className="w-8 text-center text-sm font-semibold">{line.quantity}</span>
                    <button
                      type="button"
                      onClick={() => setQuantity(line.productId, line.quantity + 1, line.variantId)}
                      aria-label="Increase quantity"
                      className="grid size-9 place-items-center rounded-full text-forest hover:bg-forest/5"
                    >
                      <Plus className="size-3.5" aria-hidden="true" />
                    </button>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-semibold text-forest">{formatINR(line.lineTotal)}</p>
                    <p className="text-[10px] text-muted">{formatINR(line.unitPrice)} each</p>
                  </div>
                </div>
              </div>
            </li>
          ))}
        </ul>

        <div className="mt-4 flex items-center gap-2.5 rounded-2xl border border-line bg-sage/40 px-4 py-3 text-[11px] text-forest">
          <Tag className="size-4 shrink-0 text-moss" aria-hidden="true" />
          {cartSubtotal >= siteConfig.shipping.freeThreshold
            ? "You've unlocked free shipping."
            : `Add ${formatINR(siteConfig.shipping.freeThreshold - cartSubtotal)} more for free shipping.`}
        </div>
      </div>

      <aside>
        <div className="sticky top-24 rounded-3xl border border-line bg-white p-5 sm:p-6">
          <h2 className="font-display text-xl font-semibold text-forest">Order summary</h2>

          <div className="mt-4">
            {coupon ? (
              <div className="flex items-center justify-between rounded-xl bg-sage px-3.5 py-2.5">
                <span className="inline-flex items-center gap-2 text-xs font-semibold text-forest">
                  <Tag className="size-3.5" aria-hidden="true" /> {coupon.code}
                </span>
                <button
                  type="button"
                  onClick={clearCoupon}
                  className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-[0.1em] text-muted hover:text-forest"
                >
                  <X className="size-3" aria-hidden="true" /> Remove
                </button>
              </div>
            ) : (
              <div className="flex gap-2">
                <input
                  value={code}
                  onChange={(event) => setCode(event.target.value)}
                  placeholder="Coupon code"
                  aria-label="Coupon code"
                  className="min-w-0 flex-1 rounded-xl border border-line bg-cream px-3 py-2.5 text-sm outline-none focus:border-forest/40"
                />
                <button
                  type="button"
                  onClick={() => {
                    const ok = applyCoupon(code);
                    if (ok) setCode("");
                  }}
                  className="rounded-xl bg-forest px-4 py-2.5 text-[10px] font-bold uppercase tracking-[0.12em] text-white transition hover:bg-forest-dark"
                >
                  Apply
                </button>
              </div>
            )}
          </div>

          <dl className="mt-5 space-y-2.5 text-sm">
            <div className="flex items-center justify-between">
              <dt className="text-muted">Subtotal</dt>
              <dd className="font-semibold text-forest">{formatINR(cartSubtotal)}</dd>
            </div>
            {discount > 0 ? (
              <div className="flex items-center justify-between text-moss">
                <dt>Coupon discount</dt>
                <dd className="font-semibold">− {formatINR(discount)}</dd>
              </div>
            ) : null}
            <div className="flex items-center justify-between">
              <dt className="text-muted">Shipping</dt>
              <dd className="font-semibold text-forest">
                {shipping === 0 ? "Free" : formatINR(shipping)}
              </dd>
            </div>
            <div className="flex items-center justify-between border-t border-line pt-3 text-base">
              <dt className="font-semibold text-forest">Total</dt>
              <dd className="font-display text-xl font-semibold text-forest">
                {formatINR(total)}
              </dd>
            </div>
          </dl>

          <Button href="/checkout" size="lg" className="mt-5 w-full">
            Proceed to checkout
          </Button>
          <p className="mt-2.5 text-center text-[10px] text-muted">
            Taxes included. Secure checkout.
          </p>

          <ul className="mt-4 grid gap-1.5 text-[11px] text-muted">
            <li className="flex items-center gap-1.5">✓ Free shipping over ₹799</li>
            <li className="flex items-center gap-1.5">✓ 7-day returns on unopened products</li>
            <li className="flex items-center gap-1.5">✓ Secure Indian payment options</li>
          </ul>
        </div>
      </aside>
    </div>
  );
}
