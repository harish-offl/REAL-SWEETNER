import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/server/admin-auth";
import { getSupabaseAdmin } from "@/lib/server/supabase";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  const authenticated = await isAdminAuthenticated();
  if (!authenticated) {
    return NextResponse.json({ message: "Unauthorized." }, { status: 401 });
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
  const id = record.id;
  const customerName = record.customerName;
  const productName = record.productName;
  const productImage = record.productImage;
  const quantity = record.quantity;
  const createdAt = record.createdAt;

  if (!id || !customerName || !productName) {
    return NextResponse.json(
      { message: "Missing required fields." },
      { status: 400 },
    );
  }

  const quantityNum = quantity ? Number(quantity) : undefined;
  if (quantityNum !== undefined && (!Number.isFinite(quantityNum) || quantityNum < 1)) {
    return NextResponse.json(
      { message: "Quantity must be a positive number." },
      { status: 400 },
    );
  }

  const eventPayload = {
    id,
    type: "recent_purchase",
    createdAt: createdAt ?? new Date().toISOString(),
    customerName: String(customerName),
    productName: String(productName),
    productImage: productImage ? String(productImage) : null,
    quantity: quantityNum,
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
