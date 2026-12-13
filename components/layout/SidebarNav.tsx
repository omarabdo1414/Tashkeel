import { ReactNode } from 'react';
import Link from 'next/link';
import { Code } from 'lucide-react';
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
    border: 'border-green-100',
    active: 'bg-green-100 text-green-700 border-r-2 border-green-600',
    hover: 'hover:text-green-600',
  },
  orange: {
    border: 'border-orange-100',
    active: 'bg-orange-100 text-orange-700 border-r-2 border-orange-600',
    hover: 'hover:text-orange-600',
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
      className={cn('relative flex h-full w-64 flex-col border-r bg-white shadow-lg', styles.border)}
      aria-label={'Dashboard sidebar'}
    >
      <div className={'flex-1 overflow-y-auto p-6 pb-28'}>
        <Link href={'/'} className={'mb-8 flex items-center space-x-2'} onClick={onNavigate}>
          <span className={'flex h-8 w-8 items-center justify-center rounded-lg bg-green-700'}>
            <Code className={'h-5 w-5 text-white'} aria-hidden={'true'} />
          </span>
          <span className={'text-xl font-bold text-gray-900'}>Tashkeel</span>
        </Link>
        <div className={'mb-8'}>{profile}</div>
        <nav className={'mb-8 space-y-2'} aria-label={'Primary navigation'}>
          {items.map((item) => {
            const isActive = activeTab === item.id;
            if (!item.href) {
              return (
                <button
                  key={item.id}
                  type={'button'}
                  aria-current={isActive ? 'page' : undefined}
                  className={cn(
                    'flex w-full items-center space-x-3 rounded-lg px-4 py-3 text-left transition-colors',
                    isActive ? styles.active : 'text-gray-600 hover:bg-gray-50',
                  )}
                  onClick={() => {
                    onTabChange?.(item.id);
                    onNavigate?.();
                  }}
                >
                  <item.icon className={'h-5 w-5'} aria-hidden={'true'} />
                  <span className={'font-medium'}>{item.label}</span>
                </button>
              );
            }

            return (
              <Link
                key={item.id}
                href={item.href}
                aria-current={isActive ? 'page' : undefined}
                className={cn(
                  'flex w-full items-center space-x-3 rounded-lg px-4 py-3 text-left transition-colors',
                  isActive ? styles.active : 'text-gray-600 hover:bg-gray-50',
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
        className={cn('absolute inset-x-0 bottom-0 border-t bg-white p-6', styles.border)}
        aria-label={'Account actions'}
      >
        <div className={'space-y-2'}>
          {onSettings ? (
            <Button
              variant={'ghost'}
              size={'sm'}
              className={cn('w-full justify-start', styles.hover)}
              onClick={onSettings}
            >
              Settings
            </Button>
          ) : null}
          <Button
            variant={'ghost'}
            size={'sm'}
            className={'w-full justify-start hover:text-red-600'}
            onClick={onSignOut}
          >
            Sign Out
          </Button>
        </div>
      </footer>
    </aside>
  );
}
