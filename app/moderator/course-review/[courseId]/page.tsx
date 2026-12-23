import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ChevronRight } from 'lucide-react';
import { dashboardService } from '@/lib/dashboard/service';
import { recordDate, RecordStatus } from '@/components/features/moderator/StaffRecords';
import { localizedHref, translate } from '@/lib/i18n/messages';
import { getRequestLocale } from '@/lib/i18n/server';

interface CourseReviewPageProps {
  params: Promise<{ courseId: string }>;
}

export default async function CourseReviewDetailPage({ params }: CourseReviewPageProps) {
  const locale = await getRequestLocale();
  const t = (key: string) => translate(locale, key);
  const { courseId } = await params;
  const reviews = await dashboardService.listReviewQueue({ pageSize: 1000 });
  const course = reviews.data.find((item) => item.id === courseId);
  if (!course) notFound();

  return (
    <div className="max-w-3xl space-y-4">
      <nav aria-label={t('dashboard.courseReview')} className="flex flex-wrap items-center gap-2 text-sm">
        <Link className="font-medium text-primary hover:underline" href={localizedHref(locale, '/moderator/course-review')}>
          {t('dashboard.courseReview')}
        </Link>
        <ChevronRight className="size-4 shrink-0 text-muted-foreground rtl:rotate-180" aria-hidden="true" />
        <span className="max-w-full truncate font-medium text-secondary" aria-current="page">{course.title}</span>
      </nav>
      <section className="space-y-5 rounded-xl border bg-card p-5">
        <h2 className="break-words text-xl font-semibold text-secondary">{course.title}</h2>
        <dl className="grid gap-4 border-t pt-4 text-sm sm:grid-cols-3">
          <div><dt className="mb-1 text-muted-foreground">{t('courseDetail.status')}</dt><dd><RecordStatus status={course.status} locale={locale} /></dd></div>
          <div><dt className="mb-1 text-muted-foreground">{t('staff.category')}</dt><dd>{course.category || t('courseDetail.notSet')}</dd></div>
          <div><dt className="mb-1 text-muted-foreground">{t('staff.created')}</dt><dd>{recordDate(course.createdAt, locale)}</dd></div>
        </dl>
        <p className="border-s-2 border-brand-orange ps-3 text-sm text-muted-foreground">{t('staff.readOnly')}</p>
      </section>
    </div>
  );
}
