'use client';

import { cloneElement, isValidElement, ReactElement, ReactNode, useState } from 'react';
import { Menu } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet';

interface NavigableSidebarProps {
  onNavigate?: () => void;
}

interface DashboardShellProps {
  sidebar: ReactNode;
  header: ReactNode;
  children: ReactNode;
  backgroundClass: string;
  onNavigate?: () => void;
}

export default function DashboardShell({ sidebar, header, children, backgroundClass, onNavigate }: DashboardShellProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const mobileSidebar = isValidElement(sidebar)
    ? cloneElement(sidebar as ReactElement<NavigableSidebarProps>, {
        onNavigate: () => {
          setSidebarOpen(false);
          (sidebar.props as NavigableSidebarProps).onNavigate?.();
          onNavigate?.();
        },
      })
    : sidebar;

  return (
    <div className={cn('min-h-screen', backgroundClass)}>
      <div className={'fixed inset-y-0 left-0 z-40 hidden w-64 lg:block'}>
        {sidebar}
      </div>
      <div className={'flex min-h-screen flex-1 flex-col overflow-auto lg:ml-64'}>
        <Sheet open={sidebarOpen} onOpenChange={setSidebarOpen}>
          <div className={'sticky top-0 z-30 flex items-center gap-3 border-b bg-white px-4 py-3 lg:hidden'}>
            <SheetTrigger asChild>
              <Button variant={'outline'} size={'icon'} aria-label={'Open dashboard navigation'}>
                <Menu className={'h-5 w-5'} aria-hidden={'true'} />
              </Button>
            </SheetTrigger>
            <span className={'text-sm font-semibold text-gray-800'}>Menu</span>
          </div>
          <SheetContent side={'left'} className={'w-64 p-0 sm:max-w-64'}>
            <SheetTitle className={'sr-only'}>Dashboard navigation</SheetTitle>
            <SheetDescription className={'sr-only'}>Navigate to a dashboard section.</SheetDescription>
            {mobileSidebar}
          </SheetContent>
        </Sheet>
        {header}
        <main className={'p-4 sm:p-6'}>{children}</main>
      </div>
    </div>
  );
}
