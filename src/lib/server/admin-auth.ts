import crypto from "node:crypto";
import { cookies } from "next/headers";
import { getSupabaseAdmin, getSupabaseAuthClient } from "@/lib/server/supabase";
import type { AdminRole } from "@/lib/types";

export const ADMIN_COOKIE = "rs_admin_session";
const SESSION_TTL_MS = 8 * 60 * 60 * 1000;

type AdminSession = {
  sub: string;
  iat: number;
  exp: number;
};

const ADMIN_ROLES: AdminRole[] = [
  "super_admin",
  "content_manager",
  "order_manager",
  "review_manager",
];
const USER_ID_PATTERN =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

function isAdminRole(value: unknown): value is AdminRole {
  return ADMIN_ROLES.some((role) => role === value);
}

function getSigningSecret(): string | null {
  const secret = process.env.ADMIN_SESSION_SECRET?.trim();
  if (secret && secret.length >= 16) return secret;
  if (process.env.NODE_ENV !== "production") return "dev-only-admin-session-secret";
  return null;
}

export function isAdminConfigured(): boolean {
  if (!getSigningSecret()) return false;
  return Boolean(getSupabaseAdmin() && getSupabaseAuthClient());
}

function base64url(value: Buffer | string): string {
  return Buffer.from(value)
    .toString("base64")
    .replace(/\+/g, "-")
    .replace(/\//g, "_")
    .replace(/=+$/, "");
}

function fromBase64url(value: string): Buffer {
  const padded = value.replace(/-/g, "+").replace(/_/g, "/");
  return Buffer.from(padded.padEnd(Math.ceil(padded.length / 4) * 4, "="), "base64");
}

function sign(payload: string, secret: string): string {
  return base64url(crypto.createHmac("sha256", secret).update(payload).digest());
}

export function createAdminSessionToken(userId: string): string | null {
  const secret = getSigningSecret();
  if (!secret || !USER_ID_PATTERN.test(userId)) return null;
  const now = Date.now();
  const session: AdminSession = { sub: userId, iat: now, exp: now + SESSION_TTL_MS };
  const payload = base64url(JSON.stringify(session));
  return `${payload}.${sign(payload, secret)}`;
}

function readAdminSessionToken(token: string | undefined | null): AdminSession | null {
  if (!token) return null;
  const secret = getSigningSecret();
  if (!secret) return null;
  const [payload, signature] = token.split(".");
  if (!payload || !signature) return null;
  const expected = sign(payload, secret);
  const sigBuffer = Buffer.from(signature);
  const expectedBuffer = Buffer.from(expected);
  if (sigBuffer.length !== expectedBuffer.length) return null;
  if (!crypto.timingSafeEqual(sigBuffer, expectedBuffer)) return null;
  try {
    const parsed = JSON.parse(fromBase64url(payload).toString("utf8")) as Partial<AdminSession>;
    if (
      typeof parsed.sub !== "string" ||
      !USER_ID_PATTERN.test(parsed.sub) ||
      typeof parsed.iat !== "number" ||
      typeof parsed.exp !== "number" ||
      parsed.exp <= Date.now()
    ) {
      return null;
    }
    return { sub: parsed.sub, iat: parsed.iat, exp: parsed.exp };
  } catch {
    return null;
  }
}

export function verifyAdminSessionToken(token: string | undefined | null): boolean {
  return readAdminSessionToken(token) !== null;
}

export type AdminSupabaseSession = {
  accessToken: string;
  refreshToken: string;
  userId: string;
};

export async function createSupabaseAdminSession(
  email: string,
  password: string,
): Promise<AdminSupabaseSession | null> {
  if (!email.includes("@") || !password) {
    console.warn("[admin-auth] Rejected login: email must contain '@' and a password is required.");
    return null;
  }
  const authClient = getSupabaseAuthClient();
  const adminClient = getSupabaseAdmin();
  if (!authClient || !adminClient) {
    console.warn(
      "[admin-auth] Missing configuration: Supabase admin clients are not configured (SUPABASE_URL/SUPABASE_SERVICE_ROLE_KEY or NEXT_PUBLIC_SUPABASE_ANON_KEY/SUPABASE_ANON_KEY are required).",
    );
    return null;
  }

  const { data, error } = await authClient.auth.signInWithPassword({
    email: email.trim().toLowerCase(),
    password,
  });

  if (error) {
    if (error.status === 429) {
      console.warn("[admin-auth] Supabase sign-in rate limited (HTTP 429).");
    } else if (error.code === "invalid_credentials") {
      console.warn("[admin-auth] Invalid email or password (Supabase auth error code: invalid_credentials).");
    } else {
      console.warn(
        `[admin-auth] Supabase sign-in Auth error (status ${error.status ?? "unknown"}, code ${error.code ?? "unknown"}): ${error.message ?? "unknown error"}`,
      );
    }
    return null;
  }
  const user = data.user;
  const session = data.session;
  if (!user || !session?.access_token || !session.refresh_token) {
    console.warn("[admin-auth] Supabase sign-in succeeded but no user or session was returned.");
    return null;
  }

  const { data: adminUser, error: adminError } = await adminClient
    .from("admin_users")
    .select("user_id, role")
    .eq("user_id", user.id)
    .maybeSingle();

  if (adminError) {
    console.error("[admin-auth] Failed to check admin access (admin_users query error):", adminError.message);
    return null;
  }
  if (!adminUser || !isAdminRole(adminUser.role)) {
    console.warn("[admin-auth] Admin authorization failed: authenticated Supabase user is not listed in public.admin_users.");
    return null;
  }

  return {
    accessToken: session.access_token,
    refreshToken: session.refresh_token,
    userId: user.id,
  };
}

export type AdminIdentity = {
  userId: string;
  role: AdminRole;
};

export async function getAdminIdentity(): Promise<AdminIdentity | null> {
  const store = await cookies();
  const session = readAdminSessionToken(store.get(ADMIN_COOKIE)?.value);
  const adminClient = getSupabaseAdmin();
  if (!session || !adminClient) return null;

  const { data, error } = await adminClient
    .from("admin_users")
    .select("role")
    .eq("user_id", session.sub)
    .maybeSingle();

  if (error) {
    console.error("[admin-auth] Failed to verify admin permissions.", error.message);
    return null;
  }
  if (!data || !isAdminRole(data.role)) return null;

  return { userId: session.sub, role: data.role };
}

export async function isAdminAuthenticated(): Promise<boolean> {
  return (await getAdminIdentity()) !== null;
}

export function sessionCookieOptions(request: Request): {
  httpOnly: true;
  sameSite: "lax";
  secure: boolean;
  path: string;
  maxAge: number;
} {
  const forwardedProto = request.headers.get("x-forwarded-proto");
  const isHttps =
    forwardedProto === "https" || new URL(request.url).protocol === "https:";
  return {
    httpOnly: true,
    sameSite: "lax",
    secure: isHttps,
    path: "/",
    maxAge: Math.floor(SESSION_TTL_MS / 1000),
  };
}

export function isSameOrigin(request: Request): boolean {
  const origin = request.headers.get("origin");
  if (!origin) return true;
  try {
    const originHost = new URL(origin).host;
    const requestHost = request.headers.get("host");
    return Boolean(requestHost) && originHost === requestHost;
  } catch {
    return false;
  }
}

const attempts = new Map<string, { count: number; resetAt: number }>();
const MAX_ATTEMPTS = 5;
const WINDOW_MS = 5 * 60 * 1000;

export function getClientKey(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  return (
    request.headers.get("x-real-ip") ||
    forwarded?.split(",")[0]?.trim() ||
    "local"
  );
}

export function isRateLimited(key: string): boolean {
  const entry = attempts.get(key);
  if (!entry) return false;
  if (Date.now() > entry.resetAt) {
    attempts.delete(key);
    return false;
  }
  return entry.count >= MAX_ATTEMPTS;
}

export function recordFailedAttempt(key: string): void {
  const entry = attempts.get(key);
  if (!entry || Date.now() > entry.resetAt) {
    attempts.set(key, { count: 1, resetAt: Date.now() + WINDOW_MS });
  } else {
    entry.count += 1;
  }
}

export function clearAttempts(key: string): void {
  attempts.delete(key);
}
