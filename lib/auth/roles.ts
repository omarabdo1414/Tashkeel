const roleDashboards = {
  admin: '/admin/dashboard',
  moderator: '/moderator/dashboard',
  instructor: '/teacher/dashboard',
  student: '/student/dashboard',
} as const;

export type ApplicationRole = keyof typeof roleDashboards;

export function isApplicationRole(role: unknown): role is ApplicationRole {
  return typeof role === 'string' && Object.hasOwn(roleDashboards, role);
}

export function dashboardForRole(role: string) {
  return isApplicationRole(role) ? roleDashboards[role] : '/student/signin';
}
