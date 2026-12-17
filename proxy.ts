import { NextRequest, NextResponse } from 'next/server';
import { createServerClient } from '@supabase/ssr';
import { getSupabasePublicConfig } from '@/lib/auth/config';

type Locale = 'en' | 'ar';

const localeCookieName = 'tashkeel_locale';
const localeHeaderName = 'x-tashkeel-locale';
const supportedLocales = new Set<Locale>(['en', 'ar']);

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

function localizedPath(locale: Locale, pathname: string) {
  return `/${locale}${pathname === '/' ? '' : pathname}`;
}

function addLocaleCookie(response: NextResponse, locale: Locale) {
  response.cookies.set(localeCookieName, locale, {
    path: '/',
    maxAge: 60 * 60 * 24 * 365,
    sameSite: 'lax',
  });
  return response;
}

function redirectToLocalizedPath(
  request: NextRequest,
  locale: Locale,
  pathname: string,
  preserveSearch = false,
  responseToPreserve?: NextResponse,
) {
  const destination = request.nextUrl.clone();
  destination.pathname = localizedPath(locale, pathname);
  if (!preserveSearch) destination.search = '';

  const response = NextResponse.redirect(destination);
  responseToPreserve?.cookies.getAll().forEach((cookie) => response.cookies.set(cookie));
  return addLocaleCookie(response, locale);
}

function rewriteLocalizedPath(request: NextRequest, locale: Locale, pathname: string) {
  const destination = request.nextUrl.clone();
  destination.pathname = pathname;

  const requestHeaders = new Headers(request.headers);
  requestHeaders.set(localeHeaderName, locale);
  return addLocaleCookie(
    NextResponse.rewrite(destination, { request: { headers: requestHeaders } }),
    locale,
  );
}

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const firstSegment = pathname.split('/').filter(Boolean)[0];

  if (!supportedLocales.has(firstSegment as Locale)) {
    const savedLocale = request.cookies.get(localeCookieName)?.value;
    const locale: Locale = savedLocale === 'ar' ? 'ar' : 'en';
    return redirectToLocalizedPath(request, locale, pathname, true);
  }

  const locale = firstSegment as Locale;
  const localizedSegments = pathname.split('/').filter(Boolean).slice(1);
  const routePath = localizedSegments.length === 0 ? '/' : `/${localizedSegments.join('/')}`;
  const roleForPath = routePath.startsWith('/admin') ? 'admin'
    : routePath.startsWith('/moderator') ? 'moderator'
      : routePath.startsWith('/teacher') ? 'instructor'
        : routePath.startsWith('/student') ? 'student' : null;
  if (!roleForPath || publicAuthRoutes.has(routePath)) {
    return rewriteLocalizedPath(request, locale, routePath);
  }

  const config = getSupabasePublicConfig();
  const signInPath = roleForPath === 'instructor' ? '/teacher/signin' : `/${roleForPath}/signin`;
  if (!config) return redirectToLocalizedPath(request, locale, signInPath);

  let response = rewriteLocalizedPath(request, locale, routePath);
  const supabase = createServerClient(config.url, config.anonKey, {
    cookies: {
      getAll: () => request.cookies.getAll(),
      setAll(cookiesToSet) {
        cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value));
        response = rewriteLocalizedPath(request, locale, routePath);
        cookiesToSet.forEach(({ name, value, options }) => response.cookies.set(name, value, options));
      },
    },
  });
  const { data: authData, error: authError } = await supabase.auth.getUser();
  if (authError || !authData.user) {
    return redirectToLocalizedPath(request, locale, signInPath, false, response);
  }

  const { data: profile } = await supabase.from('users').select('role').eq('id', authData.user.id).maybeSingle();
  if (!profile) return redirectToLocalizedPath(request, locale, signInPath, false, response);
  if (profile.role !== 'admin' && profile.role !== roleForPath) {
    const dashboard = profile.role === 'instructor' ? '/teacher/dashboard'
      : profile.role === 'admin' ? '/admin/dashboard'
        : profile.role === 'moderator' ? '/moderator/dashboard' : '/student/dashboard';
    return redirectToLocalizedPath(request, locale, dashboard, false, response);
  }

  if (routePath === `/${roleForPath}`) {
    return redirectToLocalizedPath(request, locale, `${routePath}/dashboard`, false, response);
  }

  return response;
}

export const config = {
  matcher: ['/((?!_next|.*\\..*).*)'],
};
