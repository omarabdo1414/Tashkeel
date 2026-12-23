import { getRequestLocale } from '@/lib/i18n/server';
import { translate } from '@/lib/i18n/messages';

export default async function AdminLoading() {
  const locale = await getRequestLocale();
  return (
    <section className="space-y-3 rounded-xl border bg-card p-5" role="status">
      <span className="sr-only">{translate(locale, 'staff.loading')}</span>
      {[1, 2, 3].map((row) => <div key={row} className="h-8 rounded bg-muted motion-safe:animate-pulse" />)}
    </section>
  );
}
