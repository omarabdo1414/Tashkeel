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
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim();
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY?.trim();

  if (!url || !anonKey) {
    return null;
  }

  return { url, anonKey };
}

export function isSupabaseAuthConfigured(): boolean {
  return getSupabasePublicConfig() !== null;
}
