import { Clock3, FileWarning, Flag, ListChecks, ShieldAlert, UserCheck, UsersRound } from 'lucide-react';
import StatCard from '@/components/shared/StatCard';
import type { ModeratorOverview as ModeratorOverviewData } from '@/types/dashboard';

interface ModeratorOverviewProps {
  overview: ModeratorOverviewData;
}

export default function ModeratorOverview({ overview }: ModeratorOverviewProps) {
  return (
    <section aria-label={'Moderation overview'}>
      <div className={'grid gap-4 sm:grid-cols-2 xl:grid-cols-4'}>
        <StatCard label={'Review queue'} value={overview.pendingReviews} icon={ListChecks} />
        <StatCard label={'Tutor verifications'} value={overview.pendingTutorVerifications} icon={UserCheck} />
        <StatCard label={'Content reports'} value={overview.openReports} icon={FileWarning} iconBgClass={'bg-orange-100'} iconClass={'text-orange-700'} />
        <StatCard label={'Reported users'} value={overview.reportedUsers} icon={UsersRound} iconBgClass={'bg-orange-100'} iconClass={'text-orange-700'} />
        <StatCard label={'Escalations'} value={overview.escalated} icon={ShieldAlert} iconBgClass={'bg-orange-100'} iconClass={'text-orange-700'} />
        <StatCard label={'Weekly completions'} value={overview.weeklyCompletions} icon={Flag} />
        <StatCard label={'Average review time'} value={`${overview.averageReviewHours}h`} icon={Clock3} />
      </div>
      <p className={'mt-4 text-sm text-gray-600'}>
        {overview.inReview} course {overview.inReview === 1 ? 'is' : 'are'} currently in review.
      </p>
    </section>
  );
}
