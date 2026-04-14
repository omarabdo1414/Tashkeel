import { Clock, DollarSign, BookOpen, Users } from 'lucide-react';
import StatCard from '@/components/shared/StatCard';
import { TeacherDashboardUser } from '@/types/teacher';

interface TeacherOverviewProps {
  user: TeacherDashboardUser;
}

export default function TeacherOverview({ user }: TeacherOverviewProps) {
  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
      <StatCard
        label="Total Students"
        value={user.totalStudents}
        icon={Users}
        iconBgClass="bg-orange-100"
        iconClass="text-orange-600"
      />
      <StatCard label="Active Courses" value={user.activeCourses} icon={BookOpen} />
      <StatCard
        label="Sessions Completed"
        value={user.completedSessions}
        icon={Clock}
        iconBgClass="bg-orange-100"
        iconClass="text-orange-600"
      />
      <StatCard
        label="Monthly Earnings"
        value={`$${user.monthlyEarnings}`}
        icon={DollarSign}
      />
    </div>
  );
}
