import { getRequestLocale } from '@/lib/i18n/server';
import Link from 'next/link';
import { localizedHref, translate } from '@/lib/i18n/messages';
import StaffRecords, { recordDate, RecordStatus } from '@/components/features/moderator/StaffRecords';
import OperationalState from '@/components/shared/OperationalState';
import { dashboardService } from '@/lib/dashboard/service';

export default async function AdminCoursesPage({ searchParams }: { searchParams: Promise<{ status?: string }> }) {
  const locale = await getRequestLocale();
  const t = (key: string) => translate(locale, key);
  let courses;
  try {
    courses = await dashboardService.listAdminCourses();
  } catch {
    courses = null;
  }
  if (!courses) return <OperationalState kind="error" title={t('staff.error')} message={t('common.tryAgainLater')} />;
  const { status } = await searchParams;
  const selected = status && ['draft', 'published', 'coming_soon'].includes(status) ? status : null;
  return (
    <div className="space-y-4">
      {selected && (
        <div className="flex items-center gap-3">
          <RecordStatus status={selected} locale={locale} />
          <Link className="text-sm font-medium text-primary hover:underline" href={localizedHref(locale, '/admin/courses')}>
            {t('staff.clear')}
          </Link>
        </div>
      )}
      <StaffRecords
        emptyDescription={t('staff.noCourses')}
        rows={selected ? courses.filter((course) => course.status === selected) : courses}
        columns={[
          { key: 'title', header: t('booking.course'), render: ({ title, slug }) => (
            <div><bdi>{title}</bdi><p className="mt-1 text-xs text-muted-foreground"><bdi>{slug}</bdi></p></div>
          ) },
          { key: 'category', header: t('staff.category'), render: ({ category }) => category || t('courseDetail.notSet') },
          { key: 'status', header: t('courseDetail.status'), render: ({ status }) => <RecordStatus status={status} locale={locale} /> },
          { key: 'priceEgp', header: `${t('courseDetail.price')} (${t('common.egp')})`, render: ({ priceEgp }) => priceEgp === null ? t('courseDetail.notSet') : priceEgp.toLocaleString(locale) },
          { key: 'updatedAt', header: t('staff.updated'), render: ({ updatedAt }) => recordDate(updatedAt, locale) },
        ]}
      />
    </div>
  );
}
