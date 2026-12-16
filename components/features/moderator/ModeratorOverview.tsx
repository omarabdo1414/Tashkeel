import { CircleDollarSign, ListChecks, UsersRound } from 'lucide-react';
import StatCard from '@/components/shared/StatCard';
import type { ModeratorOverview as ModeratorOverviewData } from '@/types/dashboard';

export default function ModeratorOverview({ overview }: { overview: ModeratorOverviewData }) {
  return (
    <section aria-label="Moderation overview" className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
      <StatCard label="Courses awaiting review" value={overview.coursesAwaitingReview} icon={ListChecks} />
      <StatCard label="Pending payments" value={overview.pendingPayments} icon={CircleDollarSign} />
      <StatCard label="Students" value={overview.totalStudents} icon={UsersRound} />
    </section>
  );
}
