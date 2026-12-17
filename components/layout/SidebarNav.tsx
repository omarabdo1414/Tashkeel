import { ReactNode } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { NavItem } from '@/types/common';

interface SidebarNavProps {
  accent: 'green' | 'orange';
  activeTab: string;
  items: NavItem[];
  onTabChange?: (tab: string) => void;
  onNavigate?: () => void;
  profile: ReactNode;
  onSignOut: () => void;
  onSettings?: () => void;
}

const accentStyles = {
  green: {
    border: 'border-border',
    active: 'bg-primary/10 text-primary-strong border-e-2 border-primary',
    hover: 'hover:text-primary-strong',
  },
  orange: {
    border: 'border-border',
    active: 'bg-brand-orange/10 text-brand-orange-strong border-e-2 border-brand-orange',
    hover: 'hover:text-brand-orange-strong',
  },
};

export default function SidebarNav({
  accent,
  activeTab,
  items,
  onTabChange,
  onNavigate,
  profile,
  onSignOut,
  onSettings,
}: SidebarNavProps) {
  const styles = accentStyles[accent];

  return (
    <aside
      className={cn('flex h-full w-64 flex-col border-r bg-card text-card-foreground shadow-sm', styles.border)}
      aria-label={'Dashboard sidebar'}
    >
      <div className={'flex min-h-0 flex-1 flex-col overflow-y-auto p-5'}>
        <Link href={'/'} className={'mb-8 flex shrink-0 items-center gap-2'} onClick={onNavigate}>
          <Image src="/Tashkeel_Logo-removebg-preview.png" alt="" width={40} height={40} className="h-9 w-9 shrink-0 object-contain" priority />
          <span className={'text-xl font-bold tracking-tight text-foreground'}>Tashkeel</span>
        </Link>
        <nav className={'min-h-0 flex-1 space-y-1'} aria-label={'Primary navigation'}>
          {items.map((item) => {
            const isActive = activeTab === item.id;
            if (!item.href) {
              return (
                <Button
                  key={item.id}
                  type={'button'}
                  variant="ghost"
                  aria-current={isActive ? 'page' : undefined}
                  className={cn(
                    'h-auto w-full justify-start gap-3 rounded-lg px-3 py-2.5 text-start text-sm transition-colors focus-visible:ring-2 focus-visible:ring-ring',
                    isActive ? styles.active : 'text-muted-foreground hover:bg-muted hover:text-foreground',
                  )}
                  onClick={() => {
                    onTabChange?.(item.id);
                    onNavigate?.();
                  }}
                >
                  <item.icon className={'h-5 w-5'} aria-hidden={'true'} />
                  <span className={'font-medium'}>{item.label}</span>
                </Button>
              );
            }

            return (
              <Link
                key={item.id}
                href={item.href}
                aria-current={isActive ? 'page' : undefined}
                className={cn(
                  'flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-start text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
                  isActive ? styles.active : 'text-muted-foreground hover:bg-muted hover:text-foreground',
                )}
                onClick={() => {
                  onTabChange?.(item.id);
                  onNavigate?.();
                }}
              >
                <item.icon className={'h-5 w-5'} aria-hidden={'true'} />
                <span className={'font-medium'}>{item.label}</span>
              </Link>
            );
          })}
        </nav>
      </div>
      <footer
        className={cn('shrink-0 space-y-3 border-t bg-card p-4', styles.border)}
        aria-label={'Account actions'}
      >
        <div className="flex min-w-0 items-center gap-3 px-2 pb-1">
          {profile}
        </div>
        <div className={'space-y-1'}>
          {onSettings ? (
            <Button
              variant={'ghost'}
              size={'sm'}
              className={cn('w-full justify-start', styles.hover)}
              onClick={() => {
                onSettings();
                onNavigate?.();
              }}
            >
              Settings
            </Button>
          ) : null}
          <Button
            variant={'ghost'}
            size={'sm'}
            className={'w-full justify-start hover:text-destructive'}
            onClick={onSignOut}
          >
            <span>Sign Out</span>
          </Button>
        </div>
      </footer>
    </aside>
  );
}
