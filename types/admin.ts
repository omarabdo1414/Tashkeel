export interface AdminCoursePreview {
  id: string;
  title: string;
  teacherName: string;
  category: string;
  status: 'PUBLISHED' | 'IN_REVIEW' | 'DRAFT';
  enrollments: number;
  rating: number;
  updatedAt: string;
}

export interface AdminTeacherPreview {
  id: string;
  name: string;
  expertise: string[];
  status: 'VERIFIED' | 'PENDING' | 'SUSPENDED';
  activeCourses: number;
  learnerCount: number;
  rating: number;
  lastActiveAt: string;
}

export interface AdminPayrollPreview {
  id: string;
  teacherName: string;
  period: string;
  grossAmount: number;
  status: 'PAID' | 'PENDING' | 'FAILED';
  payoutAt?: string;
}

export interface AdminReportSummary {
  id: 'learning' | 'engagement' | 'feedback' | 'revenue';
  label: string;
  value: string;
  comparison: string;
  tone: 'success' | 'warning' | 'info' | 'accent';
}

export interface AdminReportTrendPoint {
  label: string;
  learning: number;
  engagement: number;
  revenue: number;
}

export interface AdminAuditLogPreview {
  id: string;
  actor: string;
  action: string;
  target: string;
  risk: 'ROUTINE' | 'SENSITIVE' | 'HIGH';
  occurredAt: string;
}

export interface AdminSettingsPreview {
  enrollmentMode: 'OPEN' | 'APPROVAL_REQUIRED';
  moderationEnabled: boolean;
  weeklyDigestEnabled: boolean;
  payoutDay: number;
}
