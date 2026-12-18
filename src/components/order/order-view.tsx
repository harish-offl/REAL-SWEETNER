"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { CheckCircle2, MapPin, Package, Truck } from "lucide-react";
import { useStore } from "@/components/providers/store";
import { Button, DemoNote } from "@/components/ui/ui";
import { formatDate, formatINR } from "@/lib/format";
import type { DemoOrder, OrderStatus } from "@/lib/types";

const timeline: { status: OrderStatus; label: string }[] = [
  { status: "confirmed", label: "Confirmed" },
  { status: "packed", label: "Packed" },
  { status: "shipped", label: "Shipped" },
  { status: "delivered", label: "Delivered" },
];

export function OrderView({ id }: { id: string }) {
  const { orders, hydrated } = useStore();
  const localOrder = orders.find((item) => item.id === id);
  const [remote, setRemote] = useState<{
    id: string;
    order: DemoOrder | null;
  } | null>(null);

  useEffect(() => {
    if (!hydrated || localOrder) return;
    let cancelled = false;
    fetch(`/api/orders/${encodeURIComponent(id)}`, { cache: "no-store" })
      .then(async (response) => {
        if (!response.ok) return null;
        return (await response.json()) as { order?: DemoOrder };
      })
      .then((data) => {
        if (cancelled) return;
        setRemote({ id, order: data?.order ?? null });
      })
      .catch(() => {
        if (cancelled) return;
        setRemote({ id, order: null });
      });
    return () => {
      cancelled = true;
    };
  }, [hydrated, localOrder, id]);

  const lookupDone = remote?.id === id;
  const remoteOrder = remote?.id === id ? remote.order : null;
  const order = localOrder ?? remoteOrder;
  const activeIndex = order
    ? Math.max(0, timeline.findIndex((step) => step.status === order.status))
    : 0;

  if (!hydrated || (!localOrder && !lookupDone)) {
    return <div className="h-72 animate-pulse rounded-3xl bg-sand/40" />;
  }

  if (!order) {
    return (
      <div className="rounded-2xl border border-line bg-white px-5 py-12 text-center sm:rounded-[2rem] sm:px-6 sm:py-16">
        <h2 className="font-display text-xl font-semibold text-forest sm:text-2xl">
          Order not found
        </h2>
        <p className="mt-1.5 text-sm leading-6 text-muted">
          We couldn&apos;t find this order. Check the order ID and try again, or contact
          support if you need help.
        </p>
        <div className="mt-5 flex flex-col justify-center gap-3 sm:flex-row">
          <Button href="/track-order" size="md" variant="secondary" className="w-full sm:w-auto">
            Track an order
          </Button>
          <Button href="/shop" size="md" className="w-full sm:w-auto">
            Continue shopping
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] lg:gap-8">
      <div className="min-w-0 space-y-5">
        <div className="rounded-2xl border border-line bg-white p-5 sm:rounded-3xl sm:p-6">
          <div className="flex items-start gap-3">
            <span className="grid size-11 shrink-0 place-items-center rounded-full bg-sage text-moss">
              <CheckCircle2 className="size-5" aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <p className="text-xs font-bold uppercase tracking-[0.08em] text-muted">
                Order confirmed
              </p>
              <h2 className="mt-0.5 break-words font-display text-xl font-semibold text-forest sm:text-2xl">
                Thank you, {order.customer.name.split(" ")[0]}!
              </h2>
            </div>
          </div>
          <p className="mt-3 break-words text-sm leading-6 text-muted">
            Your order <span className="font-semibold text-forest">{order.id}</span> was
            placed on {formatDate(order.createdAt)}. A confirmation would normally be
            sent to {order.customer.email}.
          </p>

          {order.demo ? (
            <div className="mt-4">
              <DemoNote>
                This is a demo order. No payment was processed and no email was sent.
                Connect Razorpay to enable live payments.
              </DemoNote>
            </div>
          ) : null}
        </div>

        <div className="rounded-2xl border border-line bg-white p-5 sm:rounded-3xl sm:p-6">
          <h3 className="font-display text-lg font-semibold text-forest">Order status</h3>
          <div className="mt-5 grid grid-cols-4 gap-1">
            {timeline.map((step, index) => {
              const done = index <= activeIndex;
              return (
                <div key={step.status} className="flex flex-col items-center text-center">
                  <div className="relative flex w-full items-center justify-center">
                    <span
                      className={`grid size-9 place-items-center rounded-full text-xs font-bold ${
                        done ? "bg-forest text-lime" : "bg-sage text-muted"
                      }`}
                    >
                      {index + 1}
                    </span>
                    {index < timeline.length - 1 ? (
                      <span
                        aria-hidden="true"
                        className={`absolute left-[calc(50%+20px)] right-[calc(-50%+20px)] top-1/2 h-0.5 ${
                          index < activeIndex ? "bg-forest" : "bg-sand"
                        }`}
                      />
                    ) : null}
                  </div>
                  <span
                    className={`mt-2 text-[11px] font-semibold leading-4 sm:text-xs ${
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

        <div className="rounded-2xl border border-line bg-white p-5 sm:rounded-3xl sm:p-6">
          <h3 className="font-display text-lg font-semibold text-forest">Items</h3>
          <ul className="mt-3 divide-y divide-line">
            {order.lines.map((line, index) => (
              <li
                key={`${line.productId}-${index}`}
                className="flex items-start justify-between gap-3 py-3"
              >
                <div className="min-w-0">
                  <p className="break-words text-sm font-semibold text-forest">{line.name}</p>
                  <p className="mt-0.5 text-xs leading-5 text-muted">
                    {line.variantLabel ? `${line.variantLabel} · ` : ""}Qty {line.quantity}
                  </p>
                </div>
                <span className="shrink-0 text-sm font-semibold text-forest">
                  {formatINR(line.unitPrice * line.quantity)}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <aside className="min-w-0 space-y-4">
        <div className="rounded-2xl border border-line bg-white p-5 sm:rounded-3xl sm:p-6">
          <h3 className="flex items-center gap-2 font-display text-lg font-semibold text-forest">
            <MapPin className="size-4 shrink-0 text-moss" aria-hidden="true" /> Delivery
          </h3>
          <address className="mt-2 break-words text-sm not-italic leading-6 text-muted">
            {order.customer.name}
            <br />
            {order.customer.address}
            <br />
            {order.customer.city}, {order.customer.state} {order.customer.pincode}
            <br />
            {order.customer.phone}
          </address>
        </div>

        <div className="rounded-2xl border border-line bg-white p-5 sm:rounded-3xl sm:p-6">
          <h3 className="flex items-center gap-2 font-display text-lg font-semibold text-forest">
            <Package className="size-4 shrink-0 text-moss" aria-hidden="true" /> Summary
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
          <p className="mt-2 text-xs leading-5 text-muted">
            Payment: {order.paymentMethod === "cod" ? "Cash on delivery" : "Razorpay"}
            {order.demo ? " (demo)" : ""}
          </p>
        </div>

        <div className="rounded-2xl bg-forest p-5 text-cream sm:rounded-3xl">
          <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.08em] text-lime">
            <Truck className="size-4 shrink-0" aria-hidden="true" /> What happens next
          </p>
          <p className="mt-2 text-sm leading-6 text-cream/70">
            In a live store, you would receive tracking updates by email and SMS. You can
            revisit this page using your order ID.
          </p>
          <div className="mt-4 grid gap-2">
            <Button href="/track-order" variant="lime" size="sm" className="w-full">
              Track this order
            </Button>
            <Link
              href="/shop"
              className="inline-flex min-h-11 items-center justify-center text-center text-xs font-bold uppercase tracking-[0.08em] text-cream/70 underline underline-offset-4"
            >
              Continue shopping
            </Link>
          </div>
        </div>
      </aside>
    </div>
  );
}
