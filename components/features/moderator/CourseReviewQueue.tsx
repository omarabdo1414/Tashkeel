import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import StaffRecords, { recordDate, RecordStatus } from './StaffRecords';
import type { ReviewQueueItem } from '@/types/dashboard';
import { getRequestLocale } from '@/lib/i18n/server';
import { localizedHref, translate } from '@/lib/i18n/messages';

export type CourseReviewQueueItem = ReviewQueueItem;

export default async function CourseReviewQueue({ items }: { items: ReviewQueueItem[] }) {
  const locale = await getRequestLocale();
  const t = (key: string) => translate(locale, key);
  return (
    <section aria-labelledby="course-review-queue-title">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <h2 id={'course-review-queue-title'} className="font-medium text-secondary">{t('staff.queue')}</h2>
        {items.length > 0 && <p className="text-sm text-muted-foreground">{t('staff.readOnly')}</p>}
      </div>
      <StaffRecords
        rows={items}
        emptyDescription={t('staff.noReviews')}
        columns={[
          { key: 'title', header: t('booking.course'), render: ({ title, category }) => (
            <div>
              <p className="font-semibold text-secondary">{title}</p>
              {category && <p className="mt-1 text-xs text-muted-foreground">{category}</p>}
            </div>
          ) },
          { key: 'createdAt', header: t('staff.created'), render: ({ createdAt }) => recordDate(createdAt, locale) },
          { key: 'status', header: t('courseDetail.status'), render: ({ status }) => <RecordStatus status={status} locale={locale} /> },
          { key: 'id', header: t('dashboard.courseReview'), render: ({ id, title }) => (
            <Link
              href={localizedHref(locale, `/moderator/course-review/${id}`)}
              className="inline-flex items-center gap-2 py-2 font-medium text-primary hover:underline"
            >
              {t('staff.open')}<span className="sr-only">{title}</span>
              <ArrowRight className="size-4 rtl:rotate-180" aria-hidden />
            </Link>
          ) },
        ]}
      />
    </section>
  );
}
