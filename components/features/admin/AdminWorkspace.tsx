'use client';

import { ReactNode, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  Activity,
  BarChart3,
  Bell,
  BookOpen,
  ChevronDown,
  GraduationCap,
  Home,
  LogOut,
  Menu,
  Search,
  Settings,
  Users,
  WalletCards,
} from 'lucide-react';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { NavItem } from '@/types/common';
import { signOutDashboard } from '@/lib/dashboard/sign-out';

interface AdminWorkspaceProps {
  displayName: string;
  children: ReactNode;
}

interface AdminSidebarProps {
  pathname: string;
  onNavigate: () => void;
  onSettings: () => void;
  onSignOut: () => void;
}

const adminNavItems: NavItem[] = [
  { id: 'dashboard', label: 'Dashboard', icon: Home, href: '/admin/dashboard' },
  { id: 'users', label: 'Users', icon: Users, href: '/admin/users' },
  { id: 'courses', label: 'Courses', icon: BookOpen, href: '/admin/courses' },
  { id: 'teachers', label: 'Teachers', icon: GraduationCap, href: '/admin/teachers' },
  { id: 'payroll', label: 'Payroll', icon: WalletCards, href: '/admin/payroll' },
  { id: 'reports', label: 'Reports', icon: BarChart3, href: '/admin/reports' },
  { id: 'audit', label: 'Audit Activity', icon: Activity, href: '/admin/audit-logs' },
  { id: 'settings', label: 'Settings', icon: Settings, href: '/admin/settings' },
];

export function isAdminRouteActive(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(`${href}/`);
}

function AdminSidebar({ pathname, onNavigate, onSettings, onSignOut }: AdminSidebarProps) {
  return (
    <aside className={'flex min-h-full w-64 flex-col border-r border-base-300 bg-base-100'} aria-label={'Admin navigation'}>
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

      <nav className={'flex-1 space-y-1 overflow-y-auto px-4 py-2'} aria-label={'Primary navigation'}>
        {adminNavItems.map((item) => {
          const href = item.href ?? '/admin/dashboard';
          const isActive = isAdminRouteActive(pathname, href);

          return (
            <Link
              key={item.id}
              href={href}
              aria-current={isActive ? 'page' : undefined}
              onClick={onNavigate}
              className={`flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
                isActive ? 'bg-primary text-primary-content' : 'text-base-content/70 hover:bg-base-200 hover:text-base-content'
              }`}
            >
              <item.icon className={'h-5 w-5'} aria-hidden={'true'} />
              {item.label}
            </Link>
          );
        })}
      </nav>

      <footer className={'space-y-1 border-t border-base-300 p-4'} aria-label={'Account actions'}>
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

function AdminTopBar({
  displayName,
  initials,
  onOpenNavigation,
}: {
  displayName: string;
  initials: string;
  onOpenNavigation: () => void;
}) {
  return (
    <header className={'navbar sticky top-0 z-30 min-h-16 border-b border-base-300 bg-base-100 px-4 shadow-sm sm:px-6'}>
      <div className={'navbar-start gap-2'}>
        <button type={'button'} className={'btn btn-ghost btn-circle btn-sm lg:hidden'} aria-label={'Open admin navigation'} onClick={onOpenNavigation}>
          <Menu className={'h-5 w-5'} aria-hidden={'true'} />
        </button>
      </div>
      <div className={'navbar-center hidden flex-1 md:flex'}>
        <label className={'input input-sm w-full max-w-md items-center gap-2 border-base-300 bg-base-200'}>
          <Search className={'h-4 w-4 text-base-content/55'} aria-hidden={'true'} />
          <input type={'search'} className={'grow'} placeholder={'Search'} aria-label={'Search admin workspace'} />
        </label>
      </div>
      <div className={'navbar-end gap-1'}>
        <button type={'button'} className={'btn btn-ghost btn-circle btn-sm'} aria-label={'View notifications'}>
          <Bell className={'h-5 w-5'} aria-hidden={'true'} />
        </button>
        <button type={'button'} className={'btn btn-ghost h-auto min-h-0 gap-2 px-2'} aria-label={'Administrator account controls'}>
          <Avatar className={'h-9 w-9 border border-base-300'}>
            <AvatarFallback className={'bg-primary font-bold text-primary-content'}>{initials || 'AD'}</AvatarFallback>
          </Avatar>
          <span className={'hidden text-left sm:block'}>
            <span className={'block text-sm font-semibold'}>{displayName}</span>
            <span className={'block text-xs text-base-content/60'}>Administrator</span>
          </span>
          <ChevronDown className={'hidden h-4 w-4 text-base-content/60 sm:block'} aria-hidden={'true'} />
        </button>
      </div>
    </header>
  );
}

export default function AdminWorkspace({ displayName, children }: AdminWorkspaceProps) {
  const pathname = usePathname();
  const router = useRouter();
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const initials = displayName
    .split(' ')
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  return (
    <div className={'drawer lg:drawer-open'}>
      <input
        id={'admin-navigation-drawer'}
        type={'checkbox'}
        className={'drawer-toggle'}
        checked={isDrawerOpen}
        onChange={(event) => setIsDrawerOpen(event.target.checked)}
      />
      <div className={'drawer-content min-h-screen bg-base-200'}>
        <AdminTopBar displayName={displayName} initials={initials} onOpenNavigation={() => setIsDrawerOpen(true)} />
        <main className={'p-4 sm:p-6'}>{children}</main>
      </div>
      <div className={'drawer-side'}>
        <label htmlFor={'admin-navigation-drawer'} aria-label={'Close admin navigation'} className={'drawer-overlay'} />
        <AdminSidebar
          pathname={pathname}
          onNavigate={() => setIsDrawerOpen(false)}
          onSettings={() => router.push('/admin/settings')}
          onSignOut={() => signOutDashboard()}
        />
      </div>
    </div>
  );
}
