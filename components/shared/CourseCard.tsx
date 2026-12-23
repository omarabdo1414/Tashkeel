'use client';

import type { ReactNode } from 'react';
import Link from 'next/link';
import { ArrowUpRight, Clock3, ListVideo } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter } from '@/components/ui/card';
import CourseCover from '@/components/shared/CourseCover';
import { useT } from '@/components/i18n/LocaleProvider';

export interface CourseCardData {
  id: string;
  slug?: string;
  title: string;
  description?: string | null;
  category?: string | null;
  status: string;
  coverImageUrl: string | null;
  estimatedWeeks?: number | null;
  lessonCount?: number | null;
  priceEgp?: number | null;
}

function statusClass(status: string) {
  if (status === 'published') return 'border-primary/20 bg-primary/10 text-primary-strong';
  if (status === 'coming_soon') return 'border-brand-orange/20 bg-brand-orange/10 text-brand-orange-strong';
  return 'border-border bg-muted text-muted-foreground';
}

export function CourseStatusBadge({ status }: { status: string }) {
  const t = useT();
  const statusKey = status === 'published' ? 'common.statusPublished'
    : status === 'coming_soon' ? 'common.statusComingSoon'
      : status === 'draft' ? 'common.statusDraft'
        : status === 'archived' ? 'common.statusArchived' : null;
  return (
    <span className={`inline-flex shrink-0 rounded-full border px-2.5 py-1 text-xs font-medium capitalize ${statusClass(status)}`}>
      {statusKey ? t(statusKey) : status.replaceAll('_', ' ')}
    </span>
  );
}

export default function CourseCard({
  course,
  href,
  actionLabel,
  children,
  footer,
  coverFallbackIconSize,
}: {
  course: CourseCardData;
  href?: string;
  actionLabel?: string;
  children?: ReactNode;
  footer?: ReactNode;
  coverFallbackIconSize?: number;
}) {
  const t = useT();
  return (
    <article className="h-full min-w-0">
      <Card className="group flex h-full min-w-0 flex-col overflow-hidden rounded-xl border-border bg-card shadow-sm transition-shadow hover:shadow-md">
        <CourseCover coverUrl={course.coverImageUrl} title={course.title} className="w-full" fallbackIconSize={coverFallbackIconSize} />
        <CardContent className="flex flex-1 flex-col p-4 sm:p-5">
          <div className="flex min-w-0 items-start justify-between gap-3">
            <div className="min-w-0">
              <div className="min-h-4">
                {course.category ? (
                  <p className="text-xs font-semibold uppercase tracking-wide text-primary-strong" dir="auto">{course.category}</p>
                ) : null}
              </div>
              <h2 className="mt-1 line-clamp-2 min-h-12 break-words text-lg font-semibold leading-6 text-secondary" dir="auto">
                {course.title}
              </h2>
            </div>
            <CourseStatusBadge status={course.status} />
          </div>

          <div className="mt-2 min-h-10">
            {course.description ? (
              <p className="line-clamp-2 text-sm leading-5 text-muted-foreground" dir="auto">
                {course.description}
              </p>
            ) : null}
          </div>

          <div className="mt-3 flex min-h-5 flex-wrap items-center gap-x-4 gap-y-2 text-xs font-medium text-muted-foreground">
            {course.estimatedWeeks !== null && course.estimatedWeeks !== undefined ? (
              <span className="inline-flex items-center gap-1.5">
                <Clock3 className="h-4 w-4" aria-hidden="true" />
                {course.estimatedWeeks} {course.estimatedWeeks === 1 ? t('common.week') : t('common.weeks')}
              </span>
            ) : null}
            {course.lessonCount !== null && course.lessonCount !== undefined && course.lessonCount > 0 ? (
              <span className="inline-flex items-center gap-1.5">
                <ListVideo className="h-4 w-4" aria-hidden="true" />
                {course.lessonCount} {course.lessonCount === 1 ? t('common.lesson') : t('common.lessons')}
              </span>
            ) : null}
          </div>

          {children ? <div className="mt-4">{children}</div> : null}

          {footer ? <div className="mt-auto pt-5">{footer}</div> : null}
          {!footer && href && actionLabel ? (
            <CardFooter className="mt-auto flex flex-wrap items-center justify-between gap-3 border-t border-border px-0 pb-0 pt-4">
              {course.priceEgp !== undefined ? (
                <span className="text-sm font-semibold text-secondary">
                  {course.priceEgp === null ? t('common.priceNotSet') : `${course.priceEgp.toLocaleString('en-EG')} ${t('common.egp')}`}
                </span>
              ) : <span />}
              <Button asChild size="sm" className="ms-auto bg-primary-strong hover:bg-primary-strong/90">
                <Link href={href}>
                  {actionLabel}<ArrowUpRight className="ms-2 h-4 w-4" aria-hidden="true" />
                </Link>
              </Button>
            </CardFooter>
          ) : null}
        </CardContent>
      </Card>
    </article>
  );
}
