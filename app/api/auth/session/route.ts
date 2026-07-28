import { NextRequest, NextResponse } from 'next/server';

import { dashboardPathForRole, safeAuthenticatedUser, unwrapAuthPayload } from '../../../../lib/session/auth';
import { sessionCookieName } from '../../../../lib/session/cookie';
import { getStrapiBaseUrl } from '../../../../lib/session/strapi';

function sessionError(status: number, message: string) {
  return NextResponse.json({ message }, { status });
}

export async function GET(request: NextRequest) {
  const token = request.cookies.get(sessionCookieName())?.value;
  if (!token) return sessionError(401, 'Sign in is required.');

  const baseUrl = getStrapiBaseUrl();
  if (!baseUrl) return sessionError(500, 'Unable to verify the session.');

  let upstream: Response;
  try {
    upstream = await fetch(
      `${baseUrl.replace(/\/$/, '')}${process.env.DASHBOARD_SAFE_CURRENT_USER_PATH ?? '/api/auth/safe-current-user'}`,
      { headers: { Authorization: `Bearer ${token}` }, cache: 'no-store' }
    );
  } catch {
    return sessionError(502, 'Unable to verify the session.');
  }

  if (upstream.status === 401) return sessionError(401, 'Sign in is required.');
  if (!upstream.ok) return sessionError(502, 'Unable to verify the session.');

  let payload: unknown;
  try {
    payload = await upstream.json();
  } catch {
    return sessionError(502, 'Unable to verify the session.');
  }

  const user = safeAuthenticatedUser(unwrapAuthPayload(payload));
  const redirectTo = user && dashboardPathForRole(user.role);
  if (!user || !redirectTo) return sessionError(403, 'This account does not have dashboard access.');

  return NextResponse.json({ user, redirectTo });
}
