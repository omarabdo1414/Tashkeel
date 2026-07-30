import type { TeacherWorkspaceFixture } from '../types/teacher';

const learners = [
  {
    id: 'learner-maya',
    displayName: 'Maya Hassan',
    initials: 'MH',
    email: 'maya.hassan@example.com',
    progressPercentage: 82,
    attendancePercentage: 95,
    lastActiveAt: '2026-07-27T18:20:00.000Z',
  },
  {
    id: 'learner-omar',
    displayName: 'Omar Nasser',
    initials: 'ON',
    email: 'omar.nasser@example.com',
    progressPercentage: 74,
    attendancePercentage: 88,
    lastActiveAt: '2026-07-26T14:45:00.000Z',
  },
  {
    id: 'learner-lina',
    displayName: 'Lina Farouk',
    initials: 'LF',
    email: 'lina.farouk@example.com',
    progressPercentage: 91,
    attendancePercentage: 100,
    lastActiveAt: '2026-07-28T07:15:00.000Z',
  },
] as const;

const makeLearners = (count: number) =>
  Array.from({ length: count }, (_, index) => ({
    ...learners[index % learners.length],
    id: `${learners[index % learners.length].id}-${index + 1}`,
  }));

const instructorDashboardFixture = {
  metrics: [
    { label: 'Active learners', value: '128', change: '+12 this month', trend: 'UP' },
    { label: 'Live classes', value: '7', change: '2 start this week', trend: 'UP' },
    { label: 'Sessions taught', value: '42', change: '+8 from June', trend: 'UP' },
    { label: 'Pending reviews', value: '16', change: '4 due today', trend: 'STEADY' },
  ],
  rating: 4.8,
  completionRate: 86,
  recentActivity: [
    {
      id: 'activity-feedback-live-composition',
      title: 'Feedback published',
      detail: 'Reviewed 9 final exercises from Live Composition Studio.',
      occurredAt: '2026-07-26T15:30:00.000Z',
    },
    {
      id: 'activity-community-critique',
      title: 'Community critique opened',
      detail: 'Started the August critique thread for advanced learners.',
      occurredAt: '2026-07-27T09:10:00.000Z',
    },
  ],
} satisfies TeacherWorkspaceFixture['dashboard'];

const instructorClassFixtures = [
  {
    id: 'javascript-for-beginners',
    title: 'JavaScript for Beginners',
    subject: 'JavaScript',
    level: 'Intermediate',
    description: 'Learn JavaScript fundamentals and build interactive web experiences.',
    nextSessionAt: '2026-08-02T10:00:00.000Z',
    progressPercentage: 75,
    learners: makeLearners(25),
    submissions: [
      {
        id: 'submission-layout-audit',
        learnerId: 'learner-maya',
        title: 'Responsive layout audit',
        submittedAt: '2026-07-25T12:00:00.000Z',
        status: 'PENDING_REVIEW',
        score: null,
      },
      {
        id: 'submission-state-map',
        learnerId: 'learner-omar',
        title: 'State ownership map',
        submittedAt: '2026-07-24T10:20:00.000Z',
        status: 'REVIEWED',
        score: 88,
      },
    ],
  },
  {
    id: 'react-basics',
    title: 'React Basics',
    subject: 'Frontend Engineering',
    level: 'Beginner',
    description: 'Build modern user interfaces with React and understand its core concepts.',
    nextSessionAt: '2026-08-02T14:00:00.000Z',
    progressPercentage: 60,
    learners: makeLearners(18),
    submissions: [
      {
        id: 'submission-token-spec',
        learnerId: 'learner-lina',
        title: 'Token usage proposal',
        submittedAt: '2026-07-26T11:40:00.000Z',
        status: 'REVISION_REQUESTED',
        score: 72,
      },
    ],
  },
  {
    id: 'nodejs-backend-development',
    title: 'Node.js for Backend Development',
    subject: 'Backend Engineering',
    level: 'Intermediate',
    description: 'Build robust server-side applications and APIs with Node.js and Express.',
    nextSessionAt: '2026-08-02T16:00:00.000Z',
    progressPercentage: 80,
    learners: makeLearners(20),
    submissions: [
      {
        id: 'submission-portfolio-story',
        learnerId: 'learner-lina',
        title: 'Portfolio story refresh',
        submittedAt: '2026-07-27T16:05:00.000Z',
        status: 'PENDING_REVIEW',
        score: null,
      },
    ],
  },
  {
    id: 'cpp-programming-fundamentals',
    title: 'C++ Programming Fundamentals',
    subject: 'C++',
    level: 'Beginner',
    description: 'Learn C++ foundations, object-oriented programming, and data structures.',
    nextSessionAt: '2026-08-04T11:00:00.000Z',
    progressPercentage: 40,
    learners: makeLearners(15),
    submissions: [],
  },
  {
    id: 'python-programming',
    title: 'Python Programming',
    subject: 'Python',
    level: 'Beginner',
    description: 'Master Python from basic syntax to practical project development.',
    nextSessionAt: '2026-08-05T13:00:00.000Z',
    progressPercentage: 65,
    learners: makeLearners(22),
    submissions: [],
  },
] as const;

const instructorScheduleFixtures = [
  {
    id: 'session-javascript-beginners-1',
    classId: 'javascript-for-beginners',
    classTitle: 'JavaScript for Beginners',
    startsAt: '2026-08-02T10:00:00.000Z',
    durationMinutes: 90,
    learnerCount: 25,
    status: 'SCHEDULED',
  },
  {
    id: 'session-react-basics-1',
    classId: 'react-basics',
    classTitle: 'React Basics',
    startsAt: '2026-08-02T14:00:00.000Z',
    durationMinutes: 75,
    learnerCount: 18,
    status: 'SCHEDULED',
  },
  {
    id: 'session-nodejs-backend-1',
    classId: 'nodejs-backend-development',
    classTitle: 'Node.js for Backend Development',
    startsAt: '2026-08-02T16:00:00.000Z',
    durationMinutes: 60,
    learnerCount: 20,
    status: 'COMPLETED',
  },
  {
    id: 'session-javascript-beginners-cancelled',
    classId: 'javascript-for-beginners',
    classTitle: 'JavaScript for Beginners',
    startsAt: '2026-07-31T10:00:00.000Z',
    durationMinutes: 90,
    learnerCount: 28,
    status: 'CANCELLED',
  },
] as const;

const instructorProfileFixture = {
  biography:
    'Senior instructor focused on practical product interfaces, critique culture, and accessible design systems.',
  expertise: ['Frontend architecture', 'Design systems', 'Portfolio critique', 'Mentorship'],
  availability: ['Sunday 16:00-19:00', 'Tuesday 13:00-16:00', 'Thursday 17:00-19:00'],
  verificationStatus: 'VERIFIED',
  joinedAt: '2026-07-01T09:00:00.000Z',
} satisfies TeacherWorkspaceFixture['profile'];

const instructorFeedbackFixtures = [
  {
    id: 'feedback-maya',
    learnerName: 'Maya Hassan',
    learnerInitials: 'MH',
    rating: 5,
    comment: 'Clear critique notes with practical next steps for my dashboard project.',
    createdAt: '2026-07-22T12:15:00.000Z',
  },
  {
    id: 'feedback-omar',
    learnerName: 'Omar Nasser',
    learnerInitials: 'ON',
    rating: 4.6,
    comment: 'The review helped me simplify a complex component boundary.',
    createdAt: '2026-07-20T18:35:00.000Z',
  },
] as const;

const instructorReportFixtures = [
  {
    id: 'report-july-week-3',
    periodLabel: 'July week 3',
    generatedAt: '2026-07-21T06:00:00.000Z',
    attendancePercentage: 92,
    completionPercentage: 84,
    averageRating: 4.8,
  },
  {
    id: 'report-july-week-4',
    periodLabel: 'July week 4',
    generatedAt: '2026-07-28T06:00:00.000Z',
    attendancePercentage: 89,
    completionPercentage: 86,
    averageRating: 4.7,
  },
] as const;

const instructorPayoutFixtures = [
  {
    id: 'payout-july-core',
    periodLabel: 'July 2026 core sessions',
    amount: 5600,
    currency: 'EGP',
    paidAt: '2026-07-28T10:00:00.000Z',
    status: 'PENDING',
  },
  {
    id: 'payout-july-workshops',
    periodLabel: 'July 2026 workshops',
    amount: 2900,
    currency: 'EGP',
    paidAt: '2026-07-18T10:00:00.000Z',
    status: 'PAID',
  },
  {
    id: 'payout-august-advance',
    periodLabel: 'August 2026 advance',
    amount: 3200,
    currency: 'EGP',
    paidAt: '2026-08-05T10:00:00.000Z',
    status: 'PROCESSING',
  },
] as const;

const instructorProjectFixtures = [
  {
    id: 'project-maya-dashboard',
    classId: 'react-patterns',
    studentName: 'Maya Hassan',
    studentInitials: 'MH',
    title: 'Analytics dashboard refresh',
    submittedAt: '2026-07-27T13:10:00.000Z',
    status: 'PENDING_REVIEW',
    score: null,
  },
  {
    id: 'project-omar-components',
    classId: 'react-patterns',
    studentName: 'Omar Nasser',
    studentInitials: 'ON',
    title: 'Component API audit',
    submittedAt: '2026-07-23T09:45:00.000Z',
    status: 'APPROVED',
    score: 91,
  },
  {
    id: 'project-lina-tokens',
    classId: 'brand-systems',
    studentName: 'Lina Farouk',
    studentInitials: 'LF',
    title: 'Role dashboard token map',
    submittedAt: '2026-08-01T08:00:00.000Z',
    status: 'IN_REVIEW',
    score: null,
  },
] as const;

const instructorCommunityFixtures = [
  {
    id: 'community-august-critique',
    type: 'ANNOUNCEMENT',
    title: 'August critique calendar',
    authorName: 'Dr. Sarah Johnson',
    body: 'Studio critique groups are posted for the first two weeks of August.',
    postedAt: '2026-07-27T08:00:00.000Z',
    responseCount: 14,
  },
  {
    id: 'community-layout-thread',
    type: 'DISCUSSION',
    title: 'Handling dense dashboard tables on mobile',
    authorName: 'Maya Hassan',
    body: 'Looking for examples of tables that preserve scan speed without horizontal chaos.',
    postedAt: '2026-07-25T19:25:00.000Z',
    responseCount: 8,
  },
  {
    id: 'community-portfolio-group',
    type: 'GROUP',
    title: 'Portfolio clinic cohort',
    authorName: 'Tashkeel Learning',
    body: 'A focused space for critique notes, project updates, and mentor office hours.',
    postedAt: '2026-07-18T11:00:00.000Z',
    responseCount: 31,
  },
] as const;

const instructorSettingsFixture = {
  emailNotifications: true,
  sessionReminders: true,
  communityUpdates: false,
  profileVisibleToLearners: true,
  availabilityVisibleToLearners: true,
} satisfies TeacherWorkspaceFixture['settings'];

export const teacherWorkspaceFixture: TeacherWorkspaceFixture = {
  identity: {
    displayName: 'Omar Abdelaleem',
    email: 'omarabdo6063@gmail.com',
    roleLabel: 'Senior Instructor',
    initials: 'SJ',
    notificationCount: 4,
  },
  dashboard: instructorDashboardFixture,
  classes: instructorClassFixtures,
  schedule: instructorScheduleFixtures,
  profile: instructorProfileFixture,
  feedback: instructorFeedbackFixtures,
  reports: instructorReportFixtures,
  payouts: instructorPayoutFixtures,
  projects: instructorProjectFixtures,
  community: instructorCommunityFixtures,
  settings: instructorSettingsFixture,
};

export function getTeacherClassById(classId: string) {
  return teacherWorkspaceFixture.classes.find(({ id }) => id === classId);
}
