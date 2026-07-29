export type DashboardMetricTone = 'orange' | 'green' | 'amber' | 'purple';
export type DashboardCourseStatus = 'Published' | 'Draft';
export type DashboardActivityTone = 'green' | 'orange' | 'purple' | 'amber';

export interface AdminDashboardMetric {
  id: string;
  label: string;
  value: string;
  change: string;
  tone: DashboardMetricTone;
  icon: 'courses' | 'users' | 'teachers' | 'revenue';
}

export interface AdminDashboardTrendPoint {
  label: string;
  users: number;
  courses: number;
  revenue: number;
}

export interface AdminDashboardRole {
  label: string;
  percentage: number;
  count: number;
  color: string;
}

export interface AdminDashboardCourse {
  id: string;
  title: string;
  creator: string;
  status: DashboardCourseStatus;
  artwork: 'javascript' | 'react' | 'cpp' | 'python';
}

export interface AdminDashboardTeacher {
  id: string;
  name: string;
  courseCount: number;
  rating: number;
  initials: string;
}

export interface AdminDashboardActivity {
  id: string;
  description: string;
  occurred: string;
  tone: DashboardActivityTone;
  icon: 'course' | 'user' | 'teacher' | 'payment';
}

export interface AdminDashboardMock {
  metrics: AdminDashboardMetric[];
  trends: AdminDashboardTrendPoint[];
  roles: AdminDashboardRole[];
  courses: AdminDashboardCourse[];
  teachers: AdminDashboardTeacher[];
  activities: AdminDashboardActivity[];
}
