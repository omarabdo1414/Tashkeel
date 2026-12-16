export type TeacherNavigationHref =
  | '/teacher/dashboard'
  | '/teacher/courses'
  | '/teacher/students'
  | '/teacher/settings';

export interface TeacherNavigationItem {
  href: TeacherNavigationHref;
  label: string;
}

export const teacherPrimaryNavigation: readonly TeacherNavigationItem[] = [
  { href: '/teacher/dashboard', label: 'Dashboard' },
  { href: '/teacher/courses', label: 'My Courses' },
  { href: '/teacher/students', label: 'Students' },
];

export const teacherSettingsNavigation: readonly TeacherNavigationItem[] = [
  { href: '/teacher/settings', label: 'Settings' },
];

export function isTeacherRouteActive(pathname: string, href: TeacherNavigationHref) {
  return pathname === href || pathname.startsWith(`${href}/`);
}
