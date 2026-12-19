"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { CreditCard, Loader2, Lock, ShieldCheck, Truck } from "lucide-react";
import { useStore } from "@/components/providers/store";
import { ProductVisual } from "@/components/ui/product-visual";
import { DemoNote } from "@/components/ui/ui";
import { formatINR } from "@/lib/format";
import { siteConfig } from "@/config/site";
import type { DemoOrder } from "@/lib/types";

const states = [
  "Andhra Pradesh",
  "Assam",
  "Bihar",
  "Chhattisgarh",
  "Delhi",
  "Goa",
  "Gujarat",
  "Haryana",
  "Himachal Pradesh",
  "Jharkhand",
  "Karnataka",
  "Kerala",
  "Madhya Pradesh",
  "Maharashtra",
  "Odisha",
  "Punjab",
  "Rajasthan",
  "Tamil Nadu",
  "Telangana",
  "Uttar Pradesh",
  "Uttarakhand",
  "West Bengal",
];

type FormState = {
  name: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  pincode: string;
  notes: string;
};

const emptyForm: FormState = {
  name: "",
  email: "",
  phone: "",
  address: "",
  city: "",
  state: "Kerala",
  pincode: "",
  notes: "",
};

const inputClass =
  "min-h-11 w-full rounded-xl border border-line bg-white px-3.5 py-2.5 text-base text-ink outline-none transition placeholder:text-muted/60 focus:border-forest/40 sm:text-sm";

export function CheckoutView() {
  const {
    hydrated,
    cartLines,
    cartSubtotal,
    shipping,
    discount,
    total,
    coupon,
    clearCart,
    clearCoupon,
    addOrder,
  } = useStore();
  const router = useRouter();
  const [form, setForm] = useState<FormState>(emptyForm);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [payment, setPayment] = useState<"razorpay" | "cod">("razorpay");
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const set = (key: keyof FormState) => (event: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setForm((current) => ({ ...current, [key]: event.target.value }));
    setErrors((current) => ({ ...current, [key]: undefined }));
  };

  const validate = () => {
    const next: Partial<Record<keyof FormState, string>> = {};
    if (form.name.trim().length < 2) next.name = "Please enter your full name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim()))
      next.email = "Enter a valid email address.";
    if (!/^[0-9]{10}$/.test(form.phone.replace(/[^0-9]/g, "").slice(-10)))
      next.phone = "Enter a valid 10-digit phone number.";
    if (form.address.trim().length < 6) next.address = "Please enter your full address.";
    if (form.city.trim().length < 2) next.city = "Please enter your city.";
    if (!/^[0-9]{6}$/.test(form.pincode.trim())) next.pincode = "Enter a 6-digit PIN code.";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const onSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!validate() || cartLines.length === 0) return;
    setSubmitError(null);
    setSubmitting(true);

    try {
      const response = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customer: {
            name: form.name.trim(),
            email: form.email.trim(),
            phone: form.phone.trim(),
            address: form.address.trim(),
            city: form.city.trim(),
            state: form.state,
            pincode: form.pincode.trim(),
          },
          lines: cartLines.map((line) => ({
            productId: line.productId,
            variantId: line.variantId,
            quantity: line.quantity,
          })),
          couponCode: coupon?.code ?? null,
          paymentMethod: payment,
        }),
      });
      const data = (await response.json()) as {
        message?: string;
        order?: DemoOrder;
      };
      if (!response.ok || !data.order) {
        throw new Error(data.message ?? "Unable to place your order right now.");
      }
      const order = data.order;
      addOrder(order);
      clearCart();
      clearCoupon();
      router.push(`/order/${order.id}`);
    } catch (error) {
      setSubmitError(
        error instanceof Error
          ? error.message
          : "Unable to place your order right now. Please try again.",
      );
      setSubmitting(false);
    }
  };

  if (!hydrated) {
    return <div className="h-72 animate-pulse rounded-3xl bg-sand/40" />;
  }

  if (cartLines.length === 0) {
    return (
      <div className="rounded-2xl border border-line bg-white px-5 py-12 text-center sm:rounded-[2rem] sm:px-6 sm:py-16">
        <h2 className="font-display text-xl font-semibold text-forest sm:text-2xl">
          Your bag is empty
        </h2>
        <p className="mt-1.5 text-sm text-muted">
          Add something sweet before heading to checkout.
        </p>
        <Link
          href="/shop"
          className="mt-5 inline-flex min-h-11 w-full items-center justify-center rounded-full bg-forest px-6 py-3 text-xs font-bold uppercase tracking-[0.08em] text-white sm:w-auto"
        >
          Shop the collection
        </Link>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="grid gap-6 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] lg:gap-10">
      <div className="min-w-0 space-y-5">
        <DemoNote>
          Payments are not live in this environment. Placing an order records it with
          payment pending — no payment is processed. Connect Razorpay for live payments.
        </DemoNote>

        <section className="rounded-2xl border border-line bg-white p-5 sm:rounded-3xl sm:p-6">
          <h2 className="font-display text-lg font-semibold text-forest sm:text-xl">
            Contact &amp; delivery
          </h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <label htmlFor="co-name" className="mb-1.5 block text-xs font-bold uppercase tracking-[0.08em] text-muted">
                Full name
              </label>
              <input id="co-name" name="name" value={form.name} onChange={set("name")} className={inputClass} placeholder="Full name" autoComplete="name" />
              {errors.name ? <p className="mt-1 text-xs text-red-700">{errors.name}</p> : null}
            </div>
            <div>
              <label htmlFor="co-email" className="mb-1.5 block text-xs font-bold uppercase tracking-[0.08em] text-muted">
                Email
              </label>
              <input id="co-email" name="email" type="email" value={form.email} onChange={set("email")} className={inputClass} placeholder="you@example.com" autoComplete="email" />
              {errors.email ? <p className="mt-1 text-xs text-red-700">{errors.email}</p> : null}
            </div>
            <div>
              <label htmlFor="co-phone" className="mb-1.5 block text-xs font-bold uppercase tracking-[0.08em] text-muted">
                Phone
              </label>
              <input id="co-phone" name="phone" type="tel" value={form.phone} onChange={set("phone")} className={inputClass} placeholder="+91 90000 00000" autoComplete="tel" />
              {errors.phone ? <p className="mt-1 text-xs text-red-700">{errors.phone}</p> : null}
            </div>
            <div className="sm:col-span-2">
              <label htmlFor="co-address" className="mb-1.5 block text-xs font-bold uppercase tracking-[0.08em] text-muted">
                Address
              </label>
              <input id="co-address" name="address" value={form.address} onChange={set("address")} className={inputClass} placeholder="House / flat, street, area" autoComplete="street-address" />
              {errors.address ? <p className="mt-1 text-xs text-red-700">{errors.address}</p> : null}
            </div>
            <div>
              <label htmlFor="co-city" className="mb-1.5 block text-xs font-bold uppercase tracking-[0.08em] text-muted">
                City
              </label>
              <input id="co-city" name="city" value={form.city} onChange={set("city")} className={inputClass} placeholder="City" autoComplete="address-level2" />
              {errors.city ? <p className="mt-1 text-xs text-red-700">{errors.city}</p> : null}
            </div>
            <div>
              <label htmlFor="co-state" className="mb-1.5 block text-xs font-bold uppercase tracking-[0.08em] text-muted">
                State
              </label>
              <select id="co-state" name="state" value={form.state} onChange={set("state")} className={inputClass} autoComplete="address-level1">
                {states.map((state) => (
                  <option key={state}>{state}</option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="co-pincode" className="mb-1.5 block text-xs font-bold uppercase tracking-[0.08em] text-muted">
                PIN code
              </label>
              <input id="co-pincode" name="pincode" inputMode="numeric" value={form.pincode} onChange={set("pincode")} className={inputClass} placeholder="6-digit PIN" autoComplete="postal-code" />
              {errors.pincode ? <p className="mt-1 text-xs text-red-700">{errors.pincode}</p> : null}
            </div>
            <div>
              <label htmlFor="co-country" className="mb-1.5 block text-xs font-bold uppercase tracking-[0.08em] text-muted">
                Country
              </label>
              <input id="co-country" value="India" readOnly className={`${inputClass} bg-cream text-muted`} />
            </div>
            <div className="sm:col-span-2">
              <label htmlFor="co-notes" className="mb-1.5 block text-xs font-bold uppercase tracking-[0.08em] text-muted">
                Order notes <span className="font-normal normal-case tracking-normal">(optional)</span>
              </label>
              <textarea id="co-notes" name="notes" rows={2} value={form.notes} onChange={set("notes")} className={inputClass} placeholder="Delivery instructions, gift note…" />
            </div>
          </div>
        </section>

        <section className="rounded-2xl border border-line bg-white p-5 sm:rounded-3xl sm:p-6">
          <h2 className="font-display text-lg font-semibold text-forest sm:text-xl">Payment</h2>
          <div className="mt-4 grid gap-3">
            <button
              type="button"
              onClick={() => setPayment("razorpay")}
              aria-pressed={payment === "razorpay"}
              className={`flex min-h-11 items-start gap-3 rounded-2xl border p-4 text-left transition ${
                payment === "razorpay" ? "border-forest bg-sage/40" : "border-line hover:border-forest/25"
              }`}
            >
              <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-forest text-lime">
                <CreditCard className="size-4" aria-hidden="true" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="flex flex-wrap items-center justify-between gap-1.5">
                  <span className="text-sm font-semibold text-forest">Razorpay</span>
                  <span className="rounded-full bg-lime/60 px-2 py-0.5 text-xs font-bold uppercase tracking-[0.04em] text-forest">
                    Recommended
                  </span>
                </span>
                <span className="mt-1 block text-xs leading-5 text-muted">
                  UPI, cards and net banking via Razorpay. Requires live configuration.
                </span>
              </span>
            </button>
            <button
              type="button"
              onClick={() => setPayment("cod")}
              aria-pressed={payment === "cod"}
              className={`flex min-h-11 items-start gap-3 rounded-2xl border p-4 text-left transition ${
                payment === "cod" ? "border-forest bg-sage/40" : "border-line hover:border-forest/25"
              }`}
            >
              <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-sage text-forest">
                <Truck className="size-4" aria-hidden="true" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-sm font-semibold text-forest">Cash on delivery</span>
                <span className="mt-1 block text-xs leading-5 text-muted">
                  Pay when your order arrives. Availability depends on your PIN code.
                </span>
              </span>
            </button>
          </div>
          <p className="mt-3 flex items-start gap-1.5 text-xs leading-5 text-muted">
            <Lock className="mt-0.5 size-3.5 shrink-0" aria-hidden="true" /> Your details are handled securely.
          </p>
        </section>
      </div>

      <aside className="min-w-0">
        <div className="rounded-2xl border border-line bg-white p-5 sm:rounded-3xl sm:p-6 lg:sticky lg:top-24">
          <h2 className="font-display text-lg font-semibold text-forest sm:text-xl">Order summary</h2>
          <ul className="mt-4 grid max-h-64 gap-3 overflow-y-auto pr-1">
            {cartLines.map((line) => (
              <li key={`${line.productId}-${line.variantId ?? "base"}`} className="flex gap-3">
                <div className="relative shrink-0">
                  <ProductVisual
                    product={line.product}
                    scale={0.32}
                    className="h-16 w-14 rounded-lg"
                  />
                  <span className="absolute -right-1.5 -top-1.5 grid size-6 place-items-center rounded-full bg-forest text-xs font-bold text-white">
                    {line.quantity}
                  </span>
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-xs font-semibold text-forest">{line.product.name}</p>
                  <p className="mt-0.5 text-xs uppercase tracking-[0.06em] text-muted">
                    {line.variantLabel ?? line.product.weight}
                  </p>
                </div>
                <span className="shrink-0 text-xs font-semibold text-forest">{formatINR(line.lineTotal)}</span>
              </li>
            ))}
          </ul>

          <dl className="mt-4 space-y-2 border-t border-line pt-4 text-sm">
            <div className="flex justify-between">
              <dt className="text-muted">Subtotal</dt>
              <dd className="font-semibold text-forest">{formatINR(cartSubtotal)}</dd>
            </div>
            {discount > 0 ? (
              <div className="flex justify-between text-moss">
                <dt>Discount{coupon ? ` (${coupon.code})` : ""}</dt>
                <dd className="font-semibold">− {formatINR(discount)}</dd>
              </div>
            ) : null}
            <div className="flex justify-between">
              <dt className="text-muted">Shipping</dt>
              <dd className="font-semibold text-forest">
                {shipping === 0 ? "Free" : formatINR(shipping)}
              </dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-muted">Taxes</dt>
              <dd className="text-muted">Included</dd>
            </div>
            <div className="flex items-center justify-between border-t border-line pt-3">
              <dt className="font-semibold text-forest">Total</dt>
              <dd className="font-display text-xl font-semibold text-forest">{formatINR(total)}</dd>
            </div>
          </dl>

          <button
            type="submit"
            disabled={submitting}
            className="mt-5 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-full bg-forest px-4 py-3.5 text-center text-xs font-bold uppercase tracking-[0.06em] leading-5 text-white transition hover:bg-forest-dark disabled:opacity-60"
          >
            {submitting ? (
              <Loader2 className="size-4 shrink-0 animate-spin" aria-hidden="true" />
            ) : (
              <ShieldCheck className="size-4 shrink-0" aria-hidden="true" />
            )}
            <span>Place demo order · {formatINR(total)}</span>
          </button>
          {submitError ? (
            <p className="mt-2 text-center text-xs leading-5 text-red-700">{submitError}</p>
          ) : null}
          <p className="mt-2 text-center text-xs leading-5 text-muted">
            No payment will be taken. Demo order only.
          </p>
          <p className="mt-2 text-center text-xs leading-5 text-muted">
            Need help?{" "}
            <a
              href={`mailto:${siteConfig.supportEmail}`}
              className="break-all font-semibold text-forest underline underline-offset-4"
            >
              {siteConfig.supportEmail}
            </a>
          </p>
        </div>
      </aside>
    </form>
  );
}
