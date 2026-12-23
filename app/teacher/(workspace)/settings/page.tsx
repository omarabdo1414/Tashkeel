import Link from 'next/link';
import { KeyRound, Languages } from 'lucide-react';
import { Button } from '@/components/ui/button';
import LanguageSwitch from '@/components/layout/LanguageSwitch';
import OperationalState from '@/components/shared/OperationalState';
import { getRequestLocale } from '@/lib/i18n/server';
import { localizedHref, translate } from '@/lib/i18n/messages';
import { getSupabaseProfile } from '@/lib/auth/server';

export default async function TeacherSettingsPage() {
  const [locale, profile] = await Promise.all([getRequestLocale(), getSupabaseProfile()]);
  const t = (key: string) => translate(locale, key);
  if (!profile) return <OperationalState kind="error" title={t('auth.profileUnavailable')} message={t('common.tryAgainLater')} />;
  const fields = [
    [t('dashboard.name'), profile.displayName || t('dashboard.notProvided')],
    [t('dashboard.email'), profile.email],
    [t('instructor.role'), t(profile.role === 'admin' ? 'dashboard.admin' : 'dashboard.teacherRole')],
  ];

  return (
    <section className="max-w-2xl rounded-xl border bg-card p-5" aria-labelledby="teacher-account">
      <h2 id="teacher-account" className="text-lg font-semibold text-secondary">{t('dashboard.account')}</h2>
      <dl className="mt-3 divide-y text-sm">
        {fields.map(([name, value]) => (
          <div key={name} className="grid gap-1 py-3 sm:grid-cols-[9rem_1fr]">
            <dt className="text-muted-foreground">{name}</dt>
            <dd className="min-w-0 break-words font-medium"><bdi>{value}</bdi></dd>
          </div>
        ))}
      </dl>
      <div className="flex flex-wrap items-center justify-between gap-3 border-t pt-4">
        <span className="flex items-center gap-2 text-sm font-medium text-secondary"><Languages className="size-4" aria-hidden="true" />{t('dashboard.language')}</span>
        <LanguageSwitch />
      </div>
      <div className="mt-4 border-t pt-4">
        <Button asChild size="sm" variant="outline" className="gap-2 text-primary hover:bg-primary/5 hover:text-primary-strong">
          <Link href={localizedHref(locale, '/teacher/forgot-password')}><KeyRound className="size-4" aria-hidden="true" />{t('auth.resetTitle')}</Link>
        </Button>
      </div>
    </section>
  );
}
