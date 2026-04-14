import { BookOpen, Clock, Star, Trophy } from 'lucide-react';
import StatCard from '@/components/shared/StatCard';
import { StudentDashboardUser } from '@/types/student';

interface StudentOverviewProps {
  user: StudentDashboardUser;
}

export default function StudentOverview({ user }: StudentOverviewProps) {
  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
      <StatCard label="Enrolled Courses" value={user.enrolledCourses} icon={BookOpen} />
      <StatCard
        label="Completed"
        value={user.completedCourses}
        icon={Trophy}
        iconBgClass="bg-orange-100"
        iconClass="text-orange-600"
      />
      <StatCard label="Learning Hours" value={user.totalHours} icon={Clock} />
      <StatCard
        label="Day Streak"
        value={user.streak}
        icon={Star}
        iconBgClass="bg-orange-100"
        iconClass="text-orange-600"
      />
    </div>
  );
}
