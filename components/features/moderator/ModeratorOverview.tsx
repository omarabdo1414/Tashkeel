import { CircleDollarSign, ListChecks, UsersRound } from 'lucide-react';
import StatCard from '@/components/shared/StatCard';
import type { ModeratorOverview as ModeratorOverviewData } from '@/types/dashboard';
import { getRequestLocale } from '@/lib/i18n/server';
import { translate } from '@/lib/i18n/messages';

export default async function ModeratorOverview({ overview }: { overview: ModeratorOverviewData }) {
  const locale = await getRequestLocale();
  const t = (key: string) => translate(locale, `dashboard.${key}`);
  return (
    <section aria-label={t('moderatorDashboard')} className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
      <StatCard label={t('coursesAwaitingReview')} value={overview.coursesAwaitingReview} icon={ListChecks} />
      <StatCard label={t('pendingPayments')} value={overview.pendingPayments} icon={CircleDollarSign} />
      <StatCard label={t('students')} value={overview.totalStudents} icon={UsersRound} />
    </section>
  );
}
