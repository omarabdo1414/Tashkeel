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

export default async function Home() {
  const [coursesResult, tracksResult] = await Promise.allSettled([getPublicCourses(), getPublicTracks()]);
  const courses = coursesResult.status === 'fulfilled' ? coursesResult.value : null;
  const tracks = tracksResult.status === 'fulfilled' ? tracksResult.value : null;
  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero />
      <WhyLearnWithUs />
       <Courses courses={courses} />
       <Tracks tracks={tracks} />
      <LandingLearningSection />
      <CallToAction />
      <Contact />
      <Footer />
    </main>
  );
}
