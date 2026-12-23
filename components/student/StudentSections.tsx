import Link from 'next/link';
import { KeyRound, Languages } from 'lucide-react';
import { Button } from '@/components/ui/button';
import LanguageSwitch from '@/components/layout/LanguageSwitch';
import { getRequestLocale } from '@/lib/i18n/server';
import { localizedHref, translate } from '@/lib/i18n/messages';

export async function SettingsContent({ displayName, email }: { displayName: string; email: string }) {
  const locale = await getRequestLocale();
  const t = (key: string) => translate(locale, `dashboard.${key}`);
  return (
    <div className="space-y-6">
      <section className="max-w-2xl rounded-xl border bg-card p-5" aria-labelledby="student-account">
        <h2 id="student-account" className="font-semibold text-secondary">{t('account')}</h2>
        <dl className="mt-4 divide-y">
          <div className="py-3"><dt className="text-sm text-muted-foreground">{t('name')}</dt><dd className="mt-1 break-words font-medium">{displayName || t('notProvided')}</dd></div>
          <div className="py-3"><dt className="text-sm text-muted-foreground">{t('email')}</dt><dd className="mt-1 break-words font-medium">{email}</dd></div>
        </dl>
      </section>
      <section className="max-w-2xl rounded-xl border bg-card p-5" aria-label={t('language')}>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="flex items-center gap-2 text-sm font-medium text-secondary"><Languages className="size-4" aria-hidden="true" />{t('language')}</span>
          <LanguageSwitch />
        </div>
        <div className="mt-4 border-t pt-4">
          <Button asChild size="sm" variant="outline" className="gap-2 text-primary hover:bg-primary/5 hover:text-primary-strong">
            <Link href={localizedHref(locale, '/student/forgot-password')}><KeyRound className="size-4" aria-hidden="true" />{translate(locale, 'auth.resetTitle')}</Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
