import { NextResponse } from "next/server";
import {
  ADMIN_COOKIE,
  clearAttempts,
  createAdminSessionToken,
  createSupabaseAdminSession,
  getClientKey,
  isAdminConfigured,
  isRateLimited,
  isSameOrigin,
  recordFailedAttempt,
  sessionCookieOptions,
} from "@/lib/server/admin-auth";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  if (!isSameOrigin(request)) {
    return NextResponse.json({ message: "Request origin is not allowed." }, { status: 403 });
  }
  if (!isAdminConfigured()) {
    console.warn(
      "[admin/login] Missing configuration: admin access is not configured on this server (ADMIN_SESSION_SECRET, Supabase URL/service key and anon key are required).",
    );
    return NextResponse.json(
      {
        message:
          "Admin access is not configured on this server. Set Supabase credentials and ADMIN_SESSION_SECRET and restart.",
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

  let email = "";
  let password = "";
  try {
    const payload = (await request.json()) as { username?: unknown; password?: unknown };
    email = typeof payload.username === "string" ? payload.username.trim() : "";
    password = typeof payload.password === "string" ? payload.password : "";
  } catch {
    return NextResponse.json({ message: "Invalid request." }, { status: 400 });
  }

  const supabaseSession =
    Boolean(email && password)
      ? await createSupabaseAdminSession(email, password)
      : null;
  if (!supabaseSession) {
    recordFailedAttempt(clientKey);
    return NextResponse.json(
      { message: "Incorrect email or password." },
      { status: 401 },
    );
  }

  clearAttempts(clientKey);
  const token = createAdminSessionToken(supabaseSession.userId);
  if (!token) {
    return NextResponse.json({ message: "Unable to start an admin session." }, { status: 500 });
  }
  const browserSession = {
    accessToken: supabaseSession.accessToken,
    refreshToken: supabaseSession.refreshToken,
  };
  const response = NextResponse.json(
    { ok: true, session: browserSession },
    { headers: { "Cache-Control": "no-store" } },
  );
  response.cookies.set(ADMIN_COOKIE, token, sessionCookieOptions(request));
  return response;
}
