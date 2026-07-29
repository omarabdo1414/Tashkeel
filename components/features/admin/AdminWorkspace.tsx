'use client';

import { ReactNode } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  Activity,
  BarChart3,
  Bell,
  BookOpen,
  ChevronDown,
  FileWarning,
  GraduationCap,
  Home,
  LogOut,
  Search,
  Settings,
  Users,
  WalletCards,
} from 'lucide-react';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import DashboardShell from '@/components/layout/DashboardShell';
import SidebarNav from '@/components/layout/SidebarNav';
import PageHeader from '@/components/shared/PageHeader';
import { NavItem } from '@/types/common';

interface AdminWorkspaceProps {
  displayName: string;
  children: ReactNode;
}

interface ReferenceSidebarProps {
  pathname: string;
  onNavigate?: () => void;
  onSettings: () => void;
  onSignOut: () => void;
}

const adminNavItems: NavItem[] = [
  { id: 'dashboard', label: 'Dashboard', icon: Home, href: '/admin/dashboard' },
  { id: 'users', label: 'Users', icon: Users, href: '/admin/users' },
  { id: 'courses', label: 'Courses', icon: BookOpen, href: '/admin/courses' },
  { id: 'reports', label: 'Reports', icon: FileWarning, href: '/admin/reports' },
  { id: 'activity', label: 'Audit activity', icon: Activity, href: '/admin/audit-logs' },
];

const adminReferenceNavItems: NavItem[] = [
  { id: 'dashboard', label: 'Dashboard', icon: Home, href: '/admin/dashboard' },
  { id: 'courses', label: 'Courses', icon: BookOpen, href: '/admin/courses' },
  { id: 'teachers', label: 'Teachers', icon: GraduationCap, href: '/admin/teachers' },
  { id: 'users', label: 'Users', icon: Users, href: '/admin/users' },
  { id: 'payroll', label: 'Payroll', icon: WalletCards, href: '/admin/payroll' },
  { id: 'reports', label: 'Reports', icon: BarChart3, href: '/admin/reports' },
];

const pageMetadata: Record<string, { title: string; subtitle: string }> = {
  '/admin/dashboard': {
    title: 'Admin dashboard',
    subtitle: 'Monitor platform health and resolve operational work.',
  },
  '/admin/users': {
    title: 'User management',
    subtitle: 'Manage roles and account access with auditable controls.',
  },
  '/admin/courses': {
    title: 'Courses',
    subtitle: 'Review course operations across the platform.',
  },
  '/admin/reports': {
    title: 'Reports',
    subtitle: 'Investigate reports that need administrative attention.',
  },
  '/admin/audit-logs': {
    title: 'Audit activity',
    subtitle: 'Review recent sensitive administrative actions.',
  },
};

function ReferenceSidebar({ pathname, onNavigate, onSettings, onSignOut }: ReferenceSidebarProps) {
  return (
    <aside className={'flex h-full w-64 flex-col border-r border-base-300 bg-base-100'} aria-label={'Admin dashboard navigation'}>
      <div className={'flex min-h-24 items-center px-6'}>
        <Link href={'/'} onClick={onNavigate} aria-label={'Tashkeel home'} className={'flex items-center gap-2'}>
          <Image
            src={'/Tashkeel_Logo-removebg-preview.png'}
            alt={''}
            width={42}
            height={42}
            className={'h-10 w-10 object-contain'}
            priority
          />
          <span className={'text-xl font-black tracking-tight'}>TASHKEEL</span>
        </Link>
      </div>

      <nav className={'flex-1 space-y-2 overflow-y-auto px-4 py-2'} aria-label={'Primary navigation'}>
        {adminReferenceNavItems.map((item) => {
          const isActive = pathname === item.href;

          return (
            <Link
              key={item.id}
              href={item.href ?? '/admin/dashboard'}
              aria-current={isActive ? 'page' : undefined}
              onClick={onNavigate}
              className={`flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
                isActive ? 'bg-orange-50 text-orange-600' : 'text-base-content/70 hover:bg-base-200 hover:text-base-content'
              }`}
            >
              <item.icon className={'h-5 w-5'} aria-hidden={'true'} />
              {item.label}
            </Link>
          );
        })}
      </nav>

      <footer className={'space-y-2 border-t border-base-300 p-4'} aria-label={'Account actions'}>
        <button type={'button'} className={'btn btn-ghost btn-sm btn-block justify-start font-medium'} onClick={onSettings}>
          <Settings className={'h-5 w-5'} aria-hidden={'true'} />
          Settings
        </button>
        <button type={'button'} className={'btn btn-ghost btn-sm btn-block justify-start font-medium'} onClick={onSignOut}>
          <LogOut className={'h-5 w-5'} aria-hidden={'true'} />
          Logout
        </button>
      </footer>
    </aside>
  );
}

function ReferenceHeader({ displayName, initials }: { displayName: string; initials: string }) {
  return (
    <header className={'bg-base-200 px-4 pb-5 pt-6 sm:px-6 lg:px-8'}>
      <div className={'flex flex-col gap-5 xl:flex-row xl:items-center xl:justify-between'}>
        <div>
          <h1 className={'text-2xl font-extrabold tracking-tight sm:text-3xl'}>Welcome back, {displayName}! <span aria-hidden={'true'}>👋</span></h1>
          <p className={'mt-2 text-sm text-base-content/65 sm:text-base'}>Here&apos;s what&apos;s happening in your platform today.</p>
        </div>

        <div className={'flex flex-wrap items-center gap-3 sm:gap-4'}>
          <label className={'input input-sm hidden w-56 items-center gap-2 border-base-300 bg-base-100 md:flex lg:w-64'}>
            <Search className={'h-4 w-4 text-base-content/50'} aria-hidden={'true'} />
            <input type={'search'} className={'grow'} placeholder={'Search anything...'} aria-label={'Search anything'} />
          </label>
          <span className={'hidden h-7 w-px bg-base-300 sm:block'} aria-hidden={'true'} />
          <button type={'button'} className={'indicator btn btn-ghost btn-circle btn-sm'} aria-label={'View notifications, 5 unread'}>
            <span className={'indicator-item badge badge-accent badge-xs'}>5</span>
            <Bell className={'h-5 w-5'} aria-hidden={'true'} />
          </button>
          <div className={'flex items-center gap-3'}>
            <Avatar className={'h-11 w-11 border border-base-300'}>
              <AvatarFallback className={'bg-orange-50 font-bold text-orange-800'}>{initials || 'AD'}</AvatarFallback>
            </Avatar>
            <div className={'hidden min-w-24 sm:block'}>
              <p className={'text-sm font-bold'}>{displayName} User</p>
              <p className={'mt-0.5 text-xs text-base-content/55'}>Super Admin</p>
            </div>
            <ChevronDown className={'hidden h-4 w-4 text-base-content/65 sm:block'} aria-hidden={'true'} />
          </div>
        </div>
      </div>
    </header>
  );
}

export default function AdminWorkspace({ displayName, children }: AdminWorkspaceProps) {
  const pathname = usePathname();
  const router = useRouter();
  const isReferenceDashboard = pathname === '/admin/dashboard';
  const metadata = pageMetadata[pathname] ?? pageMetadata['/admin/dashboard'];
  const activeTab = adminNavItems.find((item) => item.href === pathname)?.id ?? 'dashboard';
  const initials = displayName
    .split(' ')
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  return (
    <DashboardShell
      backgroundClass={isReferenceDashboard ? 'bg-base-200' : 'bg-slate-50'}
      sidebar={
        isReferenceDashboard ? (
          <ReferenceSidebar
            pathname={pathname}
            onSettings={() => router.push('/admin/settings')}
            onSignOut={() => router.push('/')}
          />
        ) : <SidebarNav
          accent={'green'}
          activeTab={activeTab}
          items={adminNavItems}
          profile={
            <div className={'flex items-center gap-3'}>
              <Avatar className={'h-10 w-10'}>
                <AvatarFallback>{initials || 'AD'}</AvatarFallback>
              </Avatar>
              <div className={'min-w-0'}>
                <p className={'truncate text-sm font-semibold text-gray-900'}>{displayName}</p>
                <p className={'text-xs text-gray-600'}>Platform Admin</p>
              </div>
            </div>
          }
          onSettings={() => router.push('/admin/settings')}
          onSignOut={() => router.push('/')}
        />
      }
      header={
        isReferenceDashboard ? (
          <ReferenceHeader displayName={displayName} initials={initials} />
        ) : <PageHeader
          title={metadata.title}
          subtitle={metadata.subtitle}
          actions={
            <Button type={'button'} variant={'outline'} size={'sm'} aria-label={'View notifications'}>
              <Bell className={'h-4 w-4'} aria-hidden={'true'} />
              <span className={'hidden sm:inline'}>Notifications</span>
            </Button>
          }
        />
      }
    >
      {children}
    </DashboardShell>
  );
}
