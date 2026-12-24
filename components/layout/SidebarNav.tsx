import { useId, type ReactElement, type ReactNode } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ChevronLeft, LogOut, Settings } from 'lucide-react';
import { usePathname } from 'next/navigation';
import { useLocale, useT } from '@/components/i18n/LocaleProvider';
import { Button } from '@/components/ui/button';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import { localizedHref } from '@/lib/i18n/messages';
import { cn } from '@/lib/utils';
import type { NavItem } from '@/types/common';
import { isDashboardRouteActive, normalizeDashboardPathname } from './dashboard-pathname';

interface SidebarNavProps {
  activeTab: string;
  items: NavItem[];
  onNavigate?: () => void;
  profile: ReactNode;
  onSignOut: () => void;
  settingsHref?: string;
  collapsed?: boolean;
  onToggle?: () => void;
}

const rowClass = 'relative flex min-h-11 w-full items-center rounded-md text-sm font-medium text-start transition-colors focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary motion-reduce:transition-none';
const activeClass = 'bg-accent text-secondary before:pointer-events-none before:absolute before:inset-y-2 before:start-0 before:w-0.5 before:rounded-full before:bg-primary';
const idleClass = 'text-muted-foreground hover:bg-muted hover:text-secondary';

function startsNavigationGroup(href: string) {
  return [
    '/student/explore',
    '/student/requests',
    '/teacher/students',
    '/admin/courses',
    '/admin/users',
    '/moderator/course-review',
    '/moderator/students',
  ].includes(normalizeDashboardPathname(href));
}

function SidebarTooltip({ children, label, side }: {
  children: ReactElement;
  label: string;
  side: 'left' | 'right' | false;
}) {
  if (!side) return children;

  return (
    <Tooltip>
      <TooltipTrigger asChild>{children}</TooltipTrigger>
      <TooltipContent side={side} sideOffset={10} collisionPadding={8} className="text-secondary motion-reduce:animate-none">
        {label}
      </TooltipContent>
    </Tooltip>
  );
}

export default function SidebarNav({
  activeTab,
  items,
  onNavigate,
  profile,
  onSignOut,
  settingsHref,
  collapsed = false,
  onToggle,
}: SidebarNavProps) {
  const locale = useLocale();
  const t = useT();
  const pathname = usePathname();
  const navId = useId();
  const settingsActive = Boolean(settingsHref && isDashboardRouteActive(pathname, settingsHref));
  const tooltipSide = collapsed && (locale === 'ar' ? 'left' : 'right');
  const settingsLabel = t('dashboard.settings');
  const signOutLabel = t('nav.signOut');
  const brandLabel = t('common.brandName');
  const toggleLabel = t(collapsed ? 'nav.expandSidebar' : 'nav.collapseSidebar');
  const rowLayout = collapsed ? 'justify-center px-0' : 'justify-start gap-3 px-3';
  const labelClass = collapsed ? 'sr-only' : 'min-w-0 truncate';
  const railPadding = collapsed ? 'p-2' : 'p-3';

  return (
    <TooltipProvider delayDuration={250}>
      <div data-collapsed={collapsed} className="group/sidebar flex h-full min-h-0 w-full flex-col bg-card text-card-foreground">
        <div className={cn(
          'flex shrink-0 items-center overflow-hidden border-b',
          collapsed ? 'h-20 flex-col justify-center gap-0.5 px-2' : 'h-16 justify-between gap-2 px-4',
          !onToggle && 'pe-16 lg:pe-4',
        )}>
          <SidebarTooltip label={brandLabel} side={tooltipSide}>
            <Link
              href={localizedHref(locale, '/')}
              className="inline-flex min-w-0 items-center gap-2 rounded-md px-1 transition-colors hover:bg-muted focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary motion-reduce:transition-none"
              onNavigate={onNavigate}
            >
              <Image src="/Tashkeel_Logo-removebg-preview.png" alt="" width={40} height={40} className={cn('shrink-0 object-contain', collapsed ? 'size-8' : 'size-9')} priority />
              <span className={cn(labelClass, 'text-lg font-semibold text-secondary')}>{brandLabel}</span>
            </Link>
          </SidebarTooltip>
          {onToggle && (
            <Button
              type="button"
              variant="ghost"
              size="icon"
              className={cn('shrink-0 text-secondary hover:bg-muted hover:text-secondary motion-reduce:transition-none', collapsed && 'size-9')}
              aria-label={toggleLabel}
              aria-expanded={!collapsed}
              aria-controls={navId}
              onClick={onToggle}
            >
              <ChevronLeft className={cn('size-5 rtl:-scale-x-100', collapsed && 'rotate-180')} aria-hidden="true" />
            </Button>
          )}
        </div>
        <nav id={navId} className={cn('flex min-h-0 flex-1 flex-col gap-1 overflow-y-auto overscroll-contain', railPadding)} aria-label={t('nav.dashboard')}>
          {items.map((item) => {
            if (!item.href) return null;
            const isActive = !settingsActive && activeTab === item.id;

            return (
              <div key={item.id} className={cn('min-w-0 shrink-0', startsNavigationGroup(item.href) && 'mt-2 border-t pt-2 first:mt-0 first:border-t-0 first:pt-0')}>
                <SidebarTooltip label={item.label} side={tooltipSide}>
                  <Link
                    href={item.href}
                    aria-current={isActive ? 'page' : undefined}
                    className={cn(rowClass, rowLayout, isActive ? activeClass : idleClass)}
                    onNavigate={onNavigate}
                  >
                    <item.icon className="size-5 shrink-0" strokeWidth={2} aria-hidden="true" />
                    <span className={labelClass}>{item.label}</span>
                  </Link>
                </SidebarTooltip>
              </div>
            );
          })}
        </nav>
        <div className={cn('shrink-0 space-y-1 border-t bg-card', railPadding)} role="group" aria-label={t('dashboard.account')}>
          <div className={cn('flex min-w-0 items-center pb-2', collapsed ? 'justify-center' : 'px-2 pt-1')}>
            {profile}
          </div>
          {settingsHref && (
            <SidebarTooltip label={settingsLabel} side={tooltipSide}>
              <Link
                href={settingsHref}
                className={cn(rowClass, rowLayout, settingsActive ? activeClass : idleClass)}
                aria-current={settingsActive ? 'page' : undefined}
                onNavigate={onNavigate}
              >
                <Settings className="size-5 shrink-0" strokeWidth={2} aria-hidden="true" />
                <span className={labelClass}>{settingsLabel}</span>
              </Link>
            </SidebarTooltip>
          )}
          <SidebarTooltip label={signOutLabel} side={tooltipSide}>
            <Button
              type="button"
              variant="ghost"
              className={cn(rowClass, rowLayout, 'py-0 text-muted-foreground hover:bg-destructive/5 hover:text-destructive')}
              onClick={() => {
                onNavigate?.();
                onSignOut();
              }}
            >
              <LogOut className="size-5 shrink-0 rtl:-scale-x-100" strokeWidth={2} aria-hidden="true" />
              <span className={labelClass}>{signOutLabel}</span>
            </Button>
          </SidebarTooltip>
        </div>
      </div>
    </TooltipProvider>
  );
}
