import { NextResponse } from "next/server";
import {
  buildDemoOrder,
  createOrderInSupabase,
  OrderError,
} from "@/lib/server/orders";
import { getSupabaseAdmin } from "@/lib/server/supabase";

export async function POST(request: Request) {
  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return NextResponse.json({ message: "Invalid request." }, { status: 400 });
  }

  if (!getSupabaseAdmin()) {
    try {
      const order = buildDemoOrder(payload);
      return NextResponse.json({ ok: true, demo: true, order });
    } catch (error) {
      if (error instanceof OrderError) {
        return NextResponse.json(
          { message: error.message },
          { status: error.status },
        );
      }
      console.error("[orders] Failed to build demo order.", error);
      return NextResponse.json(
        { message: "Unable to place your order right now. Please try again." },
        { status: 500 },
      );
    }
  }

  try {
    const order = await createOrderInSupabase(payload);
    return NextResponse.json({ ok: true, demo: Boolean(order.demo), order });
  } catch (error) {
    if (error instanceof OrderError) {
      return NextResponse.json(
        { message: error.message },
        { status: error.status },
      );
    }
    console.error("[orders] Unexpected error while creating order.", error);
    return NextResponse.json(
      { message: "Unable to place your order right now. Please try again." },
      { status: 500 },
    );
  }
}
