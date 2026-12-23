'use client';

import Link from 'next/link';
import { ChevronDown, LogOut, Settings } from 'lucide-react';
import { useLocale, useT } from '@/components/i18n/LocaleProvider';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import DashboardProfile from './DashboardProfile';

interface DashboardAccountMenuProps {
  displayName: string;
  roleLabel: string;
  initials: string;
  settingsHref?: string;
  onSignOut: () => void;
}

export default function DashboardAccountMenu({ displayName, roleLabel, initials, settingsHref, onSignOut }: DashboardAccountMenuProps) {
  const locale = useLocale();
  const t = useT();

  return (
    <DropdownMenu dir={locale === 'ar' ? 'rtl' : 'ltr'}>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" className="h-11 max-w-full gap-2 rounded-md px-2 text-secondary hover:bg-primary/5 focus-visible:ring-2 focus-visible:ring-primary" aria-label={t('dashboard.account')}>
          <DashboardProfile displayName={displayName} roleLabel={roleLabel} initials={initials} compact />
          <ChevronDown className="size-4 shrink-0" strokeWidth={2} aria-hidden="true" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="dashboard-workspace w-52 bg-card text-secondary">
        <DropdownMenuLabel className="min-w-0">
          <span className="block truncate" dir="auto">{displayName}</span>
          <span className="block truncate text-xs font-normal text-muted-foreground">{roleLabel}</span>
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        {settingsHref && (
          <DropdownMenuItem asChild className="gap-2 focus:bg-primary/10 focus:text-secondary">
            <Link href={settingsHref}><Settings className="size-4" strokeWidth={2} aria-hidden="true" />{t('dashboard.settings')}</Link>
          </DropdownMenuItem>
        )}
        <DropdownMenuItem onSelect={onSignOut} className="gap-2 focus:bg-destructive/5 focus:text-destructive">
          <LogOut className="size-4 rtl:-scale-x-100" strokeWidth={2} aria-hidden="true" />{t('nav.signOut')}
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
