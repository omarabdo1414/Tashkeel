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
  status: AccountStatus;
  confirmed: boolean;
  blocked: boolean;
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
  activeUsers: number;
  pendingApprovals: number;
  openReports: number;
  totalStudents: number;
  approvedTutors: number;
  pendingTutorApprovals: number;
  publishedCourses: number;
  coursesInReview: number;
  enrollments: number;
  signupActivity: ActivitySeriesPoint[];
  enrollmentActivity: ActivitySeriesPoint[];
  actionQueue: DashboardActionItem[];
  activity: DashboardActivityItem[];
}

export interface ModeratorOverview {
  pendingReviews: number;
  inReview: number;
  escalated: number;
  openReports: number;
  pendingTutorVerifications: number;
  reportedUsers: number;
  weeklyCompletions: number;
  averageReviewHours: number;
  activity: DashboardActivityItem[];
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
  tutorId: string;
  tutorName: string;
  submittedAt: string;
  status: ModerationStatus;
  category?: string;
  reviewNotes?: string;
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
