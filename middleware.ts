import { NextRequest, NextResponse } from 'next/server';
import { createServerClient } from '@supabase/ssr';
import { getSupabasePublicConfig } from '@/lib/auth/config';

const publicAuthRoutes = new Set([
  '/student/signin',
  '/student/signup',
  '/student/forgot-password',
  '/teacher/signin',
  '/teacher/forgot-password',
  '/admin/signin',
  '/admin/forgot-password',
  '/moderator/signin',
  '/moderator/forgot-password',
]);

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const roleForPath = pathname.startsWith('/admin') ? 'admin'
    : pathname.startsWith('/moderator') ? 'moderator'
      : pathname.startsWith('/teacher') ? 'instructor'
        : pathname.startsWith('/student') ? 'student' : null;
  if (!roleForPath || publicAuthRoutes.has(pathname)) return NextResponse.next();

  const config = getSupabasePublicConfig();
  if (!config) return NextResponse.redirect(new URL(`/${roleForPath === 'instructor' ? 'teacher' : roleForPath}/signin`, request.url));

  let response = NextResponse.next({ request });
  const supabase = createServerClient(config.url, config.anonKey, {
    cookies: {
      getAll: () => request.cookies.getAll(),
      setAll(cookiesToSet) {
        cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value));
        response = NextResponse.next({ request });
        cookiesToSet.forEach(({ name, value, options }) => response.cookies.set(name, value, options));
      },
    },
  });
  const { data: authData, error: authError } = await supabase.auth.getUser();
  const signInPath = roleForPath === 'instructor' ? '/teacher/signin' : `/${roleForPath}/signin`;
  if (authError || !authData.user) return NextResponse.redirect(new URL(signInPath, request.url));

  const { data: profile } = await supabase.from('users').select('role').eq('id', authData.user.id).maybeSingle();
  if (!profile) return NextResponse.redirect(new URL(signInPath, request.url));
  if (profile.role !== 'admin' && profile.role !== roleForPath) {
    const dashboard = profile.role === 'instructor' ? '/teacher/dashboard'
      : profile.role === 'admin' ? '/admin/dashboard'
        : profile.role === 'moderator' ? '/moderator/dashboard' : '/student/dashboard';
    return NextResponse.redirect(new URL(dashboard, request.url));
  }
  return response;
}

export const config = {
  matcher: ['/student/:path*', '/teacher/:path*', '/admin/:path*', '/moderator/:path*'],
};
