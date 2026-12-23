'use client';

import { usePathname } from 'next/navigation';
import type { ReactNode } from 'react';
import { BookOpen, Home, UsersRound } from 'lucide-react';
import DashboardShell from '@/components/layout/DashboardShell';
import DashboardProfile from '@/components/layout/DashboardProfile';
import DashboardAccountMenu from '@/components/layout/DashboardAccountMenu';
import SidebarNav from '@/components/layout/SidebarNav';
import { getActiveDashboardItem } from '@/components/layout/dashboard-pathname';
import type { TeacherIdentity } from '@/types/teacher';
import type { NavItem } from '@/types/common';
import { signOutDashboard } from '@/lib/dashboard/sign-out';
import { useLocale } from '@/components/i18n/LocaleProvider';
import { localizedHref, translate } from '@/lib/i18n/messages';

export interface TeacherShellProps {
  identity: TeacherIdentity;
  children: ReactNode;
}

export default function TeacherShell({ identity, children }: TeacherShellProps) {
  const pathname = usePathname();
  const locale = useLocale();
  const teacherNavItems: NavItem[] = [
    { id: 'dashboard', label: translate(locale, 'dashboard.dashboard'), icon: Home, href: localizedHref(locale, '/teacher/dashboard') },
    { id: 'courses', label: translate(locale, 'dashboard.myCourses'), icon: BookOpen, href: localizedHref(locale, '/teacher/courses') },
    { id: 'students', label: translate(locale, 'dashboard.students'), icon: UsersRound, href: localizedHref(locale, '/teacher/students') },
  ];
  const activeItem = getActiveDashboardItem(pathname, teacherNavItems);
  const roleLabel = identity.roleLabel === 'Administrator'
    ? translate(locale, 'dashboard.admin')
    : !identity.roleLabel || identity.roleLabel === 'Instructor'
      ? translate(locale, 'dashboard.teacherRole')
      : identity.roleLabel;
  const profile = (
    <DashboardProfile
      displayName={identity.displayName}
      roleLabel={roleLabel}
      initials={identity.initials}
    />
  );

  return (
    <DashboardShell
      identity={<DashboardAccountMenu displayName={identity.displayName} roleLabel={roleLabel} initials={identity.initials} settingsHref={localizedHref(locale, '/teacher/settings')} onSignOut={() => signOutDashboard(localizedHref(locale, '/teacher/signin'))} />}
      items={teacherNavItems}
      sidebar={
        <SidebarNav
          accent="green"
          activeTab={activeItem?.id ?? ''}
          items={teacherNavItems}
          profile={profile}
          settingsHref={localizedHref(locale, '/teacher/settings')}
          onSignOut={() => signOutDashboard(localizedHref(locale, '/teacher/signin'))}
        />
      }
    >
      {children}
    </DashboardShell>
  );
}
