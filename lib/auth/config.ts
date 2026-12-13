const SUPABASE_URL_ENV = 'NEXT_PUBLIC_SUPABASE_URL';
const SUPABASE_ANON_KEY_ENV = 'NEXT_PUBLIC_SUPABASE_ANON_KEY';

export interface SupabasePublicConfig {
  url: string;
  anonKey: string;
}

/**
 * Reads the public Supabase configuration without inventing fallbacks.
 *
 * Auth callers should use the returned value as a capability check. A
 * partially configured environment is treated as unavailable so the app
 * cannot accidentally make a request with incomplete credentials.
 */
export function getSupabasePublicConfig(): SupabasePublicConfig | null {
  const url = process.env[SUPABASE_URL_ENV]?.trim();
  const anonKey = process.env[SUPABASE_ANON_KEY_ENV]?.trim();

  if (!url || !anonKey) {
    return null;
  }

  return { url, anonKey };
}

export function isSupabaseAuthConfigured(): boolean {
  return getSupabasePublicConfig() !== null;
}
