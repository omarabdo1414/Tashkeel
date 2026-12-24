import { Skeleton } from '@/components/ui/skeleton';
import LoadingRegion from './LoadingRegion';
import { getRequestLocale } from '@/lib/i18n/server';
import { translate } from '@/lib/i18n/messages';

function WelcomeSkeleton({ action = false }: { action?: boolean }) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl bg-beige/60 px-5 py-4">
      <div className="w-full max-w-sm space-y-2">
        <Skeleton className="h-6 w-2/3 bg-secondary/10" />
        <Skeleton className="h-4 w-full bg-secondary/10" />
      </div>
      {action && <Skeleton className="h-10 w-28 bg-secondary/10" />}
    </div>
  );
}

function RowsSkeleton({ count }: { count: number }) {
  return (
    <div className="divide-y rounded-xl border bg-card">
      {Array.from({ length: count }, (_, row) => (
        <div key={row} className="flex items-center justify-between gap-4 px-5 py-4">
          <Skeleton className="h-5 w-2/5 max-w-48" />
          <Skeleton className="h-5 w-12 shrink-0" />
        </div>
      ))}
    </div>
  );
}

export async function StaffRecordsLoading() {
  return (
    <LoadingRegion label={translate(await getRequestLocale(), 'staff.loading')}>
      <div className="space-y-4">
        <Skeleton className="h-7 w-48 max-w-full" />
        <Skeleton className="h-10 w-full max-w-md" />
        <RowsSkeleton count={5} />
      </div>
    </LoadingRegion>
  );
}

export async function AdminOverviewLoading() {
  return (
    <LoadingRegion label={translate(await getRequestLocale(), 'staff.loading')}>
      <div className="space-y-4">
        <WelcomeSkeleton action />
        <div className="grid gap-3 sm:grid-cols-2">
          {[0, 1].map((item) => <RowsSkeleton key={item} count={1} />)}
          {[0, 1].map((item) => <RowsSkeleton key={item} count={4} />)}
        </div>
      </div>
    </LoadingRegion>
  );
}

export async function ModeratorOverviewLoading() {
  return (
    <LoadingRegion label={translate(await getRequestLocale(), 'staff.loading')}>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        <div className="col-span-full"><WelcomeSkeleton /></div>
        {[0, 1, 2].map((item) => (
          <div key={item} className="flex items-center gap-4 rounded-xl border bg-card p-5">
            <Skeleton className="size-11 shrink-0 rounded-xl bg-accent" />
            <div className="min-w-0 flex-1 space-y-2">
              <Skeleton className="h-4 w-4/5" />
              <Skeleton className="h-7 w-12" />
            </div>
          </div>
        ))}
      </div>
    </LoadingRegion>
  );
}

export async function InstructorCoursesLoading({ overview = false }: { overview?: boolean } = {}) {
  return (
    <LoadingRegion label={translate(await getRequestLocale(), 'instructor.loading')}>
      <div className="space-y-5">
        {overview && <WelcomeSkeleton action />}
        <Skeleton className="h-6 w-40" />
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {[0, 1, 2].map((item) => (
            <div key={item} className="overflow-hidden rounded-xl border bg-card">
              <Skeleton className="aspect-[2/1] rounded-none" />
              <div className="space-y-3 p-4">
                <Skeleton className="h-5 w-3/4" />
                <Skeleton className="h-4 w-1/2" />
                <Skeleton className="h-9 w-28" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </LoadingRegion>
  );
}

export async function InstructorRecordsLoading({ lessons = false }: { lessons?: boolean } = {}) {
  return (
    <LoadingRegion label={translate(await getRequestLocale(), 'instructor.loading')}>
      <div className={lessons ? 'mx-auto max-w-5xl space-y-6' : 'space-y-4'}>
        {lessons && <Skeleton className="h-5 w-28" />}
        <Skeleton className="h-7 w-52 max-w-full" />
        <Skeleton className="h-12 w-full rounded-xl" />
        <RowsSkeleton count={4} />
      </div>
    </LoadingRegion>
  );
}

export function StudentCoursesSkeleton({ overview = false }: { overview?: boolean }) {
  return (
    <div className="space-y-6">
      {overview && <WelcomeSkeleton />}
      <div className="divide-y rounded-xl border bg-card">
        {[0, 1, 2].map((item) => (
          <div key={item} className="grid min-w-0 items-center gap-4 p-4 sm:grid-cols-[9rem_minmax(0,1fr)] xl:grid-cols-[11rem_minmax(0,1fr)_auto] xl:gap-6">
            <Skeleton className="hidden aspect-[2/1] rounded-lg sm:block" />
            <div className="min-w-0 space-y-2">
              <Skeleton className="h-5 w-2/3" />
              <Skeleton className="h-4 w-32 max-w-full" />
              <Skeleton className="h-2 w-full rounded-full bg-accent" />
              <Skeleton className="h-4 w-1/2" />
            </div>
            <Skeleton className="h-10 w-36 sm:col-start-2 xl:col-start-3" />
          </div>
        ))}
      </div>
    </div>
  );
}
