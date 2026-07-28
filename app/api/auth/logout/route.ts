import { NextResponse } from 'next/server';

import { sessionCookieName, sessionCookieOptions } from '../../../../lib/session/cookie';

export async function POST() {
  const response = NextResponse.json({ ok: true });
  response.cookies.set(sessionCookieName(), '', sessionCookieOptions(0));
  return response;
}
