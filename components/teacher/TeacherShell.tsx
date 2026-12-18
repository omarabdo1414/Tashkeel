'use client';

import { usePathname, useRouter } from 'next/navigation';
import type { ReactNode } from 'react';
import { BookOpen, Home, UsersRound } from 'lucide-react';
import DashboardShell from '@/components/layout/DashboardShell';
import DashboardProfile from '@/components/layout/DashboardProfile';
import SidebarNav from '@/components/layout/SidebarNav';
import type { TeacherIdentity } from '@/types/teacher';
import type { NavItem } from '@/types/common';
import { signOutDashboard } from '@/lib/dashboard/sign-out';
import { useLocale } from '@/components/i18n/LocaleProvider';
import { translate } from '@/lib/i18n/messages';

export interface TeacherShellProps {
  identity: TeacherIdentity;
  children: ReactNode;
}

export default function TeacherShell({ identity, children }: TeacherShellProps) {
  const pathname = usePathname();
  const router = useRouter();
  const locale = useLocale();
  const teacherNavItems: NavItem[] = [
    { id: 'dashboard', label: translate(locale, 'dashboard.dashboard'), icon: Home, href: '/teacher/dashboard' },
    { id: 'courses', label: translate(locale, 'dashboard.myCourses'), icon: BookOpen, href: '/teacher/courses' },
    { id: 'students', label: translate(locale, 'dashboard.students'), icon: UsersRound, href: '/teacher/students' },
  ];
  const activeItem = teacherNavItems.find((item) => item.href && (pathname === item.href || pathname.startsWith(`${item.href}/`))) ?? teacherNavItems[0];
  const profile = (
    <DashboardProfile
      displayName={identity.displayName}
      roleLabel={identity.roleLabel || translate(locale, 'dashboard.teacherRole')}
      initials={identity.initials}
    />
  );

  return (
    <DashboardShell
      identity={
        <DashboardProfile
          displayName={identity.displayName}
          roleLabel={identity.roleLabel || translate(locale, 'dashboard.teacherRole')}
          initials={identity.initials}
          compact
        />
      }
      items={teacherNavItems}
      sidebar={
        <SidebarNav
          accent="green"
          activeTab={activeItem.id}
          items={teacherNavItems}
          profile={profile}
          onSettings={() => router.push('/teacher/settings')}
          onSignOut={() => signOutDashboard('/teacher/signin')}
        />
      }
    >
      {children}
    </DashboardShell>
  );
}
