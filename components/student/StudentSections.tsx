import PageHeader from '@/components/shared/PageHeader';
import { getRequestLocale } from '@/lib/i18n/server';
import { translate } from '@/lib/i18n/messages';

export async function SettingsContent({ displayName, email }: { displayName: string; email: string }) {
  const locale = await getRequestLocale();
  const t = (key: string) => translate(locale, `dashboard.${key}`);
  return (
    <div className="space-y-6">
      <PageHeader title={t('settings')} subtitle={t('accountSettingsSubtitle')} />
      <section className="max-w-2xl rounded-lg border bg-card p-5" aria-labelledby="student-account">
        <h2 id="student-account" className="font-semibold">{t('account')}</h2>
        <dl className="mt-4 divide-y">
          <div className="py-3"><dt className="text-sm text-muted-foreground">{t('name')}</dt><dd className="mt-1 font-medium">{displayName || t('notProvided')}</dd></div>
          <div className="py-3"><dt className="text-sm text-muted-foreground">{t('email')}</dt><dd className="mt-1 font-medium">{email}</dd></div>
        </dl>
      </section>
    </div>
  );
}
