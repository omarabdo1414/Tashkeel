import { BookOpen, CircleDollarSign, GraduationCap, Layers3, UsersRound } from 'lucide-react';
import PageHeader from '@/components/shared/PageHeader';
import StatCard from '@/components/shared/StatCard';
import type { AdminOverview as AdminOverviewData } from '@/types/dashboard';

export default function AdminOverview({ overview }: { overview: AdminOverviewData }) {
  return (
    <div className="space-y-6">
      <PageHeader title="Admin dashboard" subtitle="Platform totals from Supabase." />
      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4" aria-label="Platform totals">
        <StatCard label="Users" value={overview.totalUsers} icon={UsersRound} />
        <StatCard label="Students" value={overview.totalStudents} icon={GraduationCap} />
        <StatCard label="Instructors" value={overview.totalInstructors} icon={GraduationCap} />
        <StatCard label="Moderators" value={overview.totalModerators} icon={UsersRound} />
        <StatCard label="Draft courses" value={overview.draftCourses} icon={BookOpen} />
        <StatCard label="Published courses" value={overview.publishedCourses} icon={BookOpen} />
        <StatCard label="Coming soon courses" value={overview.comingSoonCourses} icon={BookOpen} />
        <StatCard label="Tracks" value={overview.totalTracks} icon={Layers3} />
        <StatCard label="Enrollments" value={overview.totalEnrollments} icon={GraduationCap} />
        <StatCard label="Pending payments" value={overview.pendingPayments} icon={CircleDollarSign} />
      </section>
    </div>
  );
}
