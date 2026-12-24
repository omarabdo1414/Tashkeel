'use client';

import { cloneElement, isValidElement, type ReactElement, type ReactNode, useState } from 'react';
import { Menu } from 'lucide-react';
import { usePathname } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { useLocale, useT } from '@/components/i18n/LocaleProvider';
import { cn } from '@/lib/utils';
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet';
import type { NavItem } from '@/types/common';
import { getActiveDashboardItem, normalizeDashboardPathname } from './dashboard-pathname';
import { useDashboardSidebar } from './DashboardSidebarProvider';

interface NavigableSidebarProps {
  onNavigate?: () => void;
  collapsed?: boolean;
  onToggle?: () => void;
}

interface DashboardShellProps {
  sidebar: ReactNode;
  identity: ReactNode;
  items: NavItem[];
  children: ReactNode;
  backgroundClass?: string;
  pageTitle?: string;
  closeNavigationLabel?: string;
  onNavigate?: () => void;
}

export function getDashboardPageTitle(pathname: string | null, items: NavItem[]) {
  const active = getActiveDashboardItem(pathname, items);
  if (active) return active.label;

  const segment = normalizeDashboardPathname(pathname).split('/').filter(Boolean).at(-1) ?? 'Dashboard';
  return segment.replace(/[-_]/g, ' ').replace(/\b\w/g, (character) => character.toUpperCase());
}

export default function DashboardShell({
  sidebar,
  identity,
  items,
  children,
  backgroundClass = 'bg-background',
  pageTitle,
  closeNavigationLabel,
  onNavigate,
}: DashboardShellProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { collapsed, toggle } = useDashboardSidebar();
  const pathname = usePathname();
  const locale = useLocale();
  const t = useT();
  const dir = locale === 'ar' ? 'rtl' : 'ltr';

  const desktopSidebar = isValidElement(sidebar)
    ? cloneElement(sidebar as ReactElement<NavigableSidebarProps>, { collapsed, onToggle: toggle })
    : sidebar;
  const mobileSidebar = isValidElement(sidebar)
    ? cloneElement(sidebar as ReactElement<NavigableSidebarProps>, {
        onNavigate: () => {
          setSidebarOpen(false);
          (sidebar.props as NavigableSidebarProps).onNavigate?.();
          onNavigate?.();
        },
      })
    : sidebar;

  const section = normalizeDashboardPathname(pathname);
  const title = pageTitle ?? (/^\/(admin|teacher|student|moderator)\/settings$/.test(section)
    ? t('dashboard.settings')
    : section === '/' ? t('nav.dashboard') : getDashboardPageTitle(pathname, items));

  return (
    <div dir={dir} className={cn('dashboard-workspace min-h-screen overflow-x-clip', backgroundClass)}>
      <aside className={cn(
        'fixed inset-y-0 left-0 z-40 hidden border-e transition-[width] duration-200 ease-in-out motion-reduce:transition-none lg:block rtl:right-0 rtl:left-auto',
        collapsed ? 'w-16' : 'w-64',
      )} aria-label={t('nav.dashboard')}>
        {desktopSidebar}
      </aside>

      <div className={cn(
        'min-h-screen min-w-0 transition-[margin] duration-200 ease-in-out motion-reduce:transition-none rtl:lg:ml-0',
        collapsed ? 'lg:ml-16 rtl:lg:mr-16' : 'lg:ml-64 rtl:lg:mr-64',
      )}>
        <Sheet open={sidebarOpen} onOpenChange={setSidebarOpen}>
          <header className="sticky top-0 z-30 flex h-16 min-w-0 items-center justify-between gap-3 border-b bg-card px-4 sm:px-6 lg:px-8">
            <div className="flex min-w-0 flex-1 items-center gap-3">
              <SheetTrigger asChild>
                <Button variant="outline" size="icon" className="shrink-0 rounded-md text-secondary hover:bg-primary/10 hover:text-secondary lg:hidden" aria-label={t('nav.openMenu')}>
                  <Menu className="h-5 w-5" aria-hidden="true" />
                </Button>
              </SheetTrigger>
              <h1 className="min-w-0 truncate text-base font-semibold text-secondary sm:text-lg" title={title}>{title}</h1>
            </div>
            <div className="flex min-w-0 max-w-[40%] shrink-0 items-center">{identity}</div>
          </header>

          <SheetContent
            dir={dir}
            side={dir === 'rtl' ? 'right' : 'left'}
            closeLabel={closeNavigationLabel}
            className="dashboard-workspace w-64 max-w-full p-0 motion-reduce:animate-none sm:max-w-64 [&>button]:top-3 [&>button]:right-3 [&>button]:grid [&>button]:size-10 [&>button]:place-items-center [&>button]:rounded-md [&>button]:hover:bg-primary/10 rtl:[&>button]:right-auto rtl:[&>button]:left-3"
          >
            <SheetTitle className="sr-only">{t('nav.dashboard')}</SheetTitle>
            <SheetDescription className="sr-only">{t('nav.openMenu')}</SheetDescription>
            {mobileSidebar}
          </SheetContent>
        </Sheet>

        <main className="mx-auto min-h-[calc(100vh-4rem)] w-full min-w-0 max-w-[1460px] px-4 py-6 sm:px-6 sm:py-8 lg:px-8 xl:px-10">
          {children}
        </main>
      </div>
    </div>
  );
}
