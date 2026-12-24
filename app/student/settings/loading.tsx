import StudentLoadingShell from '@/components/student/StudentLoadingShell';
import { Skeleton } from '@/components/ui/skeleton';

export default function StudentSettingsLoading() {
  return (
    <StudentLoadingShell labelKey="learner.loadingSettings">
      <div className="max-w-2xl space-y-6">
        <div className="space-y-4 rounded-xl border bg-card p-5">
          <Skeleton className="h-6 w-24" />
          <Skeleton className="h-10 w-1/2" />
          <Skeleton className="h-10 w-2/3" />
        </div>
        <div className="space-y-4 rounded-xl border bg-card p-5">
          <Skeleton className="h-5 w-24" />
          <Skeleton className="h-9 w-32" />
        </div>
      </div>
    </StudentLoadingShell>
  );
}
