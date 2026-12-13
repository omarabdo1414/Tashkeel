import Navbar from '@/components/sections/Navbar';
import Hero from '@/components/sections/Hero';
import WhyLearnWithUs from '@/components/sections/WhyLearnWithUs';
import Courses from '@/components/sections/Courses';
import CallToAction from '@/components/sections/CallToAction';
import Contact from '@/components/sections/Contact';
import Footer from '@/components/sections/Footer';

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero />
      <WhyLearnWithUs />
      <Courses />
      <CallToAction />
      <Contact />
      <Footer />
    </main>
  );
}
