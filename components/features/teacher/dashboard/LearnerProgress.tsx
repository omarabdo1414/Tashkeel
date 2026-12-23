import type { TeacherStudentProgress } from '@/lib/dashboard/service';
import { translate, type Locale } from '@/lib/i18n/messages';

export default function LearnerProgress({ row, locale }: { row: TeacherStudentProgress; locale: Locale }) {
  if (row.totalLessons === 0) {
    return <p className="text-sm text-muted-foreground">{translate(locale, 'instructor.noLessons')}</p>;
  }

  const fraction = Math.min(1, Math.max(0, row.completedLessons / row.totalLessons));
  const progressLabel = translate(locale, 'dashboard.lessonsComplete', {
    done: row.completedLessons.toLocaleString(locale),
    total: row.totalLessons.toLocaleString(locale),
  });
  return (
    <div className="space-y-2 text-sm tabular-nums">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-muted-foreground">{progressLabel}</span>
        <bdi className="font-semibold text-secondary">{fraction.toLocaleString(locale, { style: 'percent', maximumFractionDigits: 1 })}</bdi>
      </div>
      <div
        className="h-2 overflow-hidden rounded-full bg-muted"
        role="progressbar"
        aria-label={progressLabel}
        aria-valuemin={0}
        aria-valuemax={row.totalLessons}
        aria-valuenow={row.completedLessons}
      >
        <div className="h-full rounded-full bg-[var(--color-success)]" style={{ width: `${fraction * 100}%` }} />
      </div>
    </div>
  );
}
