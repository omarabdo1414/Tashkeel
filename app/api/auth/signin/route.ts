import { NextResponse } from 'next/server';

import { dashboardPathForRole, safeAuthenticatedUser, unwrapAuthPayload } from '../../../../lib/session/auth';
import { sessionCookieName, sessionCookieOptions } from '../../../../lib/session/cookie';
import { getStrapiBaseUrl } from '../../../../lib/session/strapi';

type SignInRequest = {
  identifier?: unknown;
  email?: unknown;
  password?: unknown;
};

function stringInput(value: unknown): string | undefined {
  return typeof value === 'string' && value.trim().length > 0 ? value.trim() : undefined;
}

function credentials(payload: unknown): { identifier: string; password: string } | undefined {
  if (typeof payload !== 'object' || payload === null) return undefined;
  const values = payload as SignInRequest;
  const identifier = stringInput(values.identifier) ?? stringInput(values.email);
  const password = stringInput(values.password);
  return identifier && password ? { identifier, password } : undefined;
}

function signInError(status: number, message: string) {
  return NextResponse.json({ message }, { status });
}

export async function POST(request: Request) {
  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return signInError(400, 'Enter your identifier and password.');
  }

  const input = credentials(payload);
  if (!input) return signInError(400, 'Enter your identifier and password.');

  const baseUrl = getStrapiBaseUrl();
  if (!baseUrl) return signInError(500, 'Unable to sign in. Please try again.');

  let upstream: Response;
  try {
    upstream = await fetch(`${baseUrl.replace(/\/$/, '')}/api/auth/local`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(input),
      cache: 'no-store',
    });
  } catch {
    return signInError(502, 'Unable to sign in. Please try again.');
  }

  if (!upstream.ok) {
    if (upstream.status === 429) return signInError(429, 'Too many sign-in attempts. Please try again shortly.');
    return signInError(401, 'Invalid identifier or password.');
  }

  let responsePayload: unknown;
  try {
    responsePayload = await upstream.json();
  } catch {
    return signInError(502, 'Unable to sign in. Please try again.');
  }

  const authPayload = unwrapAuthPayload(responsePayload);
  const token = typeof authPayload?.jwt === 'string' && authPayload.jwt.length > 0 ? authPayload.jwt : undefined;
  const user = safeAuthenticatedUser(authPayload?.user);
  const redirectTo = user && dashboardPathForRole(user.role);
  if (!token || !user || !redirectTo) {
    return signInError(403, 'This account does not have dashboard access.');
  }

  const response = NextResponse.json({ user, redirectTo });
  response.cookies.set(sessionCookieName(), token, sessionCookieOptions());
  return response;
}
