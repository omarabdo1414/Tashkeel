import LoadingRegion from '@/components/shared/LoadingRegion';
import { Skeleton } from '@/components/ui/skeleton';
import { getRequestLocale } from '@/lib/i18n/server';
import { translate } from '@/lib/i18n/messages';

export default async function StudentPlayerLoading() {
  const locale = await getRequestLocale();
  return (
    <main dir={locale === 'ar' ? 'rtl' : 'ltr'} className="dashboard-workspace min-h-screen bg-background">
      <LoadingRegion label={translate(locale, 'learningPilot.loading')}>
        <div className="border-b bg-card">
          <div className="mx-auto flex max-w-[1500px] flex-wrap justify-between gap-3 px-4 py-4 sm:px-6">
            <Skeleton className="h-5 w-32" />
            <Skeleton className="h-5 w-40" />
          </div>
        </div>
        <div dir="ltr" className="mx-auto grid max-w-[1500px] items-start gap-6 px-4 py-5 sm:px-6 lg:grid-cols-[minmax(0,1fr)_minmax(17rem,23rem)]">
          <div dir={locale === 'ar' ? 'rtl' : 'ltr'} className="space-y-4">
            <Skeleton className="aspect-video w-full rounded-xl bg-secondary/15" />
            <Skeleton className="h-7 w-2/3" />
            <Skeleton className="h-4 w-4/5" />
          </div>
          <div className="space-y-3 rounded-xl border bg-card p-4">
            <Skeleton className="h-7 w-40" />
            {[0, 1, 2, 3].map((item) => <Skeleton key={item} className="h-12" />)}
          </div>
        </div>
      </LoadingRegion>
    </main>
  );
}
