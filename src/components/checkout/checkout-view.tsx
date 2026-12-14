"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { CreditCard, Loader2, Lock, ShieldCheck, Truck } from "lucide-react";
import { useStore } from "@/components/providers/store";
import { ProductVisual } from "@/components/ui/product-visual";
import { DemoNote } from "@/components/ui/ui";
import { formatINR } from "@/lib/format";
import { siteConfig } from "@/lib/site";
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
  "w-full rounded-xl border border-line bg-white px-3.5 py-2.5 text-sm text-ink outline-none transition placeholder:text-muted/60 focus:border-forest/40";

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

  const onSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!validate() || cartLines.length === 0) return;
    setSubmitting(true);

    const id = `RS-${Date.now().toString(36).toUpperCase()}${Math.floor(Math.random() * 90 + 10)}`;
    const order: DemoOrder = {
      id,
      createdAt: new Date().toISOString(),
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
        name: line.product.name,
        variantLabel: line.variantLabel,
        quantity: line.quantity,
        unitPrice: line.unitPrice,
      })),
      subtotal: cartSubtotal,
      shipping,
      discount,
      total,
      paymentMethod: payment,
      status: "confirmed",
      demo: true,
    };

    window.setTimeout(() => {
      addOrder(order);
      clearCart();
      clearCoupon();
      router.push(`/order/${id}`);
    }, 600);
  };

  if (!hydrated) {
    return <div className="h-72 animate-pulse rounded-3xl bg-sand/40" />;
  }

  if (cartLines.length === 0) {
    return (
      <div className="rounded-[2rem] border border-line bg-white px-6 py-16 text-center">
        <h2 className="font-display text-2xl font-semibold text-forest">
          Your bag is empty
        </h2>
        <p className="mt-1.5 text-sm text-muted">
          Add something sweet before heading to checkout.
        </p>
        <Link
          href="/shop"
          className="mt-5 inline-flex rounded-full bg-forest px-6 py-3.5 text-[11px] font-bold uppercase tracking-[0.14em] text-white"
        >
          Shop the collection
        </Link>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:gap-10">
      <div className="space-y-5">
        <DemoNote>
          Payments are not live in this environment. Placing an order creates a demo
          order stored in this browser — no payment is processed. Connect Razorpay for
          live payments.
        </DemoNote>

        <section className="rounded-3xl border border-line bg-white p-5 sm:p-6">
          <h2 className="font-display text-xl font-semibold text-forest">
            Contact & delivery
          </h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <label htmlFor="co-name" className="mb-1.5 block text-[10px] font-bold uppercase tracking-[0.16em] text-muted">
                Full name
              </label>
              <input id="co-name" name="name" value={form.name} onChange={set("name")} className={inputClass} placeholder="Full name" autoComplete="name" />
              {errors.name ? <p className="mt-1 text-[11px] text-red-700">{errors.name}</p> : null}
            </div>
            <div>
              <label htmlFor="co-email" className="mb-1.5 block text-[10px] font-bold uppercase tracking-[0.16em] text-muted">
                Email
              </label>
              <input id="co-email" name="email" type="email" value={form.email} onChange={set("email")} className={inputClass} placeholder="you@example.com" autoComplete="email" />
              {errors.email ? <p className="mt-1 text-[11px] text-red-700">{errors.email}</p> : null}
            </div>
            <div>
              <label htmlFor="co-phone" className="mb-1.5 block text-[10px] font-bold uppercase tracking-[0.16em] text-muted">
                Phone
              </label>
              <input id="co-phone" name="phone" type="tel" value={form.phone} onChange={set("phone")} className={inputClass} placeholder="+91 90000 00000" autoComplete="tel" />
              {errors.phone ? <p className="mt-1 text-[11px] text-red-700">{errors.phone}</p> : null}
            </div>
            <div className="sm:col-span-2">
              <label htmlFor="co-address" className="mb-1.5 block text-[10px] font-bold uppercase tracking-[0.16em] text-muted">
                Address
              </label>
              <input id="co-address" name="address" value={form.address} onChange={set("address")} className={inputClass} placeholder="House / flat, street, area" autoComplete="street-address" />
              {errors.address ? <p className="mt-1 text-[11px] text-red-700">{errors.address}</p> : null}
            </div>
            <div>
              <label htmlFor="co-city" className="mb-1.5 block text-[10px] font-bold uppercase tracking-[0.16em] text-muted">
                City
              </label>
              <input id="co-city" name="city" value={form.city} onChange={set("city")} className={inputClass} placeholder="City" autoComplete="address-level2" />
              {errors.city ? <p className="mt-1 text-[11px] text-red-700">{errors.city}</p> : null}
            </div>
            <div>
              <label htmlFor="co-state" className="mb-1.5 block text-[10px] font-bold uppercase tracking-[0.16em] text-muted">
                State
              </label>
              <select id="co-state" name="state" value={form.state} onChange={set("state")} className={inputClass} autoComplete="address-level1">
                {states.map((state) => (
                  <option key={state}>{state}</option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="co-pincode" className="mb-1.5 block text-[10px] font-bold uppercase tracking-[0.16em] text-muted">
                PIN code
              </label>
              <input id="co-pincode" name="pincode" inputMode="numeric" value={form.pincode} onChange={set("pincode")} className={inputClass} placeholder="6-digit PIN" autoComplete="postal-code" />
              {errors.pincode ? <p className="mt-1 text-[11px] text-red-700">{errors.pincode}</p> : null}
            </div>
            <div>
              <label htmlFor="co-country" className="mb-1.5 block text-[10px] font-bold uppercase tracking-[0.16em] text-muted">
                Country
              </label>
              <input id="co-country" value="India" readOnly className={`${inputClass} bg-cream text-muted`} />
            </div>
            <div className="sm:col-span-2">
              <label htmlFor="co-notes" className="mb-1.5 block text-[10px] font-bold uppercase tracking-[0.16em] text-muted">
                Order notes <span className="font-normal normal-case tracking-normal">(optional)</span>
              </label>
              <textarea id="co-notes" name="notes" rows={2} value={form.notes} onChange={set("notes")} className={inputClass} placeholder="Delivery instructions, gift note…" />
            </div>
          </div>
        </section>

        <section className="rounded-3xl border border-line bg-white p-5 sm:p-6">
          <h2 className="font-display text-xl font-semibold text-forest">Payment</h2>
          <div className="mt-4 grid gap-2.5">
            <button
              type="button"
              onClick={() => setPayment("razorpay")}
              className={`flex items-start gap-3 rounded-2xl border p-4 text-left transition ${
                payment === "razorpay" ? "border-forest bg-sage/40" : "border-line hover:border-forest/25"
              }`}
            >
              <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-forest text-lime">
                <CreditCard className="size-4" aria-hidden="true" />
              </span>
              <span className="flex-1">
                <span className="flex items-center justify-between">
                  <span className="text-sm font-semibold text-forest">Razorpay</span>
                  <span className="rounded-full bg-lime/60 px-2 py-0.5 text-[8px] font-bold uppercase tracking-[0.12em] text-forest">
                    Recommended
                  </span>
                </span>
                <span className="mt-0.5 block text-[11px] text-muted">
                  UPI, cards and net banking via Razorpay. Requires live configuration.
                </span>
              </span>
            </button>
            <button
              type="button"
              onClick={() => setPayment("cod")}
              className={`flex items-start gap-3 rounded-2xl border p-4 text-left transition ${
                payment === "cod" ? "border-forest bg-sage/40" : "border-line hover:border-forest/25"
              }`}
            >
              <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-sage text-forest">
                <Truck className="size-4" aria-hidden="true" />
              </span>
              <span className="flex-1">
                <span className="block text-sm font-semibold text-forest">Cash on delivery</span>
                <span className="mt-0.5 block text-[11px] text-muted">
                  Pay when your order arrives. Availability depends on your PIN code.
                </span>
              </span>
            </button>
          </div>
          <p className="mt-3 flex items-center gap-1.5 text-[10px] text-muted">
            <Lock className="size-3" aria-hidden="true" /> Your details are handled securely.
          </p>
        </section>
      </div>

      <aside>
        <div className="sticky top-24 rounded-3xl border border-line bg-white p-5 sm:p-6">
          <h2 className="font-display text-xl font-semibold text-forest">Order summary</h2>
          <ul className="mt-4 grid max-h-64 gap-3 overflow-y-auto pr-1">
            {cartLines.map((line) => (
              <li key={`${line.productId}-${line.variantId ?? "base"}`} className="flex gap-3">
                <div className="relative shrink-0">
                  <ProductVisual
                    product={line.product}
                    scale={0.32}
                    className="h-16 w-14 rounded-lg"
                  />
                  <span className="absolute -right-1.5 -top-1.5 grid size-5 place-items-center rounded-full bg-forest text-[9px] font-bold text-white">
                    {line.quantity}
                  </span>
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-xs font-semibold text-forest">{line.product.name}</p>
                  <p className="text-[10px] uppercase tracking-[0.1em] text-muted">
                    {line.variantLabel ?? line.product.weight}
                  </p>
                </div>
                <span className="text-xs font-semibold text-forest">{formatINR(line.lineTotal)}</span>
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
            className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-forest px-6 py-4 text-[11px] font-bold uppercase tracking-[0.14em] text-white transition hover:bg-forest-dark disabled:opacity-60"
          >
            {submitting ? (
              <Loader2 className="size-4 animate-spin" aria-hidden="true" />
            ) : (
              <ShieldCheck className="size-4" aria-hidden="true" />
            )}
            Place demo order · {formatINR(total)}
          </button>
          <p className="mt-2 text-center text-[10px] text-muted">
            No payment will be taken. Demo order only.
          </p>
          <p className="mt-3 text-center text-[10px] text-muted">
            Need help? <a href={`mailto:${siteConfig.supportEmail}`} className="underline">{siteConfig.supportEmail}</a>
          </p>
        </div>
      </aside>
    </form>
  );
}
