import type {
  AdminOverview,
  DashboardUser,
  ModeratorOverview,
  ReviewQueueItem,
} from '../../types/dashboard';

export const dashboardFixtures: {
  adminOverview: AdminOverview;
  moderatorOverview: ModeratorOverview;
  users: DashboardUser[];
  reviewQueue: ReviewQueueItem[];
} = {
  adminOverview: {
    totalUsers: 4,
    activeUsers: 3,
    pendingApprovals: 1,
    openReports: 2,
    totalStudents: 1,
    approvedTutors: 1,
    pendingTutorApprovals: 1,
    publishedCourses: 3,
    coursesInReview: 1,
    enrollments: 24,
    signupActivity: [{ date: '2026-07-21', value: 3 }],
    enrollmentActivity: [{ date: '2026-07-21', value: 8 }],
    actionQueue: [{ id: 'application-1', title: 'Tutor application', description: 'Awaiting verification', status: 'PENDING', href: '/admin/users' }],
    activity: [{ id: 'activity-1', action: 'Submitted', subject: 'Arabic grammar course', actor: 'Tutor Example', occurredAt: '2026-07-21T09:00:00.000Z' }],
  },
  moderatorOverview: {
    pendingReviews: 1,
    inReview: 0,
    escalated: 1,
    openReports: 2,
    pendingTutorVerifications: 1,
    reportedUsers: 1,
    weeklyCompletions: 5,
    averageReviewHours: 18,
    activity: [{ id: 'activity-2', action: 'Escalated', subject: 'Course review', actor: 'Moderator Example', occurredAt: '2026-07-21T10:00:00.000Z' }],
  },
  users: [
    { id: 'user-admin', displayName: 'Admin Example', email: 'admin@example.test', role: 'ADMIN', status: 'ACTIVE', confirmed: true, blocked: false, createdAt: '2026-01-01T00:00:00.000Z' },
    { id: 'user-tutor', displayName: 'Tutor Example', email: 'tutor@example.test', role: 'TUTOR', status: 'ACTIVE', confirmed: true, blocked: false, createdAt: '2026-02-01T00:00:00.000Z' },
    { id: 'user-pending', displayName: 'Pending Tutor', email: 'pending@example.test', role: 'TUTOR', status: 'PENDING', confirmed: false, blocked: false, createdAt: '2026-07-01T00:00:00.000Z' },
  ],
  reviewQueue: [
    { id: 'course-1', title: 'Arabic Grammar Foundations', tutorId: 'user-tutor', tutorName: 'Tutor Example', submittedAt: '2026-07-20T09:00:00.000Z', status: 'PENDING', category: 'Arabic', reviewNotes: '' },
  ],
};