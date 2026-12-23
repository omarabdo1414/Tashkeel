import type { ReactNode } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { LogOut, Settings } from 'lucide-react';
import { usePathname } from 'next/navigation';
import { useLocale, useT } from '@/components/i18n/LocaleProvider';
import { Button } from '@/components/ui/button';
import { localizedHref } from '@/lib/i18n/messages';
import { cn } from '@/lib/utils';
import type { NavItem } from '@/types/common';
import { isDashboardRouteActive, normalizeDashboardPathname } from './dashboard-pathname';

interface SidebarNavProps {
  accent: 'green' | 'orange';
  activeTab: string;
  items: NavItem[];
  onTabChange?: (tab: string) => void;
  onNavigate?: () => void;
  profile: ReactNode;
  onSignOut: () => void;
  onSettings?: () => void;
  settingsHref?: string;
}

const accentStyles = {
  green: 'border-primary bg-primary/10 text-secondary hover:bg-primary/15 hover:text-secondary',
  orange: 'border-primary bg-primary/10 text-secondary hover:bg-primary/15 hover:text-secondary',
};

const rowClass = 'flex min-h-11 w-full justify-start gap-3 whitespace-normal rounded-md border-s-2 border-transparent px-3 py-2.5 text-start text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary motion-reduce:transition-none';
const idleClass = 'text-muted-foreground hover:bg-primary/5 hover:text-secondary';

function startsNavigationGroup(item: NavItem) {
  const href = normalizeDashboardPathname(item.href);

  return [
    '/student/explore',
    '/student/requests',
    '/teacher/students',
    '/admin/courses',
    '/admin/users',
    '/moderator/course-review',
    '/moderator/students',
  ].includes(href);
}

export default function SidebarNav({
  accent,
  activeTab,
  items,
  onTabChange,
  onNavigate,
  profile,
  onSignOut,
  onSettings,
  settingsHref,
}: SidebarNavProps) {
  const locale = useLocale();
  const t = useT();
  const pathname = usePathname();
  const settingsActive = Boolean(settingsHref && isDashboardRouteActive(pathname, settingsHref));
  const activeClass = accentStyles[accent];
  const settingsLabel = <><Settings className="size-5 shrink-0" strokeWidth={2} aria-hidden="true" />{t('dashboard.settings')}</>;

  return (
    <div className="flex h-full min-h-0 w-full flex-col bg-card text-card-foreground">
      <div className="flex h-16 shrink-0 items-center border-b px-4 pe-16 lg:pe-4">
        <Link href={localizedHref(locale, '/')} className="inline-flex min-w-0 items-center gap-2 rounded-md px-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring" onNavigate={onNavigate}>
          <Image src="/Tashkeel_Logo-removebg-preview.png" alt="" width={40} height={40} className="h-9 w-9 shrink-0 object-contain" priority />
          <span className="min-w-0 truncate text-lg font-semibold text-secondary">{t('common.brandName')}</span>
        </Link>
      </div>
      <nav className="min-h-0 flex-1 space-y-1 overflow-y-auto overscroll-contain p-3" aria-label={t('nav.dashboard')}>
          {items.map((item) => {
            const isActive = !settingsActive && activeTab === item.id;
            const groupedClass = startsNavigationGroup(item) ? 'mt-3 border-t pt-3 first:mt-0 first:border-t-0 first:pt-0' : '';
            if (!item.href) {
              return (
                <Button
                  key={item.id}
                  type={'button'}
                  variant="ghost"
                  aria-current={isActive ? 'page' : undefined}
                  className={cn(rowClass, groupedClass, 'h-auto items-center', isActive ? activeClass : idleClass)}
                  onClick={() => {
                    onTabChange?.(item.id);
                    onNavigate?.();
                  }}
                >
                  <item.icon className="size-5 shrink-0" strokeWidth={2} aria-hidden="true" />
                  <span className="min-w-0 break-words">{item.label}</span>
                </Button>
              );
            }

            return (
              <Link
                key={item.id}
                href={item.href}
                aria-current={isActive ? 'page' : undefined}
                className={cn(rowClass, groupedClass, 'items-center', isActive ? activeClass : idleClass)}
                onNavigate={() => {
                  onTabChange?.(item.id);
                  onNavigate?.();
                }}
              >
                <item.icon className="size-5 shrink-0" strokeWidth={2} aria-hidden="true" />
                <span className="min-w-0 break-words">{item.label}</span>
              </Link>
            );
          })}
      </nav>
      <div className="shrink-0 space-y-2 border-t bg-card p-3" role="group" aria-label={t('dashboard.account')}>
        <div className="flex min-w-0 items-center px-2 pt-1 pb-2">
          {profile}
        </div>
        <div className={'space-y-1'}>
          {settingsHref ? (
            <Link
              href={settingsHref}
              className={cn(rowClass, 'items-center', settingsActive ? activeClass : idleClass)}
              aria-current={settingsActive ? 'page' : undefined}
              onNavigate={onNavigate}
            >
              {settingsLabel}
            </Link>
          ) : onSettings ? (
            <Button
              variant={'ghost'}
              size={'sm'}
              className={cn(rowClass, 'h-auto', idleClass)}
              onClick={() => {
                onSettings();
                onNavigate?.();
              }}
            >
              {settingsLabel}
            </Button>
          ) : null}
          <Button
            variant={'ghost'}
            size={'sm'}
            className={cn(rowClass, 'h-auto text-muted-foreground hover:bg-destructive/5 hover:text-destructive')}
            onClick={onSignOut}
          >
            <LogOut className="size-5 shrink-0 rtl:-scale-x-100" strokeWidth={2} aria-hidden="true" />
            {t('nav.signOut')}
          </Button>
        </div>
      </div>
    </div>
  );
}
