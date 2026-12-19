import { NextResponse } from "next/server";
import { getAdminIdentity, isSameOrigin } from "@/lib/server/admin-auth";
import { getSupabaseAdmin } from "@/lib/server/supabase";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  if (!isSameOrigin(request)) {
    return NextResponse.json({ message: "Request origin is not allowed." }, { status: 403 });
  }
  const admin = await getAdminIdentity();
  if (!admin) {
    return NextResponse.json({ message: "Unauthorized." }, { status: 401 });
  }
  if (admin.role !== "super_admin" && admin.role !== "order_manager") {
    return NextResponse.json(
      { message: "You do not have permission to publish order notifications." },
      { status: 403 },
    );
  }

  const supabase = getSupabaseAdmin();
  if (!supabase) {
    return NextResponse.json(
      { message: "Supabase is not configured." },
      { status: 503 },
    );
  }

  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return NextResponse.json({ message: "Invalid request body." }, { status: 400 });
  }

  if (!payload || typeof payload !== "object") {
    return NextResponse.json({ message: "Invalid payload." }, { status: 400 });
  }

  const record = payload as Record<string, unknown>;
  const orderNumber = typeof record.id === "string" ? record.id.trim().toUpperCase() : "";
  if (!orderNumber) {
    return NextResponse.json(
      { message: "An order number is required." },
      { status: 400 },
    );
  }

  const { data: order, error: orderError } = await supabase
    .from("orders")
    .select("id, order_number, status, payment_method, payment_status, customer_name, created_at")
    .eq("order_number", orderNumber)
    .maybeSingle();

  if (orderError) {
    console.error("[notifications] Failed to verify order notification.", orderError.message);
    return NextResponse.json(
      { message: "Unable to verify this order right now." },
      { status: 500 },
    );
  }
  if (
    !order ||
    order.status !== "confirmed" ||
    (order.payment_method === "razorpay" && order.payment_status !== "paid")
  ) {
    return NextResponse.json(
      { message: "Only confirmed orders can trigger a purchase notification." },
      { status: 404 },
    );
  }

  const { data: orderItems, error: itemsError } = await supabase
    .from("order_items")
    .select("name, quantity, product_id")
    .eq("order_id", order.id)
    .limit(1);
  if (itemsError) {
    console.error("[notifications] Failed to load confirmed order items.", itemsError.message);
    return NextResponse.json(
      { message: "Unable to load this order's items right now." },
      { status: 500 },
    );
  }
  const firstItem = orderItems?.[0];
  if (!firstItem) {
    return NextResponse.json(
      { message: "This order has no items to announce." },
      { status: 404 },
    );
  }

  let productImage: string | null = null;
  if (firstItem.product_id) {
    const { data: product, error: productError } = await supabase
      .from("products")
      .select("primary_image_url")
      .eq("id", firstItem.product_id)
      .maybeSingle();
    if (productError) {
      console.error("[notifications] Failed to load order product image.", productError.message);
    } else {
      productImage = product?.primary_image_url ?? null;
    }
  }

  const eventPayload = {
    id: order.order_number,
    type: "recent_purchase",
    createdAt: order.created_at,
    customerName: order.customer_name.split(/\s+/)[0] || "A customer",
    productName: firstItem.name,
    productImage,
    quantity: firstItem.quantity,
  };

  try {
    await supabase.channel("public_notifications").send({
      type: "broadcast",
      event: "recent_purchase",
      payload: eventPayload,
    });
  } catch (error) {
    console.error("[notifications] Failed to broadcast recent_purchase:", error);
    return NextResponse.json(
      { message: "Unable to broadcast notification." },
      { status: 500 },
    );
  }

  return NextResponse.json({ ok: true });
}
