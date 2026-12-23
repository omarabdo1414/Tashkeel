import Link from 'next/link';
import { KeyRound, Languages, UserRound } from 'lucide-react';
import { Button } from '@/components/ui/button';
import OperationalState from '@/components/shared/OperationalState';
import { getSupabaseProfile } from '@/lib/auth/server';
import { localizedHref, translate } from '@/lib/i18n/messages';
import { getRequestLocale } from '@/lib/i18n/server';

export default async function StaffSettings({ area }: { area: 'admin' | 'moderator' }) {
  const [locale, profile] = await Promise.all([getRequestLocale(), getSupabaseProfile()]);
  const t = (key: string) => translate(locale, key);
  if (!profile) return <OperationalState kind="error" title={t('auth.profileUnavailable')} message={t('common.tryAgainLater')} />;

  const nextLocale = locale === 'ar' ? 'en' : 'ar';
  const account = [
    [t('dashboard.name'), profile.displayName || t('dashboard.notProvided')],
    [t('dashboard.email'), profile.email],
    [t('staff.role'), t(profile.role === 'admin' ? 'dashboard.admin' : 'dashboard.moderator')],
  ];

  return (
    <section className="max-w-2xl rounded-xl border bg-card px-5" aria-labelledby="staff-account">
      <h2 id="staff-account" className="flex items-center gap-2 border-b py-4 text-lg font-semibold text-secondary">
        <UserRound className="size-5" aria-hidden="true" />
        {t('dashboard.account')}
      </h2>
      <dl className="divide-y text-sm">
        {account.map(([label, value]) => (
          <div key={label} className="grid gap-1 py-4 sm:grid-cols-[9rem_1fr]">
            <dt className="text-muted-foreground">{label}</dt>
            <dd className="min-w-0 break-words font-medium text-secondary"><bdi>{value}</bdi></dd>
          </div>
        ))}
      </dl>
      <div className="flex flex-wrap items-center justify-between gap-3 border-t py-4">
        <span className="flex items-center gap-2 text-sm font-medium text-secondary">
          <Languages className="size-4" aria-hidden="true" />
          {t('dashboard.language')}
        </span>
        <Button asChild size="sm" variant="outline" className="text-primary hover:bg-primary/5 hover:text-primary-strong">
          <Link href={localizedHref(nextLocale, `/${area}/settings`)} hrefLang={nextLocale} lang={nextLocale}>
            {t('nav.language')}
          </Link>
        </Button>
      </div>
      <div className="border-t py-4">
        <Button asChild size="sm" variant="outline" className="gap-2 text-primary hover:bg-primary/5 hover:text-primary-strong">
          <Link href={localizedHref(locale, `/${area}/forgot-password`)}><KeyRound className="size-4" aria-hidden="true" />{t('auth.resetTitle')}</Link>
        </Button>
      </div>
    </section>
  );
}
