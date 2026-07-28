export interface TeacherDashboardUser {
  firstName: string;
  lastName: string;
  email: string;
  profileImage: string;
  totalStudents: number;
  activeCourses: number;
  completedSessions: number;
  monthlyRating: number;
  monthlyEarnings: number;
}

export interface TeacherClassRow {
  id: string;
  className: string;
  nextSession: string;
  students: number;
}

export interface TeacherIdentity {
  displayName: string;
  email: string;
  roleLabel: string;
  initials: string;
  notificationCount: number;
}

export interface TeacherMetric {
  label: string;
  value: string;
  change: string;
  trend: 'UP' | 'DOWN' | 'STEADY';
}

export interface TeacherLearner {
  id: string;
  displayName: string;
  initials: string;
  email: string;
  progressPercentage: number;
  attendancePercentage: number;
  lastActiveAt: string;
}

export interface TeacherSubmission {
  id: string;
  learnerId: string;
  title: string;
  submittedAt: string;
  status: 'PENDING_REVIEW' | 'REVIEWED' | 'REVISION_REQUESTED';
  score: number | null;
}

export interface TeacherClass {
  id: string;
  title: string;
  subject: string;
  level: string;
  description: string;
  nextSessionAt: string;
  progressPercentage: number;
  learners: readonly TeacherLearner[];
  submissions: readonly TeacherSubmission[];
}

export interface TeacherScheduleSession {
  id: string;
  classId: string;
  classTitle: string;
  startsAt: string;
  durationMinutes: number;
  learnerCount: number;
  status: 'SCHEDULED' | 'COMPLETED' | 'CANCELLED';
}

export interface TeacherFeedback {
  id: string;
  learnerName: string;
  learnerInitials: string;
  rating: number;
  comment: string;
  createdAt: string;
}

export interface TeacherReport {
  id: string;
  periodLabel: string;
  generatedAt: string;
  attendancePercentage: number;
  completionPercentage: number;
  averageRating: number;
}

export interface TeacherPayout {
  id: string;
  periodLabel: string;
  amount: number;
  currency: 'EGP';
  paidAt: string;
  status: 'PENDING' | 'PROCESSING' | 'PAID';
}

export interface TeacherProjectReview {
  id: string;
  classId: string;
  studentName: string;
  studentInitials: string;
  title: string;
  submittedAt: string;
  status: 'PENDING_REVIEW' | 'IN_REVIEW' | 'APPROVED' | 'CHANGES_REQUESTED';
  score: number | null;
}

export interface TeacherCommunityItem {
  id: string;
  type: 'ANNOUNCEMENT' | 'DISCUSSION' | 'GROUP';
  title: string;
  authorName: string;
  body: string;
  postedAt: string;
  responseCount: number;
}

export interface TeacherProfileData {
  biography: string;
  expertise: readonly string[];
  availability: readonly string[];
  verificationStatus: 'VERIFIED';
  joinedAt: string;
}

export interface TeacherSettingsData {
  emailNotifications: boolean;
  sessionReminders: boolean;
  communityUpdates: boolean;
  profileVisibleToLearners: boolean;
  availabilityVisibleToLearners: boolean;
}

export interface TeacherDashboardData {
  metrics: readonly TeacherMetric[];
  rating: number;
  completionRate: number;
  recentActivity: readonly {
    id: string;
    title: string;
    detail: string;
    occurredAt: string;
  }[];
}

export interface TeacherWorkspaceFixture {
  identity: TeacherIdentity;
  dashboard: TeacherDashboardData;
  classes: readonly TeacherClass[];
  schedule: readonly TeacherScheduleSession[];
  profile: TeacherProfileData;
  feedback: readonly TeacherFeedback[];
  reports: readonly TeacherReport[];
  payouts: readonly TeacherPayout[];
  projects: readonly TeacherProjectReview[];
  community: readonly TeacherCommunityItem[];
  settings: TeacherSettingsData;
}
