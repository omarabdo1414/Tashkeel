import { Suspense } from 'react';
import Navbar from '@/components/sections/Navbar';
import Hero from '@/components/sections/Hero';
import WhyLearnWithUs from '@/components/sections/WhyLearnWithUs';
import Courses from '@/components/sections/Courses';
import Tracks from '@/components/sections/Tracks';
import LandingLearningSection from '@/components/sections/LandingLearningSection';
import CallToAction from '@/components/sections/CallToAction';
import Contact from '@/components/sections/Contact';
import Footer from '@/components/sections/Footer';
import { getPublicCourses, getPublicTracks } from '@/lib/catalog/service';
import { CourseGridSkeleton, PublicHeaderSkeleton, TracksSectionSkeleton } from '@/components/shared/CatalogSkeletons';
import LoadingRegion from '@/components/shared/LoadingRegion';
import { Skeleton } from '@/components/ui/skeleton';
import { getRequestLocale } from '@/lib/i18n/server';
import { translate } from '@/lib/i18n/messages';

async function LandingCourses() {
  return <Courses courses={await getPublicCourses().catch(() => null)} />;
}

async function LandingTracks() {
  return <Tracks tracks={await getPublicTracks().catch(() => null)} />;
}

export default async function Home() {
  const locale = await getRequestLocale();
  return (
    <main className="min-h-screen">
      <Suspense fallback={<PublicHeaderSkeleton />}><Navbar /></Suspense>
      <Hero />
      <WhyLearnWithUs />
      <Suspense fallback={
        <section id="courses" className="bg-card py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <LoadingRegion label={translate(locale, 'coursesPage.loading')}>
              <div className="mb-16 space-y-4">
                <Skeleton className="mx-auto h-10 w-56 max-w-full" />
                <Skeleton className="mx-auto h-5 w-3/4 max-w-xl" />
              </div>
              <CourseGridSkeleton />
              <Skeleton className="mx-auto mt-12 h-10 w-44 rounded-full" />
            </LoadingRegion>
          </div>
        </section>
      }>
        <LandingCourses />
      </Suspense>
      <Suspense fallback={
        <LoadingRegion label={translate(locale, 'tracksPage.loading')}><TracksSectionSkeleton /></LoadingRegion>
      }>
        <LandingTracks />
      </Suspense>
      <LandingLearningSection />
      <CallToAction />
      <Contact />
      <Footer />
    </main>
  );
}
