import { NextResponse } from "next/server";
import { getAdminIdentity, isSameOrigin } from "@/lib/server/admin-auth";
import { getSupabaseAdmin, isMissingTableError } from "@/lib/server/supabase";

export const dynamic = "force-dynamic";

const NO_STORE = { "Cache-Control": "no-store" };

export async function POST(request: Request) {
  if (!isSameOrigin(request)) {
    return NextResponse.json({ message: "Request origin is not allowed." }, { status: 403 });
  }
  const admin = await getAdminIdentity();
  if (!admin) {
    return NextResponse.json({ message: "Unauthorized." }, { status: 401 });
  }
  if (admin.role !== "super_admin" && admin.role !== "review_manager") {
    return NextResponse.json(
      { message: "You do not have permission to verify reviews." },
      { status: 403, headers: NO_STORE },
    );
  }

  let payload: { email?: unknown; productPurchased?: unknown };
  try {
    payload = (await request.json()) as typeof payload;
  } catch {
    return NextResponse.json({ message: "Invalid request." }, { status: 400 });
  }

  const email = typeof payload.email === "string" ? payload.email.trim().toLowerCase() : "";
  const productPurchased =
    typeof payload.productPurchased === "string" ? payload.productPurchased.trim() : "";
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !productPurchased) {
    return NextResponse.json(
      { message: "A valid customer email and product are required." },
      { status: 400 },
    );
  }

  const supabase = getSupabaseAdmin();
  if (!supabase) {
    return NextResponse.json(
      { message: "Supabase is not configured for order record checks." },
      { status: 503, headers: NO_STORE },
    );
  }

  const { data: orders, error: ordersError } = await supabase
    .from("orders")
    .select("id, order_number, status, created_at")
    .eq("email", email)
    .neq("status", "cancelled")
    .order("created_at", { ascending: false })
    .limit(50);

  if (ordersError) {
    if (isMissingTableError(ordersError)) {
      return NextResponse.json(
        { matched: false, message: "Order records storage is not set up yet." },
        { status: 200, headers: NO_STORE },
      );
    }
    console.error("[admin/reviews] Failed to query orders.", ordersError.message);
    return NextResponse.json(
      { message: "Unable to check order records right now." },
      { status: 500, headers: NO_STORE },
    );
  }

  if (!orders || orders.length === 0) {
    return NextResponse.json(
      { matched: false, message: "No non-cancelled order found for this email." },
      { status: 200, headers: NO_STORE },
    );
  }

  const orderIds = orders.map((order) => String(order.id));
  const { data: items, error: itemsError } = await supabase
    .from("order_items")
    .select("order_id, name")
    .in("order_id", orderIds)
    .eq("name", productPurchased);

  if (itemsError) {
    if (isMissingTableError(itemsError)) {
      return NextResponse.json(
        { matched: false, message: "Order item records storage is not set up yet." },
        { status: 200, headers: NO_STORE },
      );
    }
    console.error("[admin/reviews] Failed to query order items.", itemsError.message);
    return NextResponse.json(
      { message: "Unable to check order records right now." },
      { status: 500, headers: NO_STORE },
    );
  }

  const matchedItem = (items ?? []).find((item) => item.order_id);
  if (!matchedItem) {
    return NextResponse.json(
      {
        matched: false,
        message: "No order for this email includes the selected product.",
      },
      { status: 200, headers: NO_STORE },
    );
  }

  const matchedOrder =
    orders.find((order) => String(order.id) === String(matchedItem.order_id)) ?? null;

  return NextResponse.json(
    {
      matched: true,
      orderNumber: matchedOrder?.order_number ?? null,
      message: matchedOrder?.order_number
        ? `Matched order ${matchedOrder.order_number}.`
        : "Matched an order record.",
    },
    { status: 200, headers: NO_STORE },
  );
}
