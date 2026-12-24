import StudentLoadingShell from '@/components/student/StudentLoadingShell';
import { Skeleton } from '@/components/ui/skeleton';

export default function StudentRequestsLoading() {
  return (
    <StudentLoadingShell labelKey="learner.loadingRequests">
      <div className="divide-y rounded-xl border bg-card">
        {[0, 1, 2].map((item) => (
          <div key={item} className="flex flex-wrap items-center justify-between gap-3 p-4">
            <div className="w-full max-w-56 space-y-2">
              <Skeleton className="h-5 w-full" />
              <Skeleton className="h-4 w-2/3" />
            </div>
            <Skeleton className="h-9 w-28" />
          </div>
        ))}
      </div>
    </StudentLoadingShell>
  );
}
