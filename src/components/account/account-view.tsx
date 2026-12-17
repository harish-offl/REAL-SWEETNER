"use client";

import Link from "next/link";
import { ArrowRight, Heart, Package, Truck, UserRound } from "lucide-react";
import { useStore } from "@/components/providers/store";
import { ProductCard } from "@/components/product/product-card";
import { Button, DemoNote } from "@/components/ui/ui";
import { storefrontProducts } from "@/lib/data/products";
import { formatDate, formatINR } from "@/lib/format";

export function AccountView() {
  const { orders, wishlist, hydrated } = useStore();
  const wishlistProducts = storefrontProducts.filter((product) =>
    wishlist.includes(product.id),
  );

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-12">
      <aside className="min-w-0">
        <div className="rounded-2xl border border-line bg-white p-5 sm:rounded-3xl sm:p-6">
          <span className="grid size-12 place-items-center rounded-full bg-sage text-forest sm:size-14">
            <UserRound className="size-5 sm:size-6" strokeWidth={1.6} aria-hidden="true" />
          </span>
          <h2 className="mt-4 font-display text-lg font-semibold text-forest sm:text-xl">
            Welcome to your account
          </h2>
          <p className="mt-1.5 text-sm leading-6 text-muted">
            Your orders and saved products, in one place.
          </p>
          <div className="mt-4">
            <DemoNote>
              Authentication is not configured in this demo. Orders placed in this
              browser appear below. Connect Supabase Auth for real accounts.
            </DemoNote>
          </div>
        </div>

        <div className="mt-4 grid gap-2">
          {[
            { icon: Package, label: "Orders", href: "#orders" },
            { icon: Heart, label: "Wishlist", href: "/wishlist" },
            { icon: Truck, label: "Track order", href: "/track-order" },
          ].map(({ icon: IconCmp, label, href }) => (
            <Link
              key={label}
              href={href}
              className="flex min-h-11 items-center justify-between gap-3 rounded-2xl border border-line bg-white px-4 py-3 text-sm font-semibold text-forest transition hover:border-forest/20"
            >
              <span className="flex items-center gap-2.5">
                <IconCmp className="size-4 shrink-0 text-moss" aria-hidden="true" /> {label}
              </span>
              <ArrowRight className="size-4 shrink-0 text-muted" aria-hidden="true" />
            </Link>
          ))}
        </div>
      </aside>

      <div className="min-w-0 space-y-8 sm:space-y-10">
        <section id="orders" className="scroll-mt-24">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="font-display text-lg font-semibold text-forest sm:text-xl">Your orders</h2>
            <Link
              href="/track-order"
              className="inline-flex min-h-11 items-center text-xs font-bold uppercase tracking-[0.08em] text-forest underline underline-offset-4"
            >
              Track an order
            </Link>
          </div>

          {!hydrated ? (
            <div className="mt-3 h-32 animate-pulse rounded-2xl bg-sand/40" />
          ) : orders.length === 0 ? (
            <div className="mt-3 rounded-2xl border border-dashed border-sand bg-white p-6 text-center sm:p-8">
              <p className="text-sm font-semibold text-forest">No orders yet</p>
              <p className="mt-1 text-xs leading-5 text-muted">
                Orders you place in this browser will appear here.
              </p>
              <Button href="/shop" size="sm" className="mt-3">
                Start shopping
              </Button>
            </div>
          ) : (
            <ul className="mt-3 grid gap-3">
              {orders.map((order) => (
                <li
                  key={order.id}
                  className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-line bg-white p-4 sm:p-5"
                >
                  <div className="min-w-0">
                    <p className="break-all text-sm font-semibold text-forest">{order.id}</p>
                    <p className="mt-0.5 text-xs leading-5 text-muted">
                      {formatDate(order.createdAt)} · {order.lines.length} item(s) ·{" "}
                      {formatINR(order.total)}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="rounded-full bg-sage px-2.5 py-1 text-xs font-bold uppercase tracking-[0.04em] text-forest">
                      {order.status}
                    </span>
                    <Link
                      href={`/order/${order.id}`}
                      className="inline-flex min-h-11 items-center px-1 text-xs font-bold uppercase tracking-[0.06em] text-forest underline underline-offset-4"
                    >
                      View
                    </Link>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </section>

        <section>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="font-display text-lg font-semibold text-forest sm:text-xl">Wishlist</h2>
            <Link
              href="/wishlist"
              className="inline-flex min-h-11 items-center text-xs font-bold uppercase tracking-[0.08em] text-forest underline underline-offset-4"
            >
              View all
            </Link>
          </div>
          {wishlistProducts.length === 0 ? (
            <div className="mt-3 rounded-2xl border border-dashed border-sand bg-white p-6 text-center sm:p-8">
              <p className="text-sm font-semibold text-forest">Nothing saved yet</p>
              <p className="mt-1 text-xs leading-5 text-muted">
                Tap the heart on a product to save it for later.
              </p>
            </div>
          ) : (
            <div className="mt-3 grid gap-4 sm:grid-cols-2 sm:gap-5 xl:grid-cols-3">
              {wishlistProducts.slice(0, 3).map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
