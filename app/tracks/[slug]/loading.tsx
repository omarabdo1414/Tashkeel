import { PublicHeaderSkeleton } from '@/components/shared/CatalogSkeletons';
import LoadingRegion from '@/components/shared/LoadingRegion';
import { Skeleton } from '@/components/ui/skeleton';
import { getRequestLocale } from '@/lib/i18n/server';
import { translate } from '@/lib/i18n/messages';

export default async function TrackDetailsLoading() {
  const locale = await getRequestLocale();
  return (
    <main dir={locale === 'ar' ? 'rtl' : 'ltr'} className="min-h-screen bg-background px-4 pb-20 pt-28">
      <PublicHeaderSkeleton />
      <div className="mx-auto max-w-4xl">
        <LoadingRegion label={translate(locale, 'trackDetail.loading')}>
          <Skeleton className="h-5 w-24" />
          <Skeleton className="mt-6 aspect-[2/1] rounded-xl" />
          <div className="mt-6 space-y-4 border-b pb-7">
            <Skeleton className="h-4 w-28" />
            <Skeleton className="h-10 w-3/4 sm:h-12" />
            <Skeleton className="h-5 w-4/5" />
          </div>
          <div className="mt-8 space-y-3">
            <Skeleton className="h-6 w-40" />
            {[0, 1].map((item) => <Skeleton key={item} className="h-16 rounded-lg" />)}
          </div>
        </LoadingRegion>
      </div>
    </main>
  );
}
