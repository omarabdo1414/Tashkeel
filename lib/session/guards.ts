import 'server-only';

import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { getStrapiBaseUrl } from './strapi';
import {
  type AccountStatus,
  type ApplicationRole,
  systemRoleToApplicationRole,
} from '../../types/dashboard';

export interface SafeSession {
  id: string;
  displayName: string;
  role: ApplicationRole;
  status: AccountStatus;
}

type SafeSessionCandidate = Partial<Record<keyof SafeSession, unknown>>;

type UnknownRecord = Record<string, unknown>;

export class ForbiddenDashboardError extends Error {
  readonly code = 'FORBIDDEN';
  readonly status = 403;

  constructor(message = 'FORBIDDEN: This account cannot access the requested dashboard area.') {
    super(message);
    this.name = 'ForbiddenDashboardError';
  }
}

function isRecord(value: unknown): value is UnknownRecord {
  return typeof value === 'object' && value !== null;
}

function toAccountStatus(value: unknown): AccountStatus {
  const status = String(value ?? '').toUpperCase();

  if (status === 'PENDING' || status === 'ACTIVE' || status === 'SUSPENDED' || status === 'DISABLED') {
    return status;
  }

  throw new Error('Dashboard session returned an unknown account status.');
}

function toApplicationRole(value: unknown): ApplicationRole {
  if (value === 'STUDENT' || value === 'TUTOR' || value === 'MODERATOR' || value === 'ADMIN') {
    return value;
  }

  if (typeof value === 'string' && value in systemRoleToApplicationRole) {
    return systemRoleToApplicationRole[value as keyof typeof systemRoleToApplicationRole];
  }

  throw new Error('Dashboard session returned an unknown application role.');
}

function unwrapSessionPayload(payload: unknown): UnknownRecord {
  if (!isRecord(payload)) {
    throw new Error('Dashboard session endpoint returned an invalid response.');
  }

  return isRecord(payload.data) ? payload.data : payload;
}

function normalizeSession(candidate: SafeSessionCandidate): SafeSession {
  return {
    id: typeof candidate.id === 'string' || typeof candidate.id === 'number' ? String(candidate.id) : '',
    displayName: typeof candidate.displayName === 'string' ? candidate.displayName : '',
    role: toApplicationRole(candidate.role),
    status: toAccountStatus(candidate.status),
  };
}

/** Retrieves and normalizes the safe current-user response without exposing a JWT. */
export async function getDashboardSession(signInPath = '/student/signin'): Promise<SafeSession> {
  const cookieStore = await cookies();
  const cookieName = process.env.DASHBOARD_SESSION_COOKIE_NAME ?? 'jwt';
  const token = cookieStore.get(cookieName)?.value;

  if (!token) {
    redirect(signInPath);
  }

  const baseUrl = getStrapiBaseUrl();
  if (!baseUrl) {
    throw new Error('STRAPI_URL is required to retrieve the dashboard session.');
  }

  const response = await fetch(
    `${baseUrl.replace(/\/$/, '')}${process.env.DASHBOARD_SAFE_CURRENT_USER_PATH ?? '/api/auth/safe-current-user'}`,
    {
      headers: { Authorization: `Bearer ${token}` },
      cache: 'no-store',
    }
  );

  if (response.status === 401) {
    redirect(signInPath);
  }

  if (!response.ok) {
    throw new Error(`Dashboard session request failed with status ${response.status}.`);
  }

  const user = unwrapSessionPayload(await response.json());
  return normalizeSession({
    id: user.id,
    displayName: user.displayName ?? user.username ?? user.name,
    role: user.role ?? user.system_role,
    status: user.status ?? (user.blocked === true ? 'SUSPENDED' : 'ACTIVE'),
  });
}

/** Redirects only unauthenticated requests; inactive and wrong-role sessions are forbidden. */
export async function requireDashboardRole(
  roles: ApplicationRole[],
  sessionOverride?: SafeSessionCandidate,
  signInPath = '/student/signin'
): Promise<SafeSession> {
  const session = normalizeSession(sessionOverride ?? (await getDashboardSession(signInPath)));

  if (session.status !== 'ACTIVE' || !roles.includes(session.role)) {
    throw new ForbiddenDashboardError();
  }

  if (session.id.trim().length === 0 || session.displayName.trim().length === 0) {
    throw new Error('Dashboard session returned an invalid user identity.');
  }

  return session;
}