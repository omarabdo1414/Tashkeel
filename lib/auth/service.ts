import { getSupabaseBrowserClient } from './supabase-browser';

export const AUTH_NOT_CONFIGURED_MESSAGE =
  'Account access is not configured yet. Please try again later.';

export function dashboardForRole(role: string) {
  switch (role) {
    case 'admin':
      return '/admin/dashboard';
    case 'moderator':
      return '/moderator/dashboard';
    case 'instructor':
      return '/teacher/dashboard';
    case 'student':
      return '/student/dashboard';
    default:
      return '/student/signin';
  }
}

export async function ensureStudentProfile(
  user: { id: string; email?: string; user_metadata?: Record<string, unknown> },
) {
  const supabase = getSupabaseBrowserClient();
  if (!supabase || !user.email) return { error: new Error(AUTH_NOT_CONFIGURED_MESSAGE) };

  const { data: existing, error: readError } = await supabase
    .from('users')
    .select('id, role')
    .eq('id', user.id)
    .maybeSingle();
  if (readError) return { error: readError };
  if (existing) return { data: existing, error: null };

  const rawName = user.user_metadata?.display_name;
  const displayName = typeof rawName === 'string' ? rawName : user.email.split('@')[0];
  const { data, error } = await supabase
    .from('users')
    .insert({ id: user.id, email: user.email, display_name: displayName, role: 'student' })
    .select('id, role')
    .single();
  return { data, error };
}

export async function signInWithPassword(email: string, password: string) {
  const supabase = getSupabaseBrowserClient();
  if (!supabase) return { error: new Error(AUTH_NOT_CONFIGURED_MESSAGE) };

  const { data, error } = await supabase.auth.signInWithPassword({ email, password });
  if (error || !data.user) return { error: error ?? new Error('Unable to sign in.') };

  const profile = await ensureStudentProfile(data.user);
  if (profile.error || !profile.data) {
    await supabase.auth.signOut();
    return { error: profile.error ?? new Error('Your account profile is unavailable.') };
  }
  return { role: profile.data.role as string, error: null };
}

export async function signUpStudent(displayName: string, email: string, password: string) {
  const supabase = getSupabaseBrowserClient();
  if (!supabase) return { error: new Error(AUTH_NOT_CONFIGURED_MESSAGE) };

  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: { display_name: displayName },
      emailRedirectTo: `${window.location.origin}/${window.location.pathname.match(/^\/(en|ar)(?:\/|$)/)?.[1] ?? 'en'}/auth/callback?next=/student/dashboard`,
    },
  });
  if (error) return { error };

  if (data.user && data.session) {
    const profile = await ensureStudentProfile(data.user);
    if (profile.error) return { error: profile.error };
  }
  return { confirmationRequired: !data.session, error: null };
}

export async function signOutSupabase() {
  const supabase = getSupabaseBrowserClient();
  if (!supabase) return { error: new Error(AUTH_NOT_CONFIGURED_MESSAGE) };
  return supabase.auth.signOut();
}
