import { getRequestLocale } from '@/lib/i18n/server';
import { translate } from '@/lib/i18n/messages';
import StaffRecords, { RecordStatus } from '@/components/features/moderator/StaffRecords';
import OperationalState from '@/components/shared/OperationalState';
import { getSupabaseServerClient } from '@/lib/auth/server';

export default async function AdminTracksPage() {
  const locale = await getRequestLocale();
  const t = (key: string) => translate(locale, key);
  const supabase = await getSupabaseServerClient();
  if (!supabase) {
    return <OperationalState kind="error" title={t('staff.error')} message={t('common.tryAgainLater')} />;
  }
  const { data: tracks, error } = await supabase
    .from('tracks')
    .select('id,title,slug,status,price_egp')
    .order('title');
  if (error) {
    return <OperationalState kind="error" title={t('staff.error')} message={t('common.tryAgainLater')} />;
  }
  return (
    <StaffRecords
      rows={tracks ?? []}
      emptyDescription={t('staff.noTracks')}
      columns={[
        { key: 'title', header: t('staff.track'), render: ({ title, slug }) => (
          <div><bdi>{title}</bdi><p className="mt-1 text-xs text-muted-foreground"><bdi>{slug}</bdi></p></div>
        ) },
        { key: 'status', header: t('courseDetail.status'), render: ({ status }) => <RecordStatus status={status} locale={locale} /> },
        { key: 'price_egp', header: `${t('courseDetail.price')} (${t('common.egp')})`, render: ({ price_egp }) => price_egp === null ? t('courseDetail.notSet') : price_egp.toLocaleString(locale) },
      ]}
    />
  );
}
