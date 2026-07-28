export type TeacherNavigationHref =
  | '/teacher/dashboard'
  | '/teacher/classes'
  | '/teacher/profile'
  | '/teacher/schedule'
  | '/teacher/reports'
  | '/teacher/payroll'
  | '/teacher/projects'
  | '/teacher/community'
  | '/teacher/settings';

export interface TeacherNavigationItem {
  href: TeacherNavigationHref;
  label: string;
}

export const teacherPrimaryNavigation: readonly TeacherNavigationItem[] = [
  { href: '/teacher/dashboard', label: 'Dashboard' },
  { href: '/teacher/classes', label: 'My Classes' },
  { href: '/teacher/profile', label: 'Profile' },
  { href: '/teacher/schedule', label: 'Schedule' },
  { href: '/teacher/reports', label: 'Reports' },
  { href: '/teacher/payroll', label: 'Payroll' },
  { href: '/teacher/projects', label: 'Student Projects' },
  { href: '/teacher/community', label: 'Community' },
];

export const teacherSettingsNavigation: readonly TeacherNavigationItem[] = [
  { href: '/teacher/settings', label: 'Settings' },
];

export function isTeacherRouteActive(pathname: string, href: TeacherNavigationHref) {
  return pathname === href || pathname.startsWith(`${href}/`);
}
