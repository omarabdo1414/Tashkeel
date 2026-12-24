import { PublicHeaderSkeleton } from '@/components/shared/CatalogSkeletons';
import LoadingRegion from '@/components/shared/LoadingRegion';
import { Skeleton } from '@/components/ui/skeleton';
import { getRequestLocale } from '@/lib/i18n/server';
import { translate } from '@/lib/i18n/messages';

export default async function CourseDetailsLoading() {
  const locale = await getRequestLocale();
  return (
    <main dir={locale === 'ar' ? 'rtl' : 'ltr'} className="min-h-screen bg-background px-4 pb-20 pt-28 sm:px-6">
      <PublicHeaderSkeleton />
      <div className="mx-auto max-w-6xl">
        <LoadingRegion label={translate(locale, 'coursesPage.loadingDetail')}>
          <Skeleton className="h-5 w-28" />
          <div className="mt-6 grid items-center gap-7 lg:grid-cols-[minmax(0,1.05fr)_minmax(19rem,0.95fr)] lg:gap-10">
            <Skeleton className="aspect-16/10 rounded-xl" />
            <div className="space-y-4">
              <Skeleton className="h-5 w-28 rounded-full" />
              <Skeleton className="h-10 w-4/5" />
              <div className="space-y-3 rounded-lg border bg-beige/35 p-4">
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-3/4" />
                <Skeleton className="h-10 w-32" />
              </div>
            </div>
          </div>
          <div className="mt-10 grid gap-8 lg:grid-cols-[minmax(0,1fr)_18rem]">
            <div className="space-y-3"><Skeleton className="h-6 w-36" /><Skeleton className="h-4 w-full" /><Skeleton className="h-4 w-4/5" /></div>
            <div className="space-y-4 rounded-xl border bg-card p-5"><Skeleton className="h-6 w-24" /><Skeleton className="h-5 w-full" /><Skeleton className="h-5 w-4/5" /></div>
          </div>
        </LoadingRegion>
      </div>
    </main>
  );
}
