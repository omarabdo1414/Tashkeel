'use client';

import CourseCard from '@/components/shared/CourseCard';
import type { PublicCourse } from '@/lib/catalog/service';
import { useLocale, useT } from '@/components/i18n/LocaleProvider';
import { localizedHref } from '@/lib/i18n/messages';

export default function CourseCatalogGrid({
  courses,
  columns = 4,
  emptyMessage,
  coverFallbackIconSize,
}: {
  courses: PublicCourse[];
  columns?: 3 | 4;
  emptyMessage?: string;
  coverFallbackIconSize?: number;
}) {
  const t = useT();
  const locale = useLocale();
  if (courses.length === 0) {
    return (
      <div className="rounded-xl border border-dashed border-border bg-card px-6 py-14 text-center">
        <h2 className="text-lg font-semibold text-secondary">{t('coursesPage.noCoursesFound')}</h2>
        <p className="mt-2 text-sm text-muted-foreground">{emptyMessage ?? t('coursesPage.tryDifferentSearch')}</p>
      </div>
    );
  }

  return (
    <div className={`grid min-w-0 grid-cols-1 items-stretch gap-5 sm:grid-cols-2 lg:grid-cols-3 ${columns === 4 ? '2xl:grid-cols-4' : ''}`}>
      {courses.map((course) => (
        <CourseCard
          key={course.id}
          course={course}
          href={localizedHref(locale, `/courses/${course.slug}`)}
          actionLabel={t('coursesPage.viewDetails')}
          coverFallbackIconSize={coverFallbackIconSize}
        />
      ))}
    </div>
  );
}
