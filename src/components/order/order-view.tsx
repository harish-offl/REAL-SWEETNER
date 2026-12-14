"use client";

import Link from "next/link";
import { CheckCircle2, MapPin, Package, Truck } from "lucide-react";
import { useStore } from "@/components/providers/store";
import { Button, DemoNote } from "@/components/ui/ui";
import { formatDate, formatINR } from "@/lib/format";
import type { OrderStatus } from "@/lib/types";

const timeline: { status: OrderStatus; label: string }[] = [
  { status: "confirmed", label: "Confirmed" },
  { status: "packed", label: "Packed" },
  { status: "shipped", label: "Shipped" },
  { status: "delivered", label: "Delivered" },
];

export function OrderView({ id }: { id: string }) {
  const { orders, hydrated } = useStore();
  const order = orders.find((item) => item.id === id);
  const activeIndex = order
    ? Math.max(0, timeline.findIndex((step) => step.status === order.status))
    : 0;

  if (!hydrated) {
    return <div className="h-72 animate-pulse rounded-3xl bg-sand/40" />;
  }

  if (!order) {
    return (
      <div className="rounded-[2rem] border border-line bg-white px-6 py-16 text-center">
        <h2 className="font-display text-2xl font-semibold text-forest">
          Order not found
        </h2>
        <p className="mt-1.5 text-sm text-muted">
          We couldn&apos;t find this order in this browser. Demo orders are stored locally,
          so they won&apos;t appear on another device.
        </p>
        <div className="mt-5 flex flex-wrap justify-center gap-2">
          <Button href="/track-order" size="md" variant="secondary">
            Track an order
          </Button>
          <Button href="/shop" size="md">
            Continue shopping
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr] lg:gap-8">
      <div className="space-y-5">
        <div className="rounded-3xl border border-line bg-white p-6">
          <div className="flex items-center gap-3">
            <span className="grid size-11 place-items-center rounded-full bg-sage text-moss">
              <CheckCircle2 className="size-5" aria-hidden="true" />
            </span>
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-muted">
                Order confirmed
              </p>
              <h2 className="font-display text-2xl font-semibold text-forest">
                Thank you, {order.customer.name.split(" ")[0]}!
              </h2>
            </div>
          </div>
          <p className="mt-3 text-sm leading-6 text-muted">
            Your order <span className="font-semibold text-forest">{order.id}</span> was
            placed on {formatDate(order.createdAt)}. A confirmation would normally be
            sent to {order.customer.email}.
          </p>

          {order.demo ? (
            <div className="mt-4">
              <DemoNote>
                This is a demo order. No payment was processed and no email was sent.
                Connect Razorpay and Supabase to enable real orders.
              </DemoNote>
            </div>
          ) : null}
        </div>

        <div className="rounded-3xl border border-line bg-white p-6">
          <h3 className="font-display text-lg font-semibold text-forest">Order status</h3>
          <div className="mt-5 grid grid-cols-4 gap-1">
            {timeline.map((step, index) => {
              const done = index <= activeIndex;
              return (
                <div key={step.status} className="flex flex-col items-center text-center">
                  <div className="relative flex w-full items-center justify-center">
                    <span
                      className={`grid size-9 place-items-center rounded-full text-[11px] font-bold ${
                        done ? "bg-forest text-lime" : "bg-sage text-muted"
                      }`}
                    >
                      {index + 1}
                    </span>
                    {index < timeline.length - 1 ? (
                      <span
                        aria-hidden="true"
                        className={`absolute left-[calc(50%+18px)] right-[calc(-50%+18px)] top-1/2 h-0.5 ${
                          index < activeIndex ? "bg-forest" : "bg-sand"
                        }`}
                      />
                    ) : null}
                  </div>
                  <span
                    className={`mt-2 text-[10px] font-semibold ${
                      done ? "text-forest" : "text-muted"
                    }`}
                  >
                    {step.label}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        <div className="rounded-3xl border border-line bg-white p-6">
          <h3 className="font-display text-lg font-semibold text-forest">Items</h3>
          <ul className="mt-3 divide-y divide-line">
            {order.lines.map((line, index) => (
              <li
                key={`${line.productId}-${index}`}
                className="flex items-center justify-between gap-3 py-3"
              >
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-forest">{line.name}</p>
                  <p className="text-[11px] text-muted">
                    {line.variantLabel ? `${line.variantLabel} · ` : ""}Qty {line.quantity}
                  </p>
                </div>
                <span className="text-sm font-semibold text-forest">
                  {formatINR(line.unitPrice * line.quantity)}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <aside className="space-y-4">
        <div className="rounded-3xl border border-line bg-white p-6">
          <h3 className="flex items-center gap-2 font-display text-lg font-semibold text-forest">
            <MapPin className="size-4 text-moss" aria-hidden="true" /> Delivery
          </h3>
          <address className="mt-2 text-sm not-italic leading-6 text-muted">
            {order.customer.name}
            <br />
            {order.customer.address}
            <br />
            {order.customer.city}, {order.customer.state} {order.customer.pincode}
            <br />
            {order.customer.phone}
          </address>
        </div>

        <div className="rounded-3xl border border-line bg-white p-6">
          <h3 className="flex items-center gap-2 font-display text-lg font-semibold text-forest">
            <Package className="size-4 text-moss" aria-hidden="true" /> Summary
          </h3>
          <dl className="mt-3 space-y-2 text-sm">
            <div className="flex justify-between">
              <dt className="text-muted">Subtotal</dt>
              <dd className="text-forest">{formatINR(order.subtotal)}</dd>
            </div>
            {order.discount > 0 ? (
              <div className="flex justify-between text-moss">
                <dt>Discount</dt>
                <dd>− {formatINR(order.discount)}</dd>
              </div>
            ) : null}
            <div className="flex justify-between">
              <dt className="text-muted">Shipping</dt>
              <dd className="text-forest">
                {order.shipping === 0 ? "Free" : formatINR(order.shipping)}
              </dd>
            </div>
            <div className="flex justify-between border-t border-line pt-2 text-base">
              <dt className="font-semibold text-forest">Total</dt>
              <dd className="font-display font-semibold text-forest">
                {formatINR(order.total)}
              </dd>
            </div>
          </dl>
          <p className="mt-2 text-[11px] text-muted">
            Payment: {order.paymentMethod === "cod" ? "Cash on delivery" : "Razorpay"}
            {order.demo ? " (demo)" : ""}
          </p>
        </div>

        <div className="rounded-3xl bg-forest p-5 text-cream">
          <p className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.16em] text-lime">
            <Truck className="size-4" aria-hidden="true" /> What happens next
          </p>
          <p className="mt-2 text-sm leading-6 text-cream/70">
            In a live store, you would receive tracking updates by email and SMS. You can
            revisit this page using your order ID.
          </p>
          <div className="mt-4 grid gap-2">
            <Button href="/track-order" variant="lime" size="sm">
              Track this order
            </Button>
            <Link
              href="/shop"
              className="text-center text-[10px] font-bold uppercase tracking-[0.14em] text-cream/70 underline underline-offset-4"
            >
              Continue shopping
            </Link>
          </div>
        </div>
      </aside>
    </div>
  );
}
