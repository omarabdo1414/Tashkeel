import { CourseGridSkeleton } from '@/components/shared/CatalogSkeletons';
import { StudentCoursesSkeleton } from '@/components/shared/DashboardSkeletons';
import StudentLoadingShell from '@/components/student/StudentLoadingShell';
import { Skeleton } from '@/components/ui/skeleton';

export default function StudentDashboardLoading() {
  return (
    <StudentLoadingShell>
      <StudentCoursesSkeleton overview />
      <div className="mt-7 space-y-4">
        <Skeleton className="h-6 w-40" />
        <CourseGridSkeleton />
      </div>
    </StudentLoadingShell>
  );
}
