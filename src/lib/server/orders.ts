import crypto from "node:crypto";
import { findCoupon } from "@/lib/data/content";
import { getProductById } from "@/lib/data/products";
import { siteConfig } from "@/config/site";
import type { DemoOrder } from "@/lib/types";
import { getSupabaseAdmin, isMissingTableError } from "@/lib/server/supabase";

export class OrderError extends Error {
  status: number;
  constructor(message: string, status = 400) {
    super(message);
    this.name = "OrderError";
    this.status = status;
  }
}

type PricedLine = {
  productId: string;
  name: string;
  variantLabel?: string;
  quantity: number;
  unitPrice: number;
  lineTotal: number;
};

type PricedOrder = {
  customer: DemoOrder["customer"];
  lines: PricedLine[];
  couponCode: string | null;
  paymentMethod: DemoOrder["paymentMethod"];
  subtotal: number;
  shipping: number;
  discount: number;
  total: number;
};

type OrderRow = {
  id: string;
  order_number: string;
  email: string;
  phone: string;
  customer_name: string;
  address_line1: string;
  city: string;
  state: string;
  pincode: string;
  subtotal: number;
  shipping: number;
  discount: number;
  total: number;
  payment_method: DemoOrder["paymentMethod"];
  status: DemoOrder["status"];
  is_demo: boolean;
  created_at: string;
};

type OrderItemRow = {
  product_id: string | null;
  name: string;
  variant_label: string | null;
  quantity: number;
  unit_price: number;
};

function asRecord(value: unknown): Record<string, unknown> {
  return value && typeof value === "object" && !Array.isArray(value)
    ? (value as Record<string, unknown>)
    : {};
}

function text(value: unknown): string {
  return typeof value === "string" ? value.trim() : "";
}

function generateOrderNumber(): string {
  return `RS-${crypto.randomBytes(6).toString("hex").toUpperCase()}`;
}

export function parseAndPriceOrder(input: unknown): PricedOrder {
  const root = asRecord(input);
  const customerRaw = asRecord(root.customer);

  const name = text(customerRaw.name);
  const email = text(customerRaw.email).toLowerCase();
  const phone = text(customerRaw.phone);
  const address = text(customerRaw.address);
  const city = text(customerRaw.city);
  const state = text(customerRaw.state);
  const pincode = text(customerRaw.pincode);

  if (name.length < 2) throw new OrderError("Please enter your full name.");
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    throw new OrderError("Enter a valid email address.");
  }
  if (phone.replace(/[^0-9]/g, "").length < 10) {
    throw new OrderError("Enter a valid 10-digit phone number.");
  }
  if (address.length < 6) throw new OrderError("Please enter your full address.");
  if (city.length < 2) throw new OrderError("Please enter your city.");
  if (state.length < 2) throw new OrderError("Please select your state.");
  if (!/^[0-9]{6}$/.test(pincode)) throw new OrderError("Enter a 6-digit PIN code.");

  const rawLines = Array.isArray(root.lines) ? root.lines : [];
  if (rawLines.length === 0) throw new OrderError("Your bag is empty.");
  if (rawLines.length > 50) throw new OrderError("Too many items in a single order.");

  const merged = new Map<
    string,
    { productId: string; variantId: string; quantity: number }
  >();
  for (const rawLine of rawLines) {
    const line = asRecord(rawLine);
    const productId = text(line.productId);
    const variantId = text(line.variantId);
    const quantity = Number(line.quantity);
    if (!productId) throw new OrderError("An item in your bag is invalid.");
    if (!Number.isInteger(quantity) || quantity < 1) {
      throw new OrderError("Item quantities must be whole numbers.");
    }
    const key = `${productId}|${variantId}`;
    const existing = merged.get(key);
    if (existing) {
      existing.quantity += quantity;
    } else {
      merged.set(key, { productId, variantId, quantity });
    }
  }

  const lines: PricedLine[] = [];
  for (const item of merged.values()) {
    const product = getProductById(item.productId);
    if (!product) throw new OrderError("One of your items is no longer available.");
    if (!product.inStock) {
      throw new OrderError(`${product.name} is currently out of stock.`);
    }
    const variant = item.variantId
      ? product.variants?.find((entry) => entry.id === item.variantId)
      : undefined;
    if (item.variantId && !variant) {
      throw new OrderError(`The selected option for ${product.name} is invalid.`);
    }
    if (variant && !variant.inStock) {
      throw new OrderError(`${product.name} (${variant.label}) is out of stock.`);
    }
    if (item.quantity > product.stock) {
      throw new OrderError(
        `Only ${product.stock} of ${product.name} available right now.`,
      );
    }
    const unitPrice = variant?.price ?? product.price;
    lines.push({
      productId: product.id,
      name: product.name,
      variantLabel: variant?.label,
      quantity: item.quantity,
      unitPrice,
      lineTotal: unitPrice * item.quantity,
    });
  }

  const subtotal = lines.reduce((sum, line) => sum + line.lineTotal, 0);

  const couponCode = text(root.couponCode).toUpperCase() || null;
  let discount = 0;
  if (couponCode) {
    const coupon = findCoupon(couponCode);
    if (!coupon) throw new OrderError("That coupon code isn't valid.");
    if (subtotal < coupon.minSubtotal) {
      throw new OrderError(`Add more to reach the minimum for ${coupon.code}.`);
    }
    const value =
      coupon.type === "percent"
        ? Math.round((subtotal * coupon.value) / 100)
        : coupon.value;
    discount = Math.min(value, subtotal);
  }

  const shipping =
    subtotal === 0
      ? 0
      : subtotal >= siteConfig.shipping.freeThreshold
        ? 0
        : siteConfig.shipping.flatRate;

  const paymentRaw = text(root.paymentMethod);
  if (paymentRaw !== "razorpay" && paymentRaw !== "cod") {
    throw new OrderError("Please choose a valid payment method.");
  }
  const paymentMethod: DemoOrder["paymentMethod"] = paymentRaw;

  const total = Math.max(0, subtotal - discount) + shipping;

  return {
    customer: { name, email, phone, address, city, state, pincode },
    lines,
    couponCode: couponCode ? findCoupon(couponCode)?.code ?? null : null,
    paymentMethod,
    subtotal,
    shipping,
    discount,
    total,
  };
}

export function buildDemoOrder(input: unknown): DemoOrder {
  const priced = parseAndPriceOrder(input);
  return {
    id: generateOrderNumber(),
    createdAt: new Date().toISOString(),
    customer: priced.customer,
    lines: priced.lines.map((line) => ({
      productId: line.productId,
      name: line.name,
      variantLabel: line.variantLabel,
      quantity: line.quantity,
      unitPrice: line.unitPrice,
    })),
    subtotal: priced.subtotal,
    shipping: priced.shipping,
    discount: priced.discount,
    total: priced.total,
    paymentMethod: priced.paymentMethod,
    status: "confirmed",
    demo: true,
  };
}

export async function createOrderInSupabase(input: unknown): Promise<DemoOrder> {
  const supabase = getSupabaseAdmin();
  if (!supabase) throw new OrderError("Supabase is not configured.", 503);

  const priced = parseAndPriceOrder(input);
  const orderNumber = generateOrderNumber();
  const isDemo = priced.paymentMethod === "razorpay";

  const { data: orderData, error: orderError } = await supabase
    .from("orders")
    .insert({
      order_number: orderNumber,
      email: priced.customer.email,
      phone: priced.customer.phone,
      customer_name: priced.customer.name,
      shipping_name: priced.customer.name,
      address_line1: priced.customer.address,
      address_line2: null,
      city: priced.customer.city,
      state: priced.customer.state,
      pincode: priced.customer.pincode,
      subtotal: priced.subtotal,
      shipping: priced.shipping,
      discount: priced.discount,
      total: priced.total,
      currency: siteConfig.currency,
      coupon_code: priced.couponCode,
      payment_method: priced.paymentMethod,
      payment_status: "pending",
      status: "confirmed",
      is_demo: isDemo,
    })
    .select("id, order_number, status, created_at, is_demo")
    .single();

  if (orderError || !orderData) {
    if (isMissingTableError(orderError)) {
      console.error("[orders] Supabase tables are missing.", orderError?.message);
      throw new OrderError(
        "Orders storage is not set up yet. Run supabase/schema.sql in the Supabase SQL editor.",
        503,
      );
    }
    console.error("[orders] Failed to create order.", orderError?.message);
    throw new OrderError("Unable to save your order right now. Please try again.", 500);
  }

  const orderId = String(orderData.id);
  const { error: itemsError } = await supabase.from("order_items").insert(
    priced.lines.map((line) => ({
      order_id: orderId,
      product_id: null,
      variant_id: null,
      name: line.name,
      variant_label: line.variantLabel ?? null,
      quantity: line.quantity,
      unit_price: line.unitPrice,
      line_total: line.lineTotal,
    })),
  );

  if (itemsError) {
    await supabase.from("orders").delete().eq("id", orderId);
    console.error("[orders] Failed to create order items.", itemsError.message);
    throw new OrderError("Unable to save your order right now. Please try again.", 500);
  }

  // Broadcast recent purchase notification for social proof (privacy-safe).
  try {
    const firstProduct = priced.lines[0];
    const firstName = priced.customer.name.split(" ")[0] || "A customer";
    await supabase.channel("public_notifications").send({
      type: "broadcast",
      event: "recent_purchase",
      payload: {
        id: orderNumber,
        type: "recent_purchase",
        createdAt: new Date().toISOString(),
        customerName: firstName,
        productName: firstProduct.name,
        productImage: null,
        quantity: firstProduct.quantity,
      },
    });
  } catch (broadcastError) {
    // Non-fatal: order is saved even if broadcast fails.
    console.error("[orders] Failed to broadcast purchase notification:", broadcastError);
  }

  return {
    id: String(orderData.order_number ?? orderNumber),
    createdAt: String(orderData.created_at ?? new Date().toISOString()),
    customer: priced.customer,
    lines: priced.lines.map((line) => ({
      productId: line.productId,
      name: line.name,
      variantLabel: line.variantLabel,
      quantity: line.quantity,
      unitPrice: line.unitPrice,
    })),
    subtotal: priced.subtotal,
    shipping: priced.shipping,
    discount: priced.discount,
    total: priced.total,
    paymentMethod: priced.paymentMethod,
    status: (orderData.status as DemoOrder["status"]) ?? "confirmed",
    demo: Boolean(orderData.is_demo),
  };
}

function mapOrderRow(row: OrderRow, items: OrderItemRow[]): DemoOrder {
  return {
    id: row.order_number,
    createdAt: row.created_at,
    customer: {
      name: row.customer_name,
      email: row.email,
      phone: row.phone,
      address: row.address_line1,
      city: row.city,
      state: row.state,
      pincode: row.pincode,
    },
    lines: items.map((item) => ({
      productId: item.product_id ?? "",
      name: item.name,
      variantLabel: item.variant_label ?? undefined,
      quantity: item.quantity,
      unitPrice: item.unit_price,
    })),
    subtotal: row.subtotal,
    shipping: row.shipping,
    discount: row.discount,
    total: row.total,
    paymentMethod: row.payment_method,
    status: row.status,
    demo: row.is_demo,
  };
}

export async function getOrderByNumber(orderNumber: string): Promise<DemoOrder | null> {
  const supabase = getSupabaseAdmin();
  if (!supabase) return null;
  const normalized = orderNumber.trim().toUpperCase();
  if (!/^RS-[A-Z0-9]+$/.test(normalized)) return null;

  const { data: orderRows, error } = await supabase
    .from("orders")
    .select(
      "id, order_number, email, phone, customer_name, address_line1, city, state, pincode, subtotal, shipping, discount, total, payment_method, status, is_demo, created_at",
    )
    .eq("order_number", normalized)
    .limit(1);

  if (error) {
    if (!isMissingTableError(error)) {
      console.error("[orders] Failed to load order.", error.message);
    }
    return null;
  }
  const row = (orderRows?.[0] ?? null) as OrderRow | null;
  if (!row) return null;

  const { data: itemRows, error: itemsError } = await supabase
    .from("order_items")
    .select("product_id, name, variant_label, quantity, unit_price")
    .eq("order_id", row.id);

  if (itemsError) {
    console.error("[orders] Failed to load order items.", itemsError.message);
  }

  return mapOrderRow(row, (itemRows ?? []) as OrderItemRow[]);
}
