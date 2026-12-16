export type ApplicationRole = 'STUDENT' | 'TUTOR' | 'MODERATOR' | 'ADMIN';

export const systemRoleToApplicationRole = {
  Student: 'STUDENT',
  Instructor: 'TUTOR',
  Moderator: 'MODERATOR',
  'App Admin': 'ADMIN',
} as const;

export type AccountStatus = 'PENDING' | 'ACTIVE' | 'SUSPENDED' | 'DISABLED';

export type ModerationStatus =
  | 'PENDING'
  | 'IN_REVIEW'
  | 'CHANGES_REQUESTED'
  | 'APPROVED'
  | 'REJECTED'
  | 'ESCALATED';

export interface PaginatedResult<T> {
  data: T[];
  page: number;
  pageSize: number;
  total: number;
  totalPages: number;
}

/** A user record that is safe to render in dashboard lists and detail views. */
export interface DashboardUser {
  id: string;
  displayName: string;
  email: string;
  role: ApplicationRole;
  status?: AccountStatus | null;
  createdAt: string;
  lastActiveAt?: string;
  avatarUrl?: string;
}

export interface ActivitySeriesPoint {
  date: string;
  value: number;
}

export interface DashboardActionItem {
  id: string;
  title: string;
  description: string;
  status: AccountStatus | ModerationStatus;
  href?: string;
}

export interface DashboardActivityItem {
  id: string;
  action: string;
  subject: string;
  actor: string;
  occurredAt: string;
}

export interface AdminOverview {
  totalUsers: number;
  totalStudents: number;
  totalInstructors: number;
  totalModerators: number;
  draftCourses: number;
  publishedCourses: number;
  comingSoonCourses: number;
  totalTracks: number;
  totalEnrollments: number;
  pendingPayments: number;
}

export interface ModeratorOverview {
  coursesAwaitingReview: number;
  pendingPayments: number;
  totalStudents: number;
}

export interface ListUsersQuery {
  page?: number;
  pageSize?: number;
  search?: string;
  role?: ApplicationRole;
  confirmed?: boolean;
  blocked?: boolean;
  status?: AccountStatus;
}

export interface ReviewQueueItem {
  id: string;
  title: string;
  status: 'draft' | 'coming_soon';
  createdAt: string;
  category: string | null;
}

export interface ListReviewQueueQuery {
  page?: number;
  pageSize?: number;
  search?: string;
  status?: ModerationStatus;
}

export type CourseReviewDecision = Extract<
  ModerationStatus,
  'APPROVED' | 'REJECTED' | 'CHANGES_REQUESTED' | 'ESCALATED'
>;

export interface CourseReviewDecisionInput {
  courseId: string;
  decision: CourseReviewDecision;
  reason?: string;
}

export interface CourseReviewDecisionResult {
  id: string;
  status: CourseReviewDecision;
  decidedAt: string;
}

export interface StatusPresentation {
  label: string;
  tone: 'neutral' | 'success' | 'warning' | 'destructive';
}
