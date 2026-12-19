import { NextResponse } from "next/server";
import { getAdminIdentity, isSameOrigin } from "@/lib/server/admin-auth";
import { getComplianceData } from "@/lib/server/compliance-store";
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
  if (admin.role !== "super_admin" && admin.role !== "review_manager") {
    return NextResponse.json(
      { message: "You do not have permission to publish review notifications." },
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
  const id = typeof record.id === "string" ? record.id.trim() : "";
  if (!id) {
    return NextResponse.json(
      { message: "A review ID is required." },
      { status: 400 },
    );
  }

  const review = getComplianceData().reviews.find(
    (entry) => entry.id === id && entry.status === "APPROVED",
  );
  if (!review) {
    return NextResponse.json(
      { message: "Only an approved review can be broadcast." },
      { status: 404 },
    );
  }

  const customerName = review.customerName.split(/\s+/)[0] || "A customer";
  const reviewExcerpt = review.description.replace(/\s+/g, " ").trim().slice(0, 160);
  const eventPayload = {
    id: review.id,
    type: "review_approved",
    createdAt: review.approvedAt ?? review.reviewDate,
    customerName,
    productName: review.productPurchased,
    rating: review.rating,
    reviewExcerpt,
    isVerifiedPurchase: review.verifiedPurchase,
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
