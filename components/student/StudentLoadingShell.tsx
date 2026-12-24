'use client';

import type { ReactNode } from 'react';
import { useLocale, useT } from '@/components/i18n/LocaleProvider';
import { useDashboardSidebar } from '@/components/layout/DashboardSidebarProvider';
import LoadingRegion from '@/components/shared/LoadingRegion';
import { Skeleton } from '@/components/ui/skeleton';
import { cn } from '@/lib/utils';

export default function StudentLoadingShell({ children, labelKey = 'learner.loading' }: { children: ReactNode; labelKey?: string }) {
  const locale = useLocale();
  const t = useT();
  const { collapsed } = useDashboardSidebar();

  return (
    <main dir={locale === 'ar' ? 'rtl' : 'ltr'} className="dashboard-workspace min-h-screen overflow-x-clip bg-background">
      <LoadingRegion label={t(labelKey)}>
        <div className={cn('fixed inset-y-0 start-0 hidden border-e bg-card lg:block', collapsed ? 'w-16' : 'w-64')}>
          <div className={cn('flex items-center border-b p-4', collapsed ? 'h-20 justify-center' : 'h-16')}>
            <Skeleton className={collapsed ? 'size-8 rounded-full' : 'h-8 w-36'} />
          </div>
          <div className="space-y-2 p-3">
            {[0, 1, 2, 3].map((item) => <Skeleton key={item} className={cn('h-10', collapsed ? 'mx-auto size-9' : 'w-full')} />)}
          </div>
        </div>
        <div className={collapsed ? 'lg:ms-16' : 'lg:ms-64'}>
          <div className="flex h-16 items-center justify-between gap-3 border-b bg-card px-4 sm:px-6 lg:px-8">
            <Skeleton className="h-6 w-36 max-w-[50%]" />
            <Skeleton className="size-9 rounded-full" />
          </div>
          <div className="mx-auto w-full max-w-[1460px] px-4 py-6 sm:px-6 sm:py-8 lg:px-8 xl:px-10">
            {children}
          </div>
        </div>
      </LoadingRegion>
    </main>
  );
}
