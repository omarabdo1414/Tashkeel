import type { Metadata } from 'next';
import Navbar from '@/components/sections/Navbar';
import Footer from '@/components/sections/Footer';
import DemoHero from '@/components/sections/DemoHero';
import DemoVideoSection from '@/components/sections/DemoVideoSection';
import DemoLearningOutcomes from '@/components/sections/DemoLearningOutcomes';
import DemoFeatures from '@/components/sections/DemoFeatures';
import DemoCTA from '@/components/sections/DemoCTA';
import { getRequestLocale } from '@/lib/i18n/server';

export const metadata: Metadata = {
  title: 'Platform Demo | Tashkeel',
  description:
    'See Tashkeel in action. Watch our interactive demo and discover how students learn, track progress, and connect with instructors.',
};

export default async function DemoPage() {
  const locale = await getRequestLocale();

  return (
    <main dir={locale === 'ar' ? 'rtl' : 'ltr'} lang={locale} className="min-h-screen bg-white">
      <Navbar />
      <DemoHero />
      <DemoVideoSection />
      <DemoLearningOutcomes />
      <DemoFeatures />
      <DemoCTA />
      <Footer />
    </main>
  );
}
