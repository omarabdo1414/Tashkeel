import { createBrowserClient } from '@supabase/ssr';
import type { SupabaseClient } from '@supabase/supabase-js';
import { getSupabasePublicConfig } from './config';

let browserClient: SupabaseClient | null = null;
let browserClientConfig: string | null = null;

export function getSupabaseBrowserClient(): SupabaseClient | null {
  const config = getSupabasePublicConfig();
  if (!config) {
    browserClient = null;
    browserClientConfig = null;
    return null;
  }

  const configKey = `${config.url}\u0000${config.anonKey}`;
  if (!browserClient || browserClientConfig !== configKey) {
    browserClient = createBrowserClient(config.url, config.anonKey);
    browserClientConfig = configKey;
  }
  return browserClient;
}
