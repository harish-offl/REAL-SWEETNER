import { NextResponse } from "next/server";
import { getOrderByNumber } from "@/lib/server/orders";

export const dynamic = "force-dynamic";

const NO_STORE = { "Cache-Control": "no-store" };

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;
  const order = await getOrderByNumber(id);
  if (!order) {
    return NextResponse.json(
      { message: "Order not found." },
      { status: 404, headers: NO_STORE },
    );
  }
  return NextResponse.json({ order }, { headers: NO_STORE });
}
