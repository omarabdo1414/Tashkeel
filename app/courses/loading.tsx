import { CourseGridSkeleton, PublicHeaderSkeleton } from '@/components/shared/CatalogSkeletons';
import LoadingRegion from '@/components/shared/LoadingRegion';
import { Skeleton } from '@/components/ui/skeleton';
import { getRequestLocale } from '@/lib/i18n/server';
import { translate } from '@/lib/i18n/messages';

export default async function CoursesLoading() {
  const locale = await getRequestLocale();
  return (
    <main dir={locale === 'ar' ? 'rtl' : 'ltr'} className="min-h-screen bg-background pb-20 pt-28">
      <PublicHeaderSkeleton />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <LoadingRegion label={translate(locale, 'coursesPage.loading')}>
          <div className="mb-8 max-w-2xl space-y-3">
            <Skeleton className="h-4 w-24" />
            <Skeleton className="h-10 w-64 max-w-full sm:h-12" />
            <Skeleton className="h-5 w-4/5" />
          </div>
          <div className="mb-6 grid gap-3 sm:grid-cols-[minmax(0,1fr)_15rem]">
            <Skeleton className="h-10" />
            <Skeleton className="h-10" />
          </div>
          <Skeleton className="mb-4 h-4 w-28" />
          <CourseGridSkeleton />
        </LoadingRegion>
      </div>
    </main>
  );
}
