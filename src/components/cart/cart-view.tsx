"use client";

import Link from "next/link";
import { Minus, Plus, ShoppingBag, Tag, Trash2, X } from "lucide-react";
import { useState } from "react";
import { useStore } from "@/components/providers/store";
import { ProductVisual } from "@/components/ui/product-visual";
import { Button } from "@/components/ui/ui";
import { formatINR } from "@/lib/format";
import { siteConfig } from "@/config/site";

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
      <div className="rounded-2xl border border-line bg-white px-5 py-12 text-center sm:rounded-[2rem] sm:px-6 sm:py-16">
        <span className="mx-auto grid size-14 place-items-center rounded-full bg-sage text-forest sm:size-16">
          <ShoppingBag className="size-6 sm:size-7" strokeWidth={1.6} aria-hidden="true" />
        </span>
        <h2 className="mt-5 font-display text-xl font-semibold text-forest sm:text-2xl">
          Your bag is empty
        </h2>
        <p className="mt-1.5 text-sm text-muted">
          Add a little sweetness to your day — explore the collection.
        </p>
        <div className="mt-6 flex justify-center">
          <Button href="/shop" size="md" className="w-full sm:w-auto">
            Shop the collection
          </Button>
        </div>
        <Link
          href="/recipes"
          className="mt-2 inline-flex min-h-11 items-center text-xs font-bold uppercase tracking-[0.08em] text-forest underline underline-offset-4"
        >
          Or browse recipes
        </Link>
      </div>
    );
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,1.45fr)_minmax(0,0.55fr)] lg:gap-10">
      <div className="min-w-0">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-display text-lg font-semibold text-forest sm:text-xl">
            Your bag ({cartCount})
          </h2>
          <Link
            href="/shop"
            className="inline-flex min-h-11 items-center text-xs font-bold uppercase tracking-[0.08em] text-forest underline underline-offset-4"
          >
            Continue shopping
          </Link>
        </div>

        <ul className="mt-3 divide-y divide-line rounded-2xl border border-line bg-white sm:mt-4 sm:rounded-3xl">
          {cartLines.map((line) => (
            <li
              key={`${line.productId}-${line.variantId ?? "base"}`}
              className="p-4 sm:p-5"
            >
              <div className="flex gap-3.5 sm:gap-4">
                <Link
                  href={`/shop/${line.product.slug}`}
                  className="shrink-0 self-start overflow-hidden rounded-2xl"
                >
                  <ProductVisual
                    product={line.product}
                    scale={0.5}
                    className="h-24 w-20 [--pv-scale:0.42] sm:h-32 sm:w-28 sm:[--pv-scale:0.5]"
                  />
                </Link>
                <div className="flex min-w-0 flex-1 items-start justify-between gap-2">
                  <div className="min-w-0">
                    <p className="text-xs font-bold uppercase tracking-[0.06em] text-muted">
                      {line.product.category}
                    </p>
                    <h3 className="mt-0.5 font-display text-base font-semibold leading-snug text-forest sm:text-lg">
                      <Link href={`/shop/${line.product.slug}`} className="hover:underline">
                        {line.product.name}
                      </Link>
                    </h3>
                    <p className="mt-1 text-xs uppercase tracking-[0.06em] text-muted">
                      {line.variantLabel ?? line.product.weight}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => removeFromCart(line.productId, line.variantId)}
                    aria-label={`Remove ${line.product.name}`}
                    className="-mr-2 -mt-2 grid size-11 shrink-0 place-items-center rounded-full text-muted transition hover:bg-forest/8 hover:text-forest"
                  >
                    <Trash2 className="size-4" aria-hidden="true" />
                  </button>
                </div>
              </div>

              <div className="mt-3 flex flex-wrap items-center justify-between gap-3 border-t border-line/70 pt-3 sm:mt-4 sm:pt-4">
                <div className="inline-flex items-center rounded-full border border-line">
                  <button
                    type="button"
                    onClick={() => setQuantity(line.productId, line.quantity - 1, line.variantId)}
                    aria-label="Decrease quantity"
                    className="grid size-11 place-items-center rounded-full text-forest hover:bg-forest/5"
                  >
                    <Minus className="size-3.5" aria-hidden="true" />
                  </button>
                  <span className="w-6 text-center text-sm font-semibold">{line.quantity}</span>
                  <button
                    type="button"
                    onClick={() => setQuantity(line.productId, line.quantity + 1, line.variantId)}
                    aria-label="Increase quantity"
                    className="grid size-11 place-items-center rounded-full text-forest hover:bg-forest/5"
                  >
                    <Plus className="size-3.5" aria-hidden="true" />
                  </button>
                </div>
                <div className="text-right">
                  <p className="text-sm font-semibold text-forest sm:text-base">
                    {formatINR(line.lineTotal)}
                  </p>
                  <p className="text-xs text-muted">{formatINR(line.unitPrice)} each</p>
                </div>
              </div>
            </li>
          ))}
        </ul>

        <div className="mt-4 flex items-start gap-2.5 rounded-2xl border border-line bg-sage/40 px-4 py-3 text-xs leading-5 text-forest">
          <Tag className="mt-0.5 size-4 shrink-0 text-moss" aria-hidden="true" />
          <span>
            {cartSubtotal >= siteConfig.shipping.freeThreshold
              ? "You've unlocked free shipping."
              : `Add ${formatINR(siteConfig.shipping.freeThreshold - cartSubtotal)} more for free shipping.`}
          </span>
        </div>
      </div>

      <aside className="min-w-0">
        <div className="rounded-2xl border border-line bg-white p-5 sm:rounded-3xl sm:p-6 lg:sticky lg:top-24">
          <h2 className="font-display text-lg font-semibold text-forest sm:text-xl">
            Order summary
          </h2>

          <div className="mt-4">
            {coupon ? (
              <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-sage px-3.5 py-2.5">
                <span className="inline-flex min-w-0 items-center gap-2 text-xs font-semibold text-forest">
                  <Tag className="size-3.5 shrink-0" aria-hidden="true" />
                  <span className="break-all">{coupon.code}</span>
                </span>
                <button
                  type="button"
                  onClick={clearCoupon}
                  className="inline-flex min-h-11 items-center gap-1 px-1 text-xs font-bold uppercase tracking-[0.06em] text-muted hover:text-forest"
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
                  className="min-h-11 min-w-0 flex-1 rounded-xl border border-line bg-cream px-3 py-2.5 text-base outline-none focus:border-forest/40 sm:text-sm"
                />
                <button
                  type="button"
                  onClick={() => {
                    const ok = applyCoupon(code);
                    if (ok) setCode("");
                  }}
                  className="min-h-11 shrink-0 rounded-xl bg-forest px-4 py-2.5 text-xs font-bold uppercase tracking-[0.06em] text-white transition hover:bg-forest-dark"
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
          <p className="mt-2.5 text-center text-xs text-muted">
            Taxes included. Secure checkout.
          </p>

          <ul className="mt-4 grid gap-1.5 text-xs leading-5 text-muted">
            <li className="flex items-start gap-2">
              <span aria-hidden="true" className="text-moss">✓</span>
              Free shipping over ₹799
            </li>
            <li className="flex items-start gap-2">
              <span aria-hidden="true" className="text-moss">✓</span>
              7-day returns on unopened products
            </li>
            <li className="flex items-start gap-2">
              <span aria-hidden="true" className="text-moss">✓</span>
              Secure Indian payment options
            </li>
          </ul>
        </div>
      </aside>
    </div>
  );
}
