import { CourseGridSkeleton } from '@/components/shared/CatalogSkeletons';
import StudentLoadingShell from '@/components/student/StudentLoadingShell';
import { Skeleton } from '@/components/ui/skeleton';

export default function StudentExploreLoading() {
  return (
    <StudentLoadingShell>
      <div className="space-y-4">
        <Skeleton className="h-8 w-48 max-w-full" />
        <CourseGridSkeleton />
      </div>
    </StudentLoadingShell>
  );
}
