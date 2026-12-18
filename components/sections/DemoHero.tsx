'use client';

import { Button } from '@/components/ui/button';
import { Monitor, Play, ArrowLeft, ArrowRight } from 'lucide-react';
import { useLocale, useT } from '@/components/i18n/LocaleProvider';

export default function DemoHero() {
  const locale = useLocale();
  const t = useT();
  const ExploreArrow = locale === 'ar' ? ArrowLeft : ArrowRight;
  const title = t('demo.title');
  const brandName = t('common.brandName');
  const [titleLead, titleTail = ''] = title.split(brandName);

  return (
    <section className="overflow-hidden bg-green-50 pt-28 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-green-50 border border-green-200 rounded-full text-green-700 text-sm font-medium mb-6">
              <Monitor className="h-4 w-4" />
              {t('demo.eyebrow')}
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight">
              {titleLead}{brandName}{' '}
              <span className="bg-linear-to-r from-blue-700 to-blue-500 bg-clip-text text-transparent">
                {titleTail.trim()}
              </span>
            </h1>

            <p className="text-lg text-gray-600 mb-4 leading-relaxed max-w-xl">
              {t('demo.intro')}
            </p>

            <p className="text-lg text-gray-600 mb-8 leading-relaxed max-w-xl">
              {t('demo.subtitle')}
            </p>

            <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center">
              <Button
                size="lg"
                className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 text-lg font-semibold rounded-full shadow-lg"
                asChild
              >
                <a href="#video-preview">
                  <Play className="me-2 h-5 w-5 fill-current" />
                  {t('demo.watchDemo')}
                </a>
              </Button>
              <Button
                variant="ghost"
                size="lg"
                className="text-orange-600 hover:text-orange-700 hover:bg-orange-50 px-6 text-lg font-semibold"
                asChild
              >
                <a href="#features">
                  {t('demo.exploreFeatures')}
                  <ExploreArrow className="ms-2 h-5 w-5" />
                </a>
              </Button>
            </div>
          </div>

          {/* Illustration */}
          <div className="relative hidden lg:flex justify-center items-end min-h-95">
            <div className="absolute bottom-8 start-8 w-24 h-24 bg-green-100 rounded-full opacity-60" />
            <div className="absolute top-12 end-12 w-16 h-16 bg-orange-100 rounded-full opacity-60" />

            {/* Browser window mockup */}
            <div className="relative z-10 w-72 bg-white rounded-2xl shadow-2xl border border-gray-100 overflow-hidden ms-8 mb-4">
              <div className="h-8 bg-gray-100 flex items-center px-3 gap-1.5">
                <div className="w-2.5 h-2.5 rounded-full bg-red-400" />
                <div className="w-2.5 h-2.5 rounded-full bg-yellow-400" />
                <div className="w-2.5 h-2.5 rounded-full bg-green-400" />
              </div>
              <div className="p-6 flex flex-col items-center justify-center min-h-45 bg-linear-to-br from-green-50 to-orange-50">
                <div className="w-16 h-16 bg-green-600 rounded-full flex items-center justify-center shadow-lg mb-3">
                  <Play className="h-8 w-8 text-white fill-white ms-1" />
                </div>
                <div className="h-2 w-32 bg-gray-200 rounded-full" />
                <div className="h-2 w-24 bg-gray-200 rounded-full mt-2" />
              </div>
            </div>

            {/* Character with laptop */}
            <div className="relative z-20 flex flex-col items-center">
              <div className="w-20 h-20 bg-orange-100 rounded-full flex items-center justify-center mb-2">
                <div className="w-14 h-14 bg-orange-200 rounded-full" />
              </div>
              <div className="w-28 h-3 bg-gray-800 rounded-full" />
              <div className="w-36 h-24 bg-gray-700 rounded-t-lg border-4 border-gray-600 relative">
                <div className="absolute inset-2 bg-green-500/20 rounded" />
              </div>
              <div className="w-44 h-2 bg-gray-400 rounded-b-lg" />
            </div>

            {/* Plant */}
            <div className="absolute bottom-0 end-16 flex flex-col items-center">
              <div className="w-8 h-8 bg-green-500 rounded-full" />
              <div className="w-6 h-6 bg-green-400 rounded-full -mt-2 ms-3" />
              <div className="w-10 h-8 bg-orange-700 rounded-b-full mt-1" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
