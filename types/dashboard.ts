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

export interface AdminOverview {
  totalUsers: number;
  activeUsers: number;
  pendingApprovals: number;
  openReports: number;
}

export interface ModeratorOverview {
  pendingReviews: number;
  inReview: number;
  escalated: number;
  openReports: number;
}

export interface StatusPresentation {
  label: string;
  tone: 'neutral' | 'success' | 'warning' | 'destructive';
}
