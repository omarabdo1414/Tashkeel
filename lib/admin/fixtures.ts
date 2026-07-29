import type {
  AdminAuditLogPreview,
  AdminCoursePreview,
  AdminPayrollPreview,
  AdminReportSummary,
  AdminReportTrendPoint,
  AdminSettingsPreview,
  AdminTeacherPreview,
} from '@/types/admin';

export const adminPreviewFixtures: {
  courses: AdminCoursePreview[];
  teachers: AdminTeacherPreview[];
  payroll: AdminPayrollPreview[];
  reportSummaries: AdminReportSummary[];
  reportTrend: AdminReportTrendPoint[];
  auditLogs: AdminAuditLogPreview[];
  settings: AdminSettingsPreview;
} = {
  courses: [
    { id: 'course-arabic-foundations', title: 'Arabic Foundations for Everyday Conversation', teacherName: 'Nour El Din', category: 'Languages', status: 'PUBLISHED', enrollments: 184, rating: 4.8, updatedAt: '2026-07-27T09:30:00.000Z' },
    { id: 'course-data-storytelling', title: 'Data Storytelling with Practical Dashboards', teacherName: 'Salma Fawzy', category: 'Business', status: 'IN_REVIEW', enrollments: 0, rating: 4.6, updatedAt: '2026-07-26T14:15:00.000Z' },
    { id: 'course-product-design', title: 'Product Design Systems from First Principles', teacherName: 'Omar Khaled', category: 'Design', status: 'DRAFT', enrollments: 0, rating: 4.5, updatedAt: '2026-07-25T11:45:00.000Z' },
    { id: 'course-python-automation', title: 'Python Automation for Busy Teams', teacherName: 'Hana Adel', category: 'Technology', status: 'PUBLISHED', enrollments: 267, rating: 4.9, updatedAt: '2026-07-24T16:20:00.000Z' },
    { id: 'course-leadership', title: 'Leadership Habits for New Managers', teacherName: 'Karim Mostafa', category: 'Leadership', status: 'IN_REVIEW', enrollments: 34, rating: 4.3, updatedAt: '2026-07-23T08:00:00.000Z' },
    { id: 'course-accessible-learning', title: 'Designing Accessible, Inclusive Digital Learning Experiences for Multilingual Communities', teacherName: 'Dr. Layla Abdelrahman El Shazly', category: 'Education', status: 'DRAFT', enrollments: 0, rating: 4.7, updatedAt: '2026-07-22T13:10:00.000Z' },
  ],
  teachers: [
    { id: 'teacher-nour-el-din', name: 'Nour El Din', expertise: ['Arabic', 'Conversation'], status: 'VERIFIED', activeCourses: 3, learnerCount: 482, rating: 4.8, lastActiveAt: '2026-07-28T10:05:00.000Z' },
    { id: 'teacher-salma-fawzy', name: 'Salma Fawzy', expertise: ['Analytics', 'Business'], status: 'PENDING', activeCourses: 1, learnerCount: 34, rating: 4.6, lastActiveAt: '2026-07-27T12:20:00.000Z' },
    { id: 'teacher-omar-khaled', name: 'Omar Khaled', expertise: ['UX', 'Design Systems'], status: 'VERIFIED', activeCourses: 4, learnerCount: 713, rating: 4.9, lastActiveAt: '2026-07-27T08:40:00.000Z' },
    { id: 'teacher-hana-adel', name: 'Hana Adel', expertise: ['Python', 'Automation'], status: 'VERIFIED', activeCourses: 2, learnerCount: 267, rating: 4.7, lastActiveAt: '2026-07-26T17:30:00.000Z' },
    { id: 'teacher-karim-mostafa', name: 'Karim Mostafa', expertise: ['Leadership', 'Coaching'], status: 'SUSPENDED', activeCourses: 0, learnerCount: 91, rating: 4.1, lastActiveAt: '2026-07-18T09:00:00.000Z' },
    { id: 'teacher-layla-el-shazly', name: 'Dr. Layla Abdelrahman El Shazly', expertise: ['Accessibility', 'Instructional Design'], status: 'PENDING', activeCourses: 1, learnerCount: 0, rating: 4.5, lastActiveAt: '2026-07-25T15:45:00.000Z' },
  ],
  payroll: [
    { id: 'payroll-2026-07-nour', teacherName: 'Nour El Din', period: 'July 2026', grossAmount: 18450, status: 'PAID', payoutAt: '2026-07-25T08:00:00.000Z' },
    { id: 'payroll-2026-07-salma', teacherName: 'Salma Fawzy', period: 'July 2026', grossAmount: 5320, status: 'PENDING' },
    { id: 'payroll-2026-07-omar', teacherName: 'Omar Khaled', period: 'July 2026', grossAmount: 24100, status: 'PAID', payoutAt: '2026-07-25T08:05:00.000Z' },
    { id: 'payroll-2026-07-hana', teacherName: 'Hana Adel', period: 'July 2026', grossAmount: 12875, status: 'FAILED' },
    { id: 'payroll-2026-07-karim', teacherName: 'Karim Mostafa', period: 'July 2026', grossAmount: 0, status: 'PENDING' },
    { id: 'payroll-2026-07-layla', teacherName: 'Dr. Layla Abdelrahman El Shazly', period: 'July 2026', grossAmount: 6450, status: 'PAID', payoutAt: '2026-07-25T08:10:00.000Z' },
  ],
  reportSummaries: [
    { id: 'learning', label: 'Course completion', value: '78.4%', comparison: '+4.2% from last month', tone: 'success' },
    { id: 'engagement', label: 'Weekly active learners', value: '2,418', comparison: '+8.6% from last month', tone: 'info' },
    { id: 'feedback', label: 'Open feedback items', value: '19', comparison: '6 need moderation review', tone: 'warning' },
    { id: 'revenue', label: 'Monthly gross revenue', value: 'EGP 184,300', comparison: '+12.1% from last month', tone: 'accent' },
  ],
  reportTrend: [
    { label: 'Week 1', learning: 68, engagement: 1840, revenue: 38200 },
    { label: 'Week 2', learning: 70, engagement: 1925, revenue: 41100 },
    { label: 'Week 3', learning: 69, engagement: 1978, revenue: 42900 },
    { label: 'Week 4', learning: 72, engagement: 2056, revenue: 44750 },
    { label: 'Week 5', learning: 74, engagement: 2138, revenue: 46100 },
    { label: 'Week 6', learning: 75, engagement: 2210, revenue: 47900 },
    { label: 'Week 7', learning: 77, engagement: 2316, revenue: 50200 },
    { label: 'Week 8', learning: 78, engagement: 2418, revenue: 53100 },
  ],
  auditLogs: [
    { id: 'audit-001', actor: 'Nadia Ibrahim', action: 'Published course', target: 'Arabic Foundations for Everyday Conversation', risk: 'ROUTINE', occurredAt: '2026-07-28T09:15:00.000Z' },
    { id: 'audit-002', actor: 'Ahmed Samir', action: 'Updated payout details', target: 'Nour El Din payroll profile', risk: 'SENSITIVE', occurredAt: '2026-07-28T08:42:00.000Z' },
    { id: 'audit-003', actor: 'Nadia Ibrahim', action: 'Suspended teacher account', target: 'Karim Mostafa', risk: 'HIGH', occurredAt: '2026-07-27T16:20:00.000Z' },
    { id: 'audit-004', actor: 'Mona Atef', action: 'Requested course changes', target: 'Data Storytelling with Practical Dashboards', risk: 'ROUTINE', occurredAt: '2026-07-27T13:05:00.000Z' },
    { id: 'audit-005', actor: 'Ahmed Samir', action: 'Enabled weekly digest', target: 'Administrator notifications', risk: 'SENSITIVE', occurredAt: '2026-07-26T11:00:00.000Z' },
    { id: 'audit-006', actor: 'Nadia Ibrahim', action: 'Restored learner access', target: 'Learner account #L-4831', risk: 'HIGH', occurredAt: '2026-07-25T18:30:00.000Z' },
  ],
  settings: {
    enrollmentMode: 'APPROVAL_REQUIRED',
    moderationEnabled: true,
    weeklyDigestEnabled: true,
    payoutDay: 25,
  },
};
