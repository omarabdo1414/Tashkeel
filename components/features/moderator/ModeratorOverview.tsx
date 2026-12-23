import { CircleDollarSign, ListChecks, UsersRound } from 'lucide-react';
import StatCard from '@/components/shared/StatCard';
import type { ModeratorOverview as ModeratorOverviewData } from '@/types/dashboard';
import { getRequestLocale } from '@/lib/i18n/server';
import Link from 'next/link';
import { localizedHref, translate } from '@/lib/i18n/messages';

export default async function ModeratorOverview({ overview }: { overview: ModeratorOverviewData }) {
  const locale = await getRequestLocale();
  const t = (key: string) => translate(locale, `dashboard.${key}`);
  const cardClass = 'min-w-0 rounded-xl transition-shadow hover:ring-2 hover:ring-primary/30 [&>div]:h-full [&_p]:whitespace-normal [&_p]:overflow-visible';
  return (
    <section aria-label={t('moderatorDashboard')} className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
      <div className="col-span-full rounded-xl bg-beige/70 p-5 text-secondary">
        <h2 className="text-xl font-semibold">{t('moderatorDashboard')}</h2>
        <p className="mt-1 text-sm">{translate(locale, 'staff.moderatorIntro')}</p>
      </div>
      <Link href={localizedHref(locale, '/moderator/course-review')} className={cardClass}>
        <StatCard label={t('coursesAwaitingReview')} value={overview.coursesAwaitingReview} icon={ListChecks} iconClass="text-[var(--color-warning)]" iconBgClass="bg-[var(--color-warning)]/10" />
      </Link>
      <Link href={localizedHref(locale, '/moderator/payments')} className={cardClass}>
        <StatCard label={t('pendingPayments')} value={overview.pendingPayments} icon={CircleDollarSign} iconClass="text-[var(--color-warning)]" iconBgClass="bg-[var(--color-warning)]/10" />
      </Link>
      <Link href={localizedHref(locale, '/moderator/students')} className={cardClass}>
        <StatCard label={t('students')} value={overview.totalStudents} icon={UsersRound} />
      </Link>
    </section>
  );
}
