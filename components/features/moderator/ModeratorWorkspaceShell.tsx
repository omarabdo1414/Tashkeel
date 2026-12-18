'use client';

import { ReactNode } from 'react';
import { usePathname } from 'next/navigation';
import { BookCheck, CreditCard, Home, UsersRound } from 'lucide-react';
import DashboardShell from '@/components/layout/DashboardShell';
import DashboardProfile from '@/components/layout/DashboardProfile';
import SidebarNav from '@/components/layout/SidebarNav';
import { NavItem } from '@/types/common';
import { signOutDashboard } from '@/lib/dashboard/sign-out';
import { useLocale } from '@/components/i18n/LocaleProvider';
import { translate } from '@/lib/i18n/messages';

interface ModeratorWorkspaceShellProps {
  children: ReactNode;
  displayName: string;
  roleLabel?: string;
}

export default function ModeratorWorkspaceShell({
  children,
  displayName,
  roleLabel = 'Moderator',
}: ModeratorWorkspaceShellProps) {
  const pathname = usePathname();
  const locale = useLocale();
  const moderatorNavItems: NavItem[] = [
    { id: 'dashboard', label: translate(locale, 'dashboard.dashboard'), icon: Home, href: '/moderator/dashboard' },
    { id: 'course-review', label: translate(locale, 'dashboard.courseReview'), icon: BookCheck, href: '/moderator/course-review' },
    { id: 'students', label: translate(locale, 'dashboard.students'), icon: UsersRound, href: '/moderator/students' },
    { id: 'payments', label: translate(locale, 'dashboard.payments'), icon: CreditCard, href: '/moderator/payments' },
  ];
  const activeItem = moderatorNavItems.find((item) => pathname === item.href || pathname.startsWith(`${item.href}/`)) ?? moderatorNavItems[0];
  const initials = displayName
    .split(/\s+/)
    .filter(Boolean)
    .map((part) => part.charAt(0))
    .join('')
    .slice(0, 2)
    .toUpperCase();

  const profile = <DashboardProfile displayName={displayName} roleLabel={roleLabel} initials={initials} />;

  return (
    <DashboardShell
      backgroundClass={'bg-gray-50'}
      identity={<DashboardProfile displayName={displayName} roleLabel={roleLabel} initials={initials} compact />}
      items={moderatorNavItems}
      sidebar={
        <SidebarNav
          accent={'green'}
          activeTab={activeItem.id}
          items={moderatorNavItems}
          onSignOut={() => signOutDashboard()}
          profile={profile}
        />
      }
    >
      {children}
    </DashboardShell>
  );
}
