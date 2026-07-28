import 'server-only';

import { cookies } from 'next/headers';
import { getStrapiBaseUrl } from '../session/strapi';
import type {
  AccountStatus,
  AdminOverview,
  ApplicationRole,
  CourseReviewDecisionInput,
  CourseReviewDecisionResult,
  DashboardUser,
  ListReviewQueueQuery,
  ListUsersQuery,
  ModeratorOverview,
  ModerationStatus,
  PaginatedResult,
  ReviewQueueItem,
} from '../../types/dashboard';
import { systemRoleToApplicationRole } from '../../types/dashboard';
export type { DashboardUser, ListReviewQueueQuery, ListUsersQuery, ReviewQueueItem } from '../../types/dashboard';
import { dashboardFixtures } from './fixtures';

export interface DashboardService {
  getAdminOverview(): Promise<AdminOverview>;
  getModeratorOverview(): Promise<ModeratorOverview>;
  listUsers(query?: ListUsersQuery): Promise<PaginatedResult<DashboardUser>>;
  listReviewQueue(query?: ListReviewQueueQuery): Promise<PaginatedResult<ReviewQueueItem>>;
  changeUserRole(id: string, role: ApplicationRole): Promise<DashboardUser>;
  changeAccountStatus(id: string, status: AccountStatus, reason: string): Promise<DashboardUser>;
  decideCourseReview(input: CourseReviewDecisionInput): Promise<CourseReviewDecisionResult>;
}

type UnknownRecord = Record<string, unknown>;

function isRecord(value: unknown): value is UnknownRecord {
  return typeof value === 'object' && value !== null;
}

function record(value: unknown, context: string): UnknownRecord {
  if (!isRecord(value)) throw new Error(`${context} returned an invalid response.`);
  return isRecord(value.data) ? value.data : value;
}

function stringValue(value: unknown, field: string): string {
  if (typeof value !== 'string' && typeof value !== 'number') throw new Error(`Dashboard response is missing ${field}.`);
  return String(value);
}

function numberValue(value: unknown, fallback = 0): number {
  return typeof value === 'number' && Number.isFinite(value) ? value : fallback;
}

function booleanValue(value: unknown, fallback = false): boolean {
  return typeof value === 'boolean' ? value : fallback;
}

function accountStatus(value: unknown): AccountStatus {
  const status = String(value ?? '').toUpperCase();
  if (status === 'PENDING' || status === 'ACTIVE' || status === 'SUSPENDED' || status === 'DISABLED') return status;
  throw new Error(`Dashboard response contains an unknown account status: ${status}`);
}

function applicationRole(value: unknown): ApplicationRole {
  if (value === 'STUDENT' || value === 'TUTOR' || value === 'MODERATOR' || value === 'ADMIN') return value;
  if (typeof value === 'string' && value in systemRoleToApplicationRole) return systemRoleToApplicationRole[value as keyof typeof systemRoleToApplicationRole];
  throw new Error(`Dashboard response contains an unknown application role: ${String(value)}`);
}

function normalizeUser(value: unknown): DashboardUser {
  const user = record(value, 'User');
  return {
    id: stringValue(user.id ?? user.documentId, 'user id'),
    displayName: stringValue(user.displayName ?? user.username ?? user.name, 'user display name'),
    email: stringValue(user.email, 'user email'),
    role: applicationRole(user.role ?? user.system_role),
    status: accountStatus(user.status ?? (user.blocked === true ? 'SUSPENDED' : 'ACTIVE')),
    confirmed: booleanValue(user.confirmed, false),
    blocked: booleanValue(user.blocked, false),
    createdAt: stringValue(user.createdAt, 'user createdAt'),
    lastActiveAt: typeof user.lastActiveAt === 'string' ? user.lastActiveAt : undefined,
    avatarUrl: typeof user.avatarUrl === 'string' ? user.avatarUrl : undefined,
  };
}

function queryString(query: object): string {
  const params = new URLSearchParams();
  for (const [key, value] of Object.entries(query)) {
    if (typeof value === 'string' || typeof value === 'number' || typeof value === 'boolean') {
      params.set(key, String(value));
    }
  }
  const output = params.toString();
  return output ? `?${output}` : '';
}

async function request(path: string, init?: RequestInit): Promise<unknown> {
  const baseUrl = getStrapiBaseUrl();
  if (!baseUrl) throw new Error('STRAPI_URL is required for dashboard data requests.');
  const cookieStore = await cookies();
  const token = cookieStore.get(process.env.DASHBOARD_SESSION_COOKIE_NAME ?? 'jwt')?.value;
  if (!token) throw new Error('Dashboard data requests require an authenticated server session.');
  const response = await fetch(`${baseUrl.replace(/\/$/, '')}${path}`, {
    ...init,
    headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json', ...init?.headers },
    cache: 'no-store',
  });
  if (!response.ok) throw new Error(`Dashboard request failed with status ${response.status}.`);
  return response.json();
}

function pageResult<T>(items: T[], query: { page?: number; pageSize?: number }): PaginatedResult<T> {
  const page = Math.max(1, query.page ?? 1);
  const pageSize = Math.max(1, query.pageSize ?? 20);
  const total = items.length;
  return { data: items.slice((page - 1) * pageSize, page * pageSize), page, pageSize, total, totalPages: Math.max(1, Math.ceil(total / pageSize)) };
}

function fixtureUsers(query: ListUsersQuery): PaginatedResult<DashboardUser> {
  const search = query.search?.trim().toLowerCase();
  return pageResult(dashboardFixtures.users.filter((user) =>
    (!search || `${user.displayName} ${user.email}`.toLowerCase().includes(search)) &&
    (!query.role || user.role === query.role) && (!query.status || user.status === query.status) &&
    (query.confirmed === undefined || user.confirmed === query.confirmed) && (query.blocked === undefined || user.blocked === query.blocked)
  ), query);
}

function fixtureReviews(query: ListReviewQueueQuery): PaginatedResult<ReviewQueueItem> {
  const search = query.search?.trim().toLowerCase();
  return pageResult(dashboardFixtures.reviewQueue.filter((item) =>
    (!search || `${item.title} ${item.tutorName}`.toLowerCase().includes(search)) && (!query.status || item.status === query.status)
  ), query);
}

function moderationStatus(value: unknown): ModerationStatus {
  const status = String(value ?? '').toUpperCase();
  if (status === 'PENDING' || status === 'IN_REVIEW' || status === 'CHANGES_REQUESTED' || status === 'APPROVED' || status === 'REJECTED' || status === 'ESCALATED') return status;
  throw new Error('Dashboard response contains an unknown moderation status: ' + status);
}

function normalizeReviewQueueItem(value: unknown): ReviewQueueItem {
  const item = record(value, 'Review queue item');
  return {
    id: stringValue(item.id ?? item.documentId, 'review queue item id'),
    title: stringValue(item.title, 'review queue item title'),
    tutorId: stringValue(item.tutorId ?? item.tutor_id, 'review queue tutor id'),
    tutorName: stringValue(item.tutorName ?? item.tutor_name, 'review queue tutor name'),
    submittedAt: stringValue(item.submittedAt ?? item.createdAt, 'review queue submittedAt'),
    status: moderationStatus(item.status),
    category: typeof item.category === 'string' ? item.category : undefined,
    reviewNotes: typeof item.reviewNotes === 'string' ? item.reviewNotes : undefined,
  };
}

function normalizePage<T>(payload: unknown, normalize: (value: unknown) => T): PaginatedResult<T> {
  const response = isRecord(payload) ? payload : {};
  const data = Array.isArray(response.data) ? response.data : Array.isArray(payload) ? payload : [];
  const pagination = isRecord(response.meta) && isRecord(response.meta.pagination) ? response.meta.pagination : response;
  const page = numberValue(pagination.page, 1);
  const pageSize = numberValue(pagination.pageSize, data.length || 20);
  const total = numberValue(pagination.total, data.length);
  return { data: data.map(normalize), page, pageSize, total, totalPages: numberValue(pagination.pageCount ?? pagination.totalPages, Math.max(1, Math.ceil(total / pageSize))) };
}

export const dashboardService: DashboardService = {
  async getAdminOverview() {
    if (process.env.DASHBOARD_DATA_SOURCE === 'fixtures') return dashboardFixtures.adminOverview;
    return record(await request('/api/platform-admin/overview'), 'Admin overview') as unknown as AdminOverview;
  },
  async getModeratorOverview() {
    if (process.env.DASHBOARD_DATA_SOURCE === 'fixtures') return dashboardFixtures.moderatorOverview;
    return record(await request('/api/moderation/overview'), 'Moderator overview') as unknown as ModeratorOverview;
  },
  async listUsers(query = {}) {
    if (process.env.DASHBOARD_DATA_SOURCE === 'fixtures') return fixtureUsers(query);
    return normalizePage(await request(`/api/platform-admin/users${queryString(query)}`), normalizeUser);
  },
  async listReviewQueue(query = {}) {
    if (process.env.DASHBOARD_DATA_SOURCE === 'fixtures') return fixtureReviews(query);
    return normalizePage(await request(`/api/moderation/review-queue${queryString(query)}`), normalizeReviewQueueItem);
  },
  async changeUserRole(id, role) {
    return normalizeUser(await request(`/api/platform-admin/users/${encodeURIComponent(id)}/role`, { method: 'PATCH', body: JSON.stringify({ role }) }));
  },
  async changeAccountStatus(id, status, reason) {
    return normalizeUser(await request(`/api/platform-admin/users/${encodeURIComponent(id)}/status`, { method: 'PATCH', body: JSON.stringify({ status, reason }) }));
  },
  async decideCourseReview({ courseId, decision, reason }) {
    const result = record(await request(`/api/moderation/courses/${encodeURIComponent(courseId)}/decision`, { method: 'POST', body: JSON.stringify({ decision, reason }) }), 'Course review decision');
    return {
      id: stringValue(result.id ?? courseId, 'course id'),
      status: moderationStatus(result.status) as CourseReviewDecisionResult['status'],
      decidedAt: stringValue(result.decidedAt, 'decision timestamp'),
    };
  },
};