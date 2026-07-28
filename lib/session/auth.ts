import type { ApplicationRole } from '../../types/dashboard';
import { systemRoleToApplicationRole } from '../../types/dashboard';

type UnknownRecord = Record<string, unknown>;

export interface SafeAuthenticatedUser {
  id: string;
  displayName: string;
  role: ApplicationRole;
}

function isRecord(value: unknown): value is UnknownRecord {
  return typeof value === 'object' && value !== null;
}

function stringValue(value: unknown): string | undefined {
  if (typeof value !== 'string' && typeof value !== 'number') return undefined;
  const result = String(value).trim();
  return result.length > 0 ? result : undefined;
}

function roleValue(value: unknown): string | undefined {
  if (typeof value === 'string') return value;
  if (isRecord(value)) return stringValue(value.name ?? value.type ?? value.code);
  return undefined;
}

export function applicationRole(value: unknown): ApplicationRole | undefined {
  const role = roleValue(value);

  if (role === 'STUDENT' || role === 'TUTOR' || role === 'MODERATOR' || role === 'ADMIN') {
    return role;
  }

  if (role && role in systemRoleToApplicationRole) {
    return systemRoleToApplicationRole[role as keyof typeof systemRoleToApplicationRole];
  }

  return undefined;
}

export function dashboardPathForRole(value: unknown): string | undefined {
  switch (applicationRole(value)) {
    case 'STUDENT':
      return '/student/dashboard';
    case 'TUTOR':
      return '/teacher/dashboard';
    case 'MODERATOR':
      return '/moderator/dashboard';
    case 'ADMIN':
      return '/admin/dashboard';
    default:
      return undefined;
  }
}

export function unwrapAuthPayload(payload: unknown): UnknownRecord | undefined {
  if (!isRecord(payload)) return undefined;
  return isRecord(payload.data) ? payload.data : payload;
}

/** Converts only the fields needed for navigation; neither this type nor its callers expose a JWT. */
export function safeAuthenticatedUser(value: unknown): SafeAuthenticatedUser | undefined {
  const user = unwrapAuthPayload(value);
  if (!user) return undefined;

  const id = stringValue(user.id ?? user.documentId);
  const displayName = stringValue(user.displayName ?? user.username ?? user.name);
  const role = applicationRole(user.system_role ?? user.systemRole ?? user.role);

  if (!id || !displayName || !role) return undefined;
  return { id, displayName, role };
}
