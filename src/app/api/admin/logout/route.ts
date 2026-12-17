import { NextResponse } from "next/server";
import {
  ADMIN_COOKIE,
  isSameOrigin,
  sessionCookieOptions,
} from "@/lib/server/admin-auth";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  if (!isSameOrigin(request)) {
    return NextResponse.json({ message: "Request origin is not allowed." }, { status: 403 });
  }
  const options = sessionCookieOptions(request);
  const response = NextResponse.json(
    { ok: true },
    { headers: { "Cache-Control": "no-store" } },
  );
  response.cookies.set(ADMIN_COOKIE, "", { ...options, maxAge: 0 });
  return response;
}
