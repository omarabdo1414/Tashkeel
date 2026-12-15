import { createServerClient } from '@supabase/ssr';
import { cookies } from 'next/headers';
import { getSupabasePublicConfig } from './config';

export async function getSupabaseServerClient() {
  const config = getSupabasePublicConfig();
  if (!config) {
    return null;
  }

  const cookieStore = await cookies();
  return createServerClient(config.url, config.anonKey, {
    cookies: {
      getAll() {
        return cookieStore.getAll();
      },
      setAll(cookiesToSet) {
        try {
          cookiesToSet.forEach(({ name, value, options }) => cookieStore.set(name, value, options));
        } catch {
          // Server components cannot always write cookies; middleware refreshes them.
        }
      },
    },
  });
}

export async function getSupabaseServerUser() {
  const supabase = await getSupabaseServerClient();
  if (!supabase) return null;

  const { data, error } = await supabase.auth.getUser();
  return error ? null : data.user;
}

export type ApplicationRole = 'admin' | 'moderator' | 'instructor' | 'student';

export async function getSupabaseProfile() {
  const supabase = await getSupabaseServerClient();
  if (!supabase) return null;

  const { data: authData, error: authError } = await supabase.auth.getUser();
  if (authError || !authData.user) return null;

  const { data, error } = await supabase
    .from('users')
    .select('id, email, display_name, role')
    .eq('id', authData.user.id)
    .maybeSingle();

  if (error || !data) return null;
  return {
    id: data.id as string,
    email: data.email as string,
    displayName: (data.display_name as string | null) || authData.user.email || '',
    role: data.role as ApplicationRole,
  };
}
