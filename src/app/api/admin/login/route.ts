import { NextResponse } from "next/server";
import {
  ADMIN_COOKIE,
  clearAttempts,
  createAdminSessionToken,
  getClientKey,
  isAdminConfigured,
  isRateLimited,
  isSameOrigin,
  recordFailedAttempt,
  sessionCookieOptions,
  verifyAdminPassword,
} from "@/lib/server/admin-auth";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  if (!isSameOrigin(request)) {
    return NextResponse.json({ message: "Request origin is not allowed." }, { status: 403 });
  }
  if (!isAdminConfigured()) {
    return NextResponse.json(
      {
        message:
          "Admin access is not configured on this server. Set ADMIN_PASSWORD and ADMIN_SESSION_SECRET and restart.",
      },
      { status: 503 },
    );
  }

  const clientKey = getClientKey(request);
  if (isRateLimited(clientKey)) {
    return NextResponse.json(
      { message: "Too many attempts. Please wait a few minutes and try again." },
      { status: 429 },
    );
  }

  let password = "";
  try {
    const payload = (await request.json()) as { password?: unknown };
    password = typeof payload.password === "string" ? payload.password : "";
  } catch {
    return NextResponse.json({ message: "Invalid request." }, { status: 400 });
  }

  if (!password || !verifyAdminPassword(password)) {
    recordFailedAttempt(clientKey);
    return NextResponse.json({ message: "Incorrect password." }, { status: 401 });
  }

  clearAttempts(clientKey);
  const token = createAdminSessionToken();
  if (!token) {
    return NextResponse.json({ message: "Unable to start an admin session." }, { status: 500 });
  }
  const response = NextResponse.json(
    { ok: true },
    { headers: { "Cache-Control": "no-store" } },
  );
  response.cookies.set(ADMIN_COOKIE, token, sessionCookieOptions(request));
  return response;
}
