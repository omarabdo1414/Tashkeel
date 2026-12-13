import { createClient, type SupabaseClient } from '@supabase/supabase-js';
import { getSupabasePublicConfig } from './config';

export function getSupabaseBrowserClient(): SupabaseClient | null {
  const config = getSupabasePublicConfig();

  return config ? createClient(config.url, config.anonKey) : null;
}
