import { NextRequest, NextResponse } from 'next/server';
import { getSupabaseServerClient } from '@/lib/auth/server';

const allowedDestinations = new Set([
  '/student/dashboard',
  '/teacher/dashboard',
  '/admin/dashboard',
  '/moderator/dashboard',
  '/auth/update-password',
]);

export async function GET(request: NextRequest) {
  const locale = request.headers.get('x-tashkeel-locale') === 'ar' ? 'ar' : 'en';
  const localizedPath = (path: string) => `/${locale}${path}`;
  const supabase = await getSupabaseServerClient();
  if (!supabase) return NextResponse.redirect(new URL(localizedPath('/student/signin?error=auth-unavailable'), request.url));

  const code = request.nextUrl.searchParams.get('code');
  const destination = request.nextUrl.searchParams.get('next') || '/student/dashboard';
  const safeDestination = allowedDestinations.has(destination) ? destination : '/student/dashboard';

  if (code) {
    const { error } = await supabase.auth.exchangeCodeForSession(code);
    if (error) return NextResponse.redirect(new URL(localizedPath('/student/signin?error=invalid-link'), request.url));
  }

  const { data: { user } } = await supabase.auth.getUser();
  if (user?.email) {
    const { data: profile } = await supabase
      .from('users')
      .select('id, role')
      .eq('id', user.id)
      .maybeSingle();

    if (!profile && safeDestination === '/student/dashboard') {
      const displayName = typeof user.user_metadata?.display_name === 'string'
        ? user.user_metadata.display_name
        : user.email.split('@')[0];
      await supabase.from('users').insert({
        id: user.id,
        email: user.email,
        display_name: displayName,
        role: 'student',
      });
    }
  }

  return NextResponse.redirect(new URL(localizedPath(safeDestination), request.url));
}
