import { createClient, type SupabaseClient } from "@supabase/supabase-js";

type SupabaseConfig = {
  url: string;
  serviceKey: string;
};

function getSupabaseConfig(): SupabaseConfig | null {
  const url =
    process.env.SUPABASE_URL?.trim() ||
    process.env.NEXT_PUBLIC_SUPABASE_URL?.trim();
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY?.trim();
  if (!url || !serviceKey) return null;
  return { url, serviceKey };
}

export function isSupabaseConfigured(): boolean {
  return Boolean(getSupabaseConfig());
}

let cachedClient: SupabaseClient | null = null;
let cachedKey = "";

export function getSupabaseAdmin(): SupabaseClient | null {
  const config = getSupabaseConfig();
  if (!config) return null;
  const cacheKey = `${config.url}|${config.serviceKey}`;
  if (!cachedClient || cachedKey !== cacheKey) {
    cachedClient = createClient(config.url, config.serviceKey, {
      auth: {
        persistSession: false,
        autoRefreshToken: false,
        detectSessionInUrl: false,
      },
    });
    cachedKey = cacheKey;
  }
  return cachedClient;
}

let cachedAuthClient: SupabaseClient | null = null;
let cachedAuthKey = "";

export function getSupabaseAuthClient(): SupabaseClient | null {
  const config = getSupabaseConfig();
  if (!config) return null;
  const anonKey =
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY?.trim() ||
    process.env.SUPABASE_ANON_KEY?.trim();
  if (!anonKey) return null;
  const cacheKey = `${config.url}|${anonKey}`;
  if (!cachedAuthClient || cachedAuthKey !== cacheKey) {
    cachedAuthClient = createClient(config.url, anonKey, {
      auth: {
        persistSession: false,
        autoRefreshToken: false,
        detectSessionInUrl: false,
      },
    });
    cachedAuthKey = cacheKey;
  }
  return cachedAuthClient;
}

export function isMissingTableError(error: { code?: string; message?: string } | null): boolean {
  if (!error) return false;
  if (error.code === "PGRST205" || error.code === "42P01") return true;
  return /could not find the table|relation .* does not exist/i.test(error.message ?? "");
}
