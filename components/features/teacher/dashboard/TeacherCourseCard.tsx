import Image from 'next/image';
import Link from 'next/link';
import { BookOpen, ListVideo, PencilLine, Users } from 'lucide-react';
import { CourseStatusBadge } from '@/components/shared/CourseCard';
import { Button } from '@/components/ui/button';
import type { TeacherCourseSummary } from '@/lib/dashboard/service';
import { localizedHref, translate, type Locale } from '@/lib/i18n/messages';

export default function TeacherCourseCard({
  course,
  locale,
  heading: Heading = 'h2',
}: {
  course: TeacherCourseSummary;
  locale: Locale;
  heading?: 'h2' | 'h3';
}) {
  const t = (key: string) => translate(locale, `dashboard.${key}`);
  const numbers = new Intl.NumberFormat(locale);

  return (
    <article className="flex min-w-0 flex-col gap-3 rounded-xl border bg-card p-4 text-card-foreground">
      <div className="flex min-w-0 items-start gap-3">
        <div className="relative grid size-14 shrink-0 place-items-center overflow-hidden rounded-lg bg-[var(--color-primary-soft)] text-primary" aria-hidden="true">
          {course.coverImageUrl ? (
            <Image src={course.coverImageUrl} alt="" fill sizes="56px" unoptimized className="object-cover" />
          ) : (
            <BookOpen className="size-5" />
          )}
        </div>
        <div className="min-w-0 space-y-1">
          {course.category && <p className="break-words text-xs text-muted-foreground" dir="auto">{course.category}</p>}
          <Heading className="break-words text-base font-semibold text-secondary" dir="auto">{course.title}</Heading>
          <CourseStatusBadge status={course.status} />
        </div>
      </div>
      <div className="mt-auto flex flex-wrap items-center justify-between gap-x-3 gap-y-3 border-t pt-3">
        <dl className="flex flex-wrap gap-x-3 gap-y-1 text-xs text-muted-foreground">
          <div className="flex items-center gap-1.5">
            <dt className="flex items-center gap-1.5"><ListVideo className="size-4 shrink-0" aria-hidden="true" />{t('lessons')}</dt>
            <dd className="font-semibold tabular-nums text-foreground">{numbers.format(course.lessonCount)}</dd>
          </div>
          <div className="flex items-center gap-1.5">
            <dt className="flex items-center gap-1.5"><Users className="size-4 shrink-0" aria-hidden="true" />{t('activeStudents')}</dt>
            <dd className="font-semibold tabular-nums text-foreground">{numbers.format(course.activeStudentCount)}</dd>
          </div>
        </dl>
        <Button asChild className="w-full gap-2 hover:bg-primary-strong">
          <Link href={localizedHref(locale, `/teacher/courses/${course.id}/lessons`)} aria-label={`${t('manageLessons')}: ${course.title}`}>
            <PencilLine className="size-4 shrink-0" aria-hidden="true" />
            {t('manageLessons')}
          </Link>
        </Button>
      </div>
    </article>
  );
}
