import { BookOpen, CircleDollarSign, GraduationCap, Layers3, UsersRound } from 'lucide-react';
import PageHeader from '@/components/shared/PageHeader';
import StatCard from '@/components/shared/StatCard';
import type { AdminOverview as AdminOverviewData } from '@/types/dashboard';
import { getRequestLocale } from '@/lib/i18n/server';
import { translate } from '@/lib/i18n/messages';

export default async function AdminOverview({ overview }: { overview: AdminOverviewData }) {
  const locale = await getRequestLocale();
  const t = (key: string) => translate(locale, `dashboard.${key}`);
  return (
    <div className="space-y-6">
      <PageHeader title={t('adminDashboard')} subtitle={t('adminDashboardIntro')} />
      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4" aria-label={t('platformTotals')}>
        <StatCard label={t('users')} value={overview.totalUsers} icon={UsersRound} />
        <StatCard label={t('students')} value={overview.totalStudents} icon={GraduationCap} />
        <StatCard label={t('instructors')} value={overview.totalInstructors} icon={GraduationCap} />
        <StatCard label={t('moderators')} value={overview.totalModerators} icon={UsersRound} />
        <StatCard label={t('draftCourses')} value={overview.draftCourses} icon={BookOpen} />
        <StatCard label={t('publishedCourses')} value={overview.publishedCourses} icon={BookOpen} />
        <StatCard label={t('comingSoonCourses')} value={overview.comingSoonCourses} icon={BookOpen} />
        <StatCard label={t('tracks')} value={overview.totalTracks} icon={Layers3} />
        <StatCard label={t('enrollments')} value={overview.totalEnrollments} icon={GraduationCap} />
        <StatCard label={t('pendingPayments')} value={overview.pendingPayments} icon={CircleDollarSign} />
      </section>
    </div>
  );
}
