import { createClient, type SupabaseClient } from "@supabase/supabase-js";

/**
 * Supabase client, configured purely through environment variables.
 * Returns null when they are absent so the app falls back to local demo
 * data (see demo-data.ts) and builds/runs with zero credentials.
 */
const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

export const isSupabaseConfigured = Boolean(url && anonKey);

export const supabase: SupabaseClient | null = isSupabaseConfigured
  ? createClient(url as string, anonKey as string)
  : null;
