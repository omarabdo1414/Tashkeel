import { PublicHeaderSkeleton, TracksSectionSkeleton } from '@/components/shared/CatalogSkeletons';
import LoadingRegion from '@/components/shared/LoadingRegion';
import { getRequestLocale } from '@/lib/i18n/server';
import { translate } from '@/lib/i18n/messages';

export default async function TracksLoading() {
  const locale = await getRequestLocale();
  return (
    <main dir={locale === 'ar' ? 'rtl' : 'ltr'} className="min-h-screen bg-background pb-16 pt-24">
      <PublicHeaderSkeleton />
      <LoadingRegion label={translate(locale, 'tracksPage.loading')}><TracksSectionSkeleton /></LoadingRegion>
    </main>
  );
}
