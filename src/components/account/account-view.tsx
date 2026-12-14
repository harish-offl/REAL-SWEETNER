"use client";

import Link from "next/link";
import { ArrowRight, Heart, Package, Truck, UserRound } from "lucide-react";
import { useStore } from "@/components/providers/store";
import { ProductCard } from "@/components/product/product-card";
import { Button, DemoNote } from "@/components/ui/ui";
import { products } from "@/lib/data/products";
import { formatDate, formatINR } from "@/lib/format";

export function AccountView() {
  const { orders, wishlist, hydrated } = useStore();
  const wishlistProducts = products.filter((product) => wishlist.includes(product.id));

  return (
    <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-12">
      <aside>
        <div className="rounded-3xl border border-line bg-white p-6">
          <span className="grid size-14 place-items-center rounded-full bg-sage text-forest">
            <UserRound className="size-6" strokeWidth={1.6} aria-hidden="true" />
          </span>
          <h2 className="mt-4 font-display text-xl font-semibold text-forest">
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
              className="flex items-center justify-between rounded-2xl border border-line bg-white px-4 py-3 text-sm font-semibold text-forest transition hover:border-forest/20"
            >
              <span className="flex items-center gap-2.5">
                <IconCmp className="size-4 text-moss" aria-hidden="true" /> {label}
              </span>
              <ArrowRight className="size-4 text-muted" aria-hidden="true" />
            </Link>
          ))}
        </div>
      </aside>

      <div className="space-y-10">
        <section id="orders" className="scroll-mt-24">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-xl font-semibold text-forest">Your orders</h2>
            <Link
              href="/track-order"
              className="text-[10px] font-bold uppercase tracking-[0.14em] text-forest underline underline-offset-4"
            >
              Track an order
            </Link>
          </div>

          {!hydrated ? (
            <div className="mt-4 h-32 animate-pulse rounded-2xl bg-sand/40" />
          ) : orders.length === 0 ? (
            <div className="mt-4 rounded-2xl border border-dashed border-sand bg-white p-8 text-center">
              <p className="text-sm font-semibold text-forest">No orders yet</p>
              <p className="mt-1 text-xs text-muted">
                Orders you place in this browser will appear here.
              </p>
              <Button href="/shop" size="sm" className="mt-4">
                Start shopping
              </Button>
            </div>
          ) : (
            <ul className="mt-4 grid gap-3">
              {orders.map((order) => (
                <li
                  key={order.id}
                  className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-line bg-white p-4"
                >
                  <div>
                    <p className="text-sm font-semibold text-forest">{order.id}</p>
                    <p className="text-[11px] text-muted">
                      {formatDate(order.createdAt)} · {order.lines.length} item(s) ·{" "}
                      {formatINR(order.total)}
                    </p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="rounded-full bg-sage px-2.5 py-1 text-[9px] font-bold uppercase tracking-[0.12em] text-forest">
                      {order.status}
                    </span>
                    <Link
                      href={`/order/${order.id}`}
                      className="text-[10px] font-bold uppercase tracking-[0.12em] text-forest underline underline-offset-4"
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
          <div className="flex items-center justify-between">
            <h2 className="font-display text-xl font-semibold text-forest">Wishlist</h2>
            <Link
              href="/wishlist"
              className="text-[10px] font-bold uppercase tracking-[0.14em] text-forest underline underline-offset-4"
            >
              View all
            </Link>
          </div>
          {wishlistProducts.length === 0 ? (
            <div className="mt-4 rounded-2xl border border-dashed border-sand bg-white p-8 text-center">
              <p className="text-sm font-semibold text-forest">Nothing saved yet</p>
              <p className="mt-1 text-xs text-muted">
                Tap the heart on a product to save it for later.
              </p>
            </div>
          ) : (
            <div className="mt-4 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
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
