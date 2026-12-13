import { NextRequest, NextResponse } from 'next/server';
import { createServerClient } from '@supabase/ssr';
import { getSupabasePublicConfig } from '@/lib/auth/config';

const publicStudentRoutes = new Set([
  '/student/signin',
  '/student/signup',
  '/student/forgot-password',
]);

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (pathname === '/student' || (pathname.startsWith('/student/') && !publicStudentRoutes.has(pathname))) {
    const config = getSupabasePublicConfig();
    let response = NextResponse.next({ request });

    if (config) {
      const supabase = createServerClient(config.url, config.anonKey, {
        cookies: {
          getAll() {
            return request.cookies.getAll();
          },
          setAll(cookiesToSet) {
            cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value));
            response = NextResponse.next({ request });
            cookiesToSet.forEach(({ name, value, options }) => response.cookies.set(name, value, options));
          },
        },
      });
      const { data } = await supabase.auth.getUser();
      if (data.user) {
        return response;
      }
    }

    const signInUrl = new URL('/student/signin', request.url);
    return NextResponse.redirect(signInUrl);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/student', '/student/:path*'],
};
