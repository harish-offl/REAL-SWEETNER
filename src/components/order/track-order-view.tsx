"use client";

import Link from "next/link";
import { Search, Truck } from "lucide-react";
import { useState } from "react";
import { useStore } from "@/components/providers/store";
import { DemoNote } from "@/components/ui/ui";
import { formatDate, formatINR } from "@/lib/format";
import type { DemoOrder } from "@/lib/types";

const statusCopy: Record<string, string> = {
  pending: "We've received your order and will confirm it shortly.",
  confirmed: "Your order is confirmed and being prepared.",
  packed: "Your order is packed and ready to ship.",
  shipped: "Your order is on the way.",
  delivered: "Your order has been delivered.",
  cancelled: "This order was cancelled.",
};

export function TrackOrderView() {
  const { orders, hydrated } = useStore();
  const [query, setQuery] = useState("");
  const [order, setOrder] = useState<DemoOrder | null>(null);
  const [result, setResult] = useState<"idle" | "loading" | "found" | "missing">("idle");

  const onSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const term = query.trim().toLowerCase();
    if (!term) return;

    const local = orders.find((item) => item.id.toLowerCase() === term);
    if (local) {
      setOrder(local);
      setResult("found");
      return;
    }

    setOrder(null);
    setResult("loading");
    try {
      const response = await fetch(`/api/orders/${encodeURIComponent(term.toUpperCase())}`, {
        cache: "no-store",
      });
      const data = (await response.json()) as { order?: DemoOrder };
      if (response.ok && data.order) {
        setOrder(data.order);
        setResult("found");
      } else {
        setResult("missing");
      }
    } catch {
      setResult("missing");
    }
  };

  return (
    <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:gap-12">
      <div>
        <form onSubmit={onSubmit} className="rounded-3xl border border-line bg-white p-6">
          <label
            htmlFor="track-id"
            className="block text-[10px] font-bold uppercase tracking-[0.16em] text-muted"
          >
            Order ID
          </label>
          <div className="mt-2 flex gap-2">
            <div className="relative flex-1">
              <Search
                className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-muted"
                aria-hidden="true"
              />
              <input
                id="track-id"
                value={query}
                onChange={(event) => {
                  setQuery(event.target.value);
                  setResult("idle");
                }}
                placeholder="e.g. RS-XXXXXXX"
                className="w-full rounded-xl border border-line bg-cream py-3 pl-10 pr-3 text-sm outline-none focus:border-forest/40"
              />
            </div>
            <button
              type="submit"
              disabled={!hydrated || result === "loading" || query.trim() === ""}
              className="rounded-xl bg-forest px-5 py-3 text-[10px] font-bold uppercase tracking-[0.12em] text-white transition hover:bg-forest-dark disabled:opacity-50"
            >
              {result === "loading" ? "Tracking…" : "Track"}
            </button>
          </div>
          <div className="mt-4">
            <DemoNote>
              Tracking finds orders placed in this browser instantly, and any order
              saved to our store by its order ID.
            </DemoNote>
          </div>
        </form>

        {result === "found" && order ? (
          <div className="mt-5 rounded-3xl border border-line bg-white p-6">
            <div className="flex items-center gap-3">
              <span className="grid size-10 place-items-center rounded-full bg-sage text-forest">
                <Truck className="size-5" aria-hidden="true" />
              </span>
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-muted">
                  {order.id}
                </p>
                <p className="font-display text-lg font-semibold text-forest">
                  Status: {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                </p>
              </div>
            </div>
            <p className="mt-3 text-sm leading-6 text-muted">
              {statusCopy[order.status] ?? "We're updating your order status."}
            </p>
            <div className="mt-4 flex flex-wrap gap-x-6 gap-y-1 text-[11px] text-muted">
              <span>Placed {formatDate(order.createdAt)}</span>
              <span>Total {formatINR(order.total)}</span>
              <span>{order.lines.length} item(s)</span>
            </div>
            <Link
              href={`/order/${order.id}`}
              className="mt-4 inline-block text-[11px] font-bold uppercase tracking-[0.14em] text-forest underline underline-offset-4"
            >
              View full order
            </Link>
          </div>
        ) : null}

        {result === "missing" ? (
          <div className="mt-5 rounded-3xl border border-dashed border-sand bg-white p-6">
            <p className="font-display text-lg font-semibold text-forest">
              We couldn&apos;t find that order
            </p>
            <p className="mt-1.5 text-sm text-muted">
              Check the ID and try again. If you placed the order on this browser,
              see your orders below.
            </p>
            <Link
              href="/account"
              className="mt-3 inline-block text-[11px] font-bold uppercase tracking-[0.14em] text-forest underline underline-offset-4"
            >
              See your orders
            </Link>
          </div>
        ) : null}
      </div>

      <aside className="rounded-3xl bg-forest p-6 text-cream lg:sticky lg:top-24 lg:self-start">
        <h2 className="font-display text-xl font-semibold">How tracking works</h2>
        <ol className="mt-4 grid gap-3">
          {[
            "Place your order and note the order ID.",
            "Expect a confirmation once your order is verified.",
            "We pack your products with care.",
            "Tracking details arrive when your order ships.",
          ].map((step, index) => (
            <li key={step} className="flex gap-3 text-sm leading-6 text-cream/70">
              <span className="grid size-6 shrink-0 place-items-center rounded-full bg-lime/15 text-[11px] font-bold text-lime">
                {index + 1}
              </span>
              {step}
            </li>
          ))}
        </ol>
      </aside>
    </div>
  );
}
