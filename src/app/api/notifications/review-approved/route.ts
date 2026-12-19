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
  const rating = record.rating;
  const reviewExcerpt = record.reviewExcerpt;
  const isVerifiedPurchase = record.isVerifiedPurchase;
  const createdAt = record.createdAt;

  if (!id || !customerName || !productName || !rating || !reviewExcerpt) {
    return NextResponse.json(
      { message: "Missing required fields." },
      { status: 400 },
    );
  }

  const ratingNum = Number(rating);
  if (!Number.isFinite(ratingNum) || ratingNum < 1 || ratingNum > 5) {
    return NextResponse.json(
      { message: "Rating must be between 1 and 5." },
      { status: 400 },
    );
  }

  const eventPayload = {
    id,
    type: "review_approved",
    createdAt: createdAt ?? new Date().toISOString(),
    customerName: String(customerName),
    productName: String(productName),
    rating: ratingNum,
    reviewExcerpt: String(reviewExcerpt),
    isVerifiedPurchase: Boolean(isVerifiedPurchase),
  };

  try {
    await supabase.channel("public_notifications").send({
      type: "broadcast",
      event: "review_approved",
      payload: eventPayload,
    });
  } catch (error) {
    console.error("[notifications] Failed to broadcast review_approved:", error);
    return NextResponse.json(
      { message: "Unable to broadcast notification." },
      { status: 500 },
    );
  }

  return NextResponse.json({ ok: true });
}
