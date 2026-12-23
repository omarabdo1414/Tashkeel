import { createServerClient } from '@supabase/ssr';
import { isAuthSessionMissingError } from '@supabase/supabase-js';
import { cookies } from 'next/headers';
import { getSupabasePublicConfig } from './config';
import { isApplicationRole, type ApplicationRole } from './roles';

export type { ApplicationRole } from './roles';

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

type SupabaseProfile = {
  id: string;
  email: string;
  displayName: string;
  role: ApplicationRole;
};

export type SupabaseViewer =
  | { status: 'guest' | 'unavailable'; profile: null }
  | { status: 'authenticated'; profile: SupabaseProfile };

export async function getSupabaseViewer(): Promise<SupabaseViewer> {
  const supabase = await getSupabaseServerClient();
  if (!supabase) return { status: 'guest', profile: null };

  const { data: authData, error: authError } = await supabase.auth.getUser();
  if (authError && !isAuthSessionMissingError(authError) &&
    authError.code !== 'session_not_found' && authError.code !== 'session_expired' &&
    authError.code !== 'refresh_token_not_found') {
    return { status: 'unavailable', profile: null };
  }
  if (!authData.user) return { status: 'guest', profile: null };

  const { data, error } = await supabase
    .from('users')
    .select('id, email, display_name, role')
    .eq('id', authData.user.id)
    .maybeSingle();

  if (error || !data || !isApplicationRole(data.role)) {
    return { status: 'unavailable', profile: null };
  }
  return {
    status: 'authenticated',
    profile: {
      id: data.id as string,
      email: data.email as string,
      displayName: (data.display_name as string | null) || authData.user.email || '',
      role: data.role,
    },
  };
}

export async function getSupabaseProfile() {
  return (await getSupabaseViewer()).profile;
}
