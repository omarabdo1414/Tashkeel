import { Skeleton } from '@/components/ui/skeleton';

export function PublicHeaderSkeleton() {
  return (
    <div aria-hidden="true" className="fixed inset-x-0 top-0 z-50 border-b bg-card shadow-sm">
      <div className="mx-auto flex h-14 max-w-7xl items-center justify-between px-3 sm:px-6 md:h-16 lg:px-8">
        <Skeleton className="size-9 rounded-full" />
        <Skeleton className="hidden h-10 w-60 rounded-full md:block" />
        <Skeleton className="h-10 w-10 rounded-full xl:w-36" />
      </div>
    </div>
  );
}

export function CourseGridSkeleton() {
  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {[0, 1, 2].map((item) => (
        <div key={item} className="overflow-hidden rounded-xl border bg-card">
          <Skeleton className="aspect-[2/1] w-full rounded-none" />
          <div className="space-y-3 p-5">
            <Skeleton className="h-3 w-20" />
            <Skeleton className="h-6 w-3/4" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-2/3" />
            <div className="flex items-center justify-between gap-4 border-t pt-4">
              <Skeleton className="h-4 w-16" />
              <Skeleton className="h-9 w-24" />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export function TracksSectionSkeleton() {
  return (
    <div className="bg-background py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="w-full max-w-xl space-y-3">
            <Skeleton className="h-4 w-28" />
            <Skeleton className="h-9 w-56 max-w-full" />
            <Skeleton className="h-4 w-4/5" />
          </div>
          <Skeleton className="h-10 w-32 shrink-0" />
        </div>
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {[0, 1, 2].map((item) => (
            <div key={item} className="overflow-hidden rounded-lg border bg-card">
              <Skeleton className="h-48 rounded-none" />
              <div className="space-y-4 p-5">
                <div className="flex justify-between"><Skeleton className="size-6" /><Skeleton className="h-6 w-24 rounded-full" /></div>
                <Skeleton className="h-6 w-4/5" />
                <Skeleton className="h-4 w-full" />
                <div className="space-y-2 border-s ps-4">
                  <Skeleton className="h-4 w-3/4" />
                  <Skeleton className="h-4 w-2/3" />
                </div>
                <Skeleton className="h-4 w-24" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
