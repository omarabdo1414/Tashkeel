import 'server-only';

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
  PaginatedResult,
  ReviewQueueItem,
} from '../../types/dashboard';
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

const MUTATION_UNAVAILABLE = 'Dashboard mutations are unavailable until Supabase is connected.';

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

export const dashboardService: DashboardService = {
  async getAdminOverview() {
    return dashboardFixtures.adminOverview;
  },
  async getModeratorOverview() {
    return dashboardFixtures.moderatorOverview;
  },
  async listUsers(query = {}) {
    return fixtureUsers(query);
  },
  async listReviewQueue(query = {}) {
    return fixtureReviews(query);
  },
  async changeUserRole() {
    throw new Error(MUTATION_UNAVAILABLE);
  },
  async changeAccountStatus() {
    throw new Error(MUTATION_UNAVAILABLE);
  },
  async decideCourseReview() {
    throw new Error(MUTATION_UNAVAILABLE);
  },
};
