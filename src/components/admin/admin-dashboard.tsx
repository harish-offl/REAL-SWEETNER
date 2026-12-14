"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import {
  AlertTriangle,
  ArrowUpRight,
  BadgeCheck,
  Download,
  LayoutDashboard,
  Lock,
  LogOut,
  Package,
  Settings,
  ShoppingCart,
  Tag,
  Users,
} from "lucide-react";
import { useStore } from "@/components/providers/store";
import { products } from "@/lib/data/products";
import { coupons, certifications } from "@/lib/data/content";
import { formatDate, formatINR } from "@/lib/format";
import { siteConfig } from "@/lib/site";
import type { DemoOrder, OrderStatus } from "@/lib/types";

const ADMIN_KEY = process.env.NEXT_PUBLIC_ADMIN_DEMO_KEY ?? "demo-admin";
const SESSION_KEY = "rs.admin.unlocked";
const LOW_STOCK = 25;

const statuses: OrderStatus[] = [
  "pending",
  "confirmed",
  "packed",
  "shipped",
  "delivered",
  "cancelled",
];

const tabs = [
  { id: "overview", label: "Overview", icon: LayoutDashboard },
  { id: "orders", label: "Orders", icon: ShoppingCart },
  { id: "products", label: "Products", icon: Package },
  { id: "customers", label: "Customers", icon: Users },
  { id: "coupons", label: "Coupons", icon: Tag },
  { id: "content", label: "Content", icon: BadgeCheck },
  { id: "settings", label: "Settings", icon: Settings },
] as const;

type TabId = (typeof tabs)[number]["id"];

function downloadOrders(orders: DemoOrder[]) {
  const header = ["Order ID", "Date", "Customer", "Email", "Items", "Total", "Status", "Demo"];
  const rows = orders.map((order) => [
    order.id,
    formatDate(order.createdAt),
    order.customer.name,
    order.customer.email,
    String(order.lines.length),
    String(order.total),
    order.status,
    order.demo ? "yes" : "no",
  ]);
  const csv = [header, ...rows]
    .map((row) => row.map((cell) => `"${String(cell).replace(/"/g, '""')}"`).join(","))
    .join("\n");
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = `real-sweetner-orders-${Date.now()}.csv`;
  anchor.click();
  URL.revokeObjectURL(url);
}

export function AdminDashboard() {
  const { orders, updateOrderStatus, hydrated } = useStore();
  const [unlocked, setUnlocked] = useState(false);
  const [passcode, setPasscode] = useState("");
  const [error, setError] = useState("");
  const [tab, setTab] = useState<TabId>("overview");

  useEffect(() => {
    const timer = window.setTimeout(() => {
      if (window.sessionStorage.getItem(SESSION_KEY) === "1") setUnlocked(true);
    }, 0);
    return () => window.clearTimeout(timer);
  }, []);

  const customers = useMemo(() => {
    const map = new Map<string, { name: string; email: string; orders: number; total: number }>();
    for (const order of orders) {
      const key = order.customer.email.toLowerCase();
      const existing = map.get(key);
      if (existing) {
        existing.orders += 1;
        existing.total += order.total;
      } else {
        map.set(key, {
          name: order.customer.name,
          email: order.customer.email,
          orders: 1,
          total: order.total,
        });
      }
    }
    return [...map.values()];
  }, [orders]);

  const revenue = orders.reduce((sum, order) => sum + order.total, 0);
  const lowStock = products.filter((product) => product.stock < LOW_STOCK);

  const unlock = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (passcode.trim() === ADMIN_KEY) {
      window.sessionStorage.setItem(SESSION_KEY, "1");
      setUnlocked(true);
      setError("");
    } else {
      setError("Incorrect passcode. Try the demo passcode shown below.");
    }
  };

  const lock = () => {
    window.sessionStorage.removeItem(SESSION_KEY);
    setUnlocked(false);
    setPasscode("");
  };

  if (!unlocked) {
    return (
      <div className="mx-auto w-full max-w-md rounded-[2rem] border border-line bg-white p-7 shadow-card">
        <span className="mx-auto grid size-14 place-items-center rounded-full bg-forest text-lime">
          <Lock className="size-6" aria-hidden="true" />
        </span>
        <h2 className="mt-4 text-center font-display text-2xl font-semibold text-forest">
          Admin access
        </h2>
        <p className="mt-1.5 text-center text-sm text-muted">
          Enter the passcode to open the demo dashboard.
        </p>
        <form onSubmit={unlock} className="mt-5 grid gap-2.5">
          <label htmlFor="admin-passcode" className="sr-only">
            Passcode
          </label>
          <input
            id="admin-passcode"
            type="password"
            value={passcode}
            onChange={(event) => {
              setPasscode(event.target.value);
              setError("");
            }}
            placeholder="Passcode"
            className="w-full rounded-xl border border-line bg-cream px-4 py-3 text-sm outline-none focus:border-forest/40"
          />
          <button
            type="submit"
            className="rounded-full bg-forest px-6 py-3.5 text-[11px] font-bold uppercase tracking-[0.14em] text-white transition hover:bg-forest-dark"
          >
            Unlock dashboard
          </button>
        </form>
        {error ? <p className="mt-2 text-center text-xs text-red-700">{error}</p> : null}
        <p className="mt-4 rounded-xl border border-dashed border-sand bg-cream px-3 py-2 text-center text-[11px] text-muted">
          Demo passcode: <span className="font-bold text-forest">{ADMIN_KEY}</span>
        </p>
        <p className="mt-2 text-center text-[10px] text-muted">
          This is a demo gate, not production authentication. Set{" "}
          <code className="text-forest">NEXT_PUBLIC_ADMIN_DEMO_KEY</code> to change it.
        </p>
      </div>
    );
  }

  const stats = [
    { label: "Demo revenue", value: formatINR(revenue), note: `${orders.length} orders` },
    { label: "Orders", value: String(orders.length), note: "stored in this browser" },
    { label: "Products", value: String(products.length), note: `${lowStock.length} low stock` },
    { label: "Customers", value: String(customers.length), note: "from demo orders" },
  ];

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-dashed border-sand bg-cream px-4 py-3">
        <p className="flex items-center gap-2 text-[11px] text-muted">
          <AlertTriangle className="size-4 shrink-0 text-amber" aria-hidden="true" />
          Demo admin — data is stored locally in this browser and is not secured for
          production.
        </p>
        <button
          type="button"
          onClick={lock}
          className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.12em] text-forest"
        >
          <LogOut className="size-3.5" aria-hidden="true" /> Lock
        </button>
      </div>

      <div className="mt-5 grid gap-6 lg:grid-cols-[220px_1fr]">
        <aside>
          <nav aria-label="Admin sections" className="no-scrollbar flex gap-1 overflow-x-auto lg:grid lg:gap-1">
            {tabs.map(({ id, label, icon: IconCmp }) => (
              <button
                key={id}
                type="button"
                onClick={() => setTab(id)}
                className={`flex shrink-0 items-center gap-2.5 rounded-xl px-3.5 py-2.5 text-left text-sm font-semibold transition ${
                  tab === id ? "bg-forest text-white" : "text-ink/70 hover:bg-forest/5"
                }`}
              >
                <IconCmp
                  className={`size-4 ${tab === id ? "text-lime" : "text-moss"}`}
                  aria-hidden="true"
                />
                {label}
              </button>
            ))}
          </nav>
        </aside>

        <div className="min-w-0">
          {tab === "overview" ? (
            <div>
              <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
                {stats.map((stat) => (
                  <div key={stat.label} className="rounded-2xl border border-line bg-white p-4">
                    <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-muted">
                      {stat.label}
                    </p>
                    <p className="mt-1 font-display text-2xl font-semibold text-forest">
                      {stat.value}
                    </p>
                    <p className="text-[10px] text-muted">{stat.note}</p>
                  </div>
                ))}
              </div>

              <div className="mt-5 grid gap-4 lg:grid-cols-2">
                <div className="rounded-2xl border border-line bg-white p-4">
                  <h3 className="font-display text-lg font-semibold text-forest">Recent orders</h3>
                  {orders.length === 0 ? (
                    <p className="mt-2 text-xs text-muted">No demo orders yet.</p>
                  ) : (
                    <ul className="mt-3 divide-y divide-line">
                      {orders.slice(0, 5).map((order) => (
                        <li key={order.id} className="flex items-center justify-between py-2.5">
                          <div>
                            <p className="text-xs font-semibold text-forest">{order.id}</p>
                            <p className="text-[10px] text-muted">
                              {order.customer.name} · {formatDate(order.createdAt)}
                            </p>
                          </div>
                          <span className="text-xs font-semibold text-forest">
                            {formatINR(order.total)}
                          </span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
                <div className="rounded-2xl border border-line bg-white p-4">
                  <h3 className="font-display text-lg font-semibold text-forest">Low stock</h3>
                  {lowStock.length === 0 ? (
                    <p className="mt-2 text-xs text-muted">All products are above the threshold.</p>
                  ) : (
                    <ul className="mt-3 divide-y divide-line">
                      {lowStock.slice(0, 5).map((product) => (
                        <li key={product.id} className="flex items-center justify-between py-2.5">
                          <span className="text-xs font-semibold text-forest">
                            {product.shortName}
                          </span>
                          <span className="inline-flex items-center gap-1 rounded-full bg-amber/15 px-2 py-0.5 text-[10px] font-bold text-amber">
                            {product.stock} left
                          </span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
            </div>
          ) : null}

          {tab === "orders" ? (
            <div className="rounded-2xl border border-line bg-white">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line p-4">
                <h3 className="font-display text-lg font-semibold text-forest">
                  Orders ({orders.length})
                </h3>
                <button
                  type="button"
                  onClick={() => downloadOrders(orders)}
                  disabled={orders.length === 0}
                  className="inline-flex items-center gap-1.5 rounded-full border border-line px-3 py-2 text-[10px] font-bold uppercase tracking-[0.12em] text-forest disabled:opacity-50"
                >
                  <Download className="size-3.5" aria-hidden="true" /> Export CSV
                </button>
              </div>
              {!hydrated ? (
                <div className="h-24 animate-pulse bg-sand/30" />
              ) : orders.length === 0 ? (
                <p className="p-6 text-sm text-muted">
                  No orders yet. Place a demo order from the checkout to see it here.
                </p>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[720px] text-left text-sm">
                    <thead>
                      <tr className="border-b border-line text-[10px] uppercase tracking-[0.12em] text-muted">
                        <th className="p-3">Order</th>
                        <th className="p-3">Customer</th>
                        <th className="p-3">Total</th>
                        <th className="p-3">Status</th>
                        <th className="p-3">View</th>
                      </tr>
                    </thead>
                    <tbody>
                      {orders.map((order) => (
                        <tr key={order.id} className="border-b border-line/60 last:border-0">
                          <td className="p-3">
                            <p className="font-semibold text-forest">{order.id}</p>
                            <p className="text-[10px] text-muted">
                              {formatDate(order.createdAt)}
                            </p>
                          </td>
                          <td className="p-3">
                            <p className="text-forest">{order.customer.name}</p>
                            <p className="text-[10px] text-muted">{order.customer.email}</p>
                          </td>
                          <td className="p-3 font-semibold text-forest">
                            {formatINR(order.total)}
                          </td>
                          <td className="p-3">
                            <select
                              value={order.status}
                              onChange={(event) =>
                                updateOrderStatus(order.id, event.target.value as OrderStatus)
                              }
                              aria-label={`Status for ${order.id}`}
                              className="rounded-lg border border-line bg-cream px-2 py-1.5 text-xs capitalize outline-none focus:border-forest/40"
                            >
                              {statuses.map((status) => (
                                <option key={status} value={status}>
                                  {status}
                                </option>
                              ))}
                            </select>
                          </td>
                          <td className="p-3">
                            <Link
                              href={`/order/${order.id}`}
                              className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-[0.1em] text-forest"
                            >
                              Open <ArrowUpRight className="size-3" aria-hidden="true" />
                            </Link>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          ) : null}

          {tab === "products" ? (
            <div className="rounded-2xl border border-line bg-white">
              <div className="border-b border-line p-4">
                <h3 className="font-display text-lg font-semibold text-forest">
                  Products ({products.length})
                </h3>
                <p className="mt-1 text-[11px] text-muted">
                  Inventory snapshot. Connect Supabase to edit prices, stock and images.
                </p>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full min-w-[680px] text-left text-sm">
                  <thead>
                    <tr className="border-b border-line text-[10px] uppercase tracking-[0.12em] text-muted">
                      <th className="p-3">Product</th>
                      <th className="p-3">Category</th>
                      <th className="p-3">Price</th>
                      <th className="p-3">Stock</th>
                      <th className="p-3">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {products.map((product) => (
                      <tr key={product.id} className="border-b border-line/60 last:border-0">
                        <td className="p-3 font-semibold text-forest">{product.shortName}</td>
                        <td className="p-3 text-muted">{product.category}</td>
                        <td className="p-3 text-forest">{formatINR(product.price)}</td>
                        <td className="p-3">
                          <span
                            className={`inline-flex rounded-full px-2 py-0.5 text-[10px] font-bold ${
                              product.stock < LOW_STOCK
                                ? "bg-amber/15 text-amber"
                                : "bg-sage text-forest"
                            }`}
                          >
                            {product.stock}
                          </span>
                        </td>
                        <td className="p-3">
                          {product.inStock ? (
                            <span className="text-[10px] font-bold uppercase tracking-[0.1em] text-moss">
                              Active
                            </span>
                          ) : (
                            <span className="text-[10px] font-bold uppercase tracking-[0.1em] text-red-600">
                              Out of stock
                            </span>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ) : null}

          {tab === "customers" ? (
            <div className="rounded-2xl border border-line bg-white">
              <div className="border-b border-line p-4">
                <h3 className="font-display text-lg font-semibold text-forest">
                  Customers ({customers.length})
                </h3>
                <p className="mt-1 text-[11px] text-muted">
                  Derived from demo orders stored in this browser.
                </p>
              </div>
              {customers.length === 0 ? (
                <p className="p-6 text-sm text-muted">No customers yet.</p>
              ) : (
                <ul className="divide-y divide-line">
                  {customers.map((customer) => (
                    <li
                      key={customer.email}
                      className="flex flex-wrap items-center justify-between gap-2 p-4"
                    >
                      <div>
                        <p className="text-sm font-semibold text-forest">{customer.name}</p>
                        <p className="text-[11px] text-muted">{customer.email}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-semibold text-forest">
                          {formatINR(customer.total)}
                        </p>
                        <p className="text-[10px] text-muted">{customer.orders} order(s)</p>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ) : null}

          {tab === "coupons" ? (
            <div className="rounded-2xl border border-line bg-white p-4">
              <h3 className="font-display text-lg font-semibold text-forest">
                Coupons ({coupons.length})
              </h3>
              <p className="mt-1 text-[11px] text-muted">
                These coupons are live in the demo store. Edit them in{" "}
                <code className="text-forest">lib/data/content.ts</code>.
              </p>
              <ul className="mt-3 grid gap-2">
                {coupons.map((coupon) => (
                  <li
                    key={coupon.code}
                    className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-cream px-4 py-3"
                  >
                    <div>
                      <p className="text-sm font-bold tracking-wide text-forest">
                        {coupon.code}
                      </p>
                      <p className="text-[11px] text-muted">{coupon.description}</p>
                    </div>
                    <span className="rounded-full bg-sage px-2.5 py-1 text-[9px] font-bold uppercase tracking-[0.12em] text-forest">
                      {coupon.active ? "Active" : "Inactive"}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}

          {tab === "content" ? (
            <div className="space-y-4">
              <div className="rounded-2xl border border-line bg-white p-4">
                <h3 className="font-display text-lg font-semibold text-forest">
                  Certifications ({certifications.length})
                </h3>
                <p className="mt-1 text-[11px] text-muted">
                  Upload verified documents before showing them on the storefront.
                </p>
                <ul className="mt-3 grid gap-2">
                  {certifications.map((certificate) => (
                    <li
                      key={certificate.id}
                      className="flex items-center justify-between gap-2 rounded-xl bg-cream px-3 py-2.5"
                    >
                      <span className="text-xs font-semibold text-forest">
                        {certificate.title}
                      </span>
                      <span className="rounded-full bg-amber/15 px-2 py-0.5 text-[9px] font-bold uppercase tracking-[0.1em] text-amber">
                        {certificate.status}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="rounded-2xl border border-line bg-white p-4">
                <h3 className="font-display text-lg font-semibold text-forest">
                  Storefront content
                </h3>
                <p className="mt-1 text-[11px] text-muted">
                  Homepage sections, recipes and FAQs currently live in the codebase.
                  A full CMS is the next integration step.
                </p>
              </div>
            </div>
          ) : null}

          {tab === "settings" ? (
            <div className="rounded-2xl border border-line bg-white p-4">
              <h3 className="font-display text-lg font-semibold text-forest">Store settings</h3>
              <dl className="mt-3 grid gap-2 text-sm">
                {[
                  ["Brand", siteConfig.name],
                  ["Support email", siteConfig.supportEmail],
                  ["Phone", siteConfig.phone],
                  ["Free shipping threshold", formatINR(siteConfig.shipping.freeThreshold)],
                  ["Flat shipping rate", formatINR(siteConfig.shipping.flatRate)],
                  ["Currency", "INR"],
                  ["Admin passcode", ADMIN_KEY],
                ].map(([label, value]) => (
                  <div
                    key={label}
                    className="flex flex-wrap items-center justify-between gap-2 border-b border-line pb-2"
                  >
                    <dt className="text-muted">{label}</dt>
                    <dd className="font-semibold text-forest">{value}</dd>
                  </div>
                ))}
              </dl>
              <p className="mt-3 text-[11px] text-muted">
                Edit these values in <code className="text-forest">src/lib/site.ts</code>.
                Set <code className="text-forest">NEXT_PUBLIC_ADMIN_DEMO_KEY</code> to
                change the demo passcode.
              </p>
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
}
