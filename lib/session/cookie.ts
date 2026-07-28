const SESSION_MAX_AGE_SECONDS = 60 * 60 * 24 * 7;

export function sessionCookieName(): string {
  return process.env.DASHBOARD_SESSION_COOKIE_NAME ?? 'jwt';
}

export function sessionCookieOptions(maxAge = SESSION_MAX_AGE_SECONDS) {
  return {
    httpOnly: true,
    sameSite: 'lax' as const,
    secure: process.env.NODE_ENV === 'production',
    path: '/',
    maxAge,
  };
}
