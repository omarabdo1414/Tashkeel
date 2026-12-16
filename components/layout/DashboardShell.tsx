'use client';

import { cloneElement, isValidElement, ReactElement, ReactNode, useState } from 'react';
import { Menu } from 'lucide-react';
import { usePathname } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet';
import { NavItem } from '@/types/common';

interface NavigableSidebarProps {
  onNavigate?: () => void;
}

interface DashboardShellProps {
  sidebar: ReactNode;
  identity: ReactNode;
  items: NavItem[];
  children: ReactNode;
  backgroundClass?: string;
  pageTitle?: string;
  onNavigate?: () => void;
}

export function getDashboardPageTitle(pathname: string, items: NavItem[]) {
  const active = items
    .filter((item) => item.href && (pathname === item.href || pathname.startsWith(`${item.href}/`)))
    .sort((a, b) => (b.href?.length ?? 0) - (a.href?.length ?? 0))[0];
  if (active) return active.label;

  const segment = pathname.split('/').filter(Boolean).at(-1) ?? 'Dashboard';
  return segment.replace(/[-_]/g, ' ').replace(/\b\w/g, (character) => character.toUpperCase());
}

export default function DashboardShell({
  sidebar,
  identity,
  items,
  children,
  backgroundClass = 'bg-background',
  pageTitle,
  onNavigate,
}: DashboardShellProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const pathname = usePathname();

  const mobileSidebar = isValidElement(sidebar)
    ? cloneElement(sidebar as ReactElement<NavigableSidebarProps>, {
        onNavigate: () => {
          setSidebarOpen(false);
          (sidebar.props as NavigableSidebarProps).onNavigate?.();
          onNavigate?.();
        },
      })
    : sidebar;

  const title = pageTitle ?? getDashboardPageTitle(pathname, items);

  return (
    <div className={cn('min-h-screen overflow-x-clip', backgroundClass)}>
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-64 lg:block" aria-label="Dashboard sidebar">
        {sidebar}
      </aside>

      <div className="min-h-screen min-w-0 lg:ml-64">
        <Sheet open={sidebarOpen} onOpenChange={setSidebarOpen}>
          <header className="sticky top-0 z-30 flex h-16 min-w-0 items-center justify-between gap-3 border-b bg-background/95 px-4 shadow-sm backdrop-blur sm:px-6 lg:px-8">
            <div className="flex min-w-0 items-center gap-3">
              <SheetTrigger asChild>
                <Button variant="outline" size="icon" className="shrink-0 lg:hidden" aria-label="Open dashboard navigation">
                  <Menu className="h-5 w-5" aria-hidden="true" />
                </Button>
              </SheetTrigger>
              <div className="min-w-0">
                <p className="truncate text-xs font-medium text-muted-foreground">Dashboard</p>
                <h1 className="truncate text-sm font-semibold text-foreground sm:text-base">{title}</h1>
              </div>
            </div>
            <div className="flex min-w-0 shrink-0 items-center gap-2 sm:gap-3">{identity}</div>
          </header>

          <SheetContent side="left" className="w-64 p-0 sm:max-w-64">
            <SheetTitle className="sr-only">Dashboard navigation</SheetTitle>
            <SheetDescription className="sr-only">Navigate to a dashboard section.</SheetDescription>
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
