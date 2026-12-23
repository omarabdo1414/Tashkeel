'use client';

import { Button } from '@/components/ui/button';
import { Play, ChevronRight, Code2, Cpu, Database, Globe } from 'lucide-react';
import Link from 'next/link';
import { useLocale, useT } from '@/components/i18n/LocaleProvider';
import { localizedHref } from '@/lib/i18n/messages';

export default function Hero() {
  const locale = useLocale();
  const t = useT();
  const title = t('landing.heroTitle');
  const titleSeparator = locale === 'ar' ? '،' : ',';
  const [titleLead, titleAccent] = title.split(titleSeparator);
  const subtitle = t('landing.heroSubtitle');
  const brandName = t('common.brandName');
  const [subtitleLead, subtitleTail] = subtitle.split(brandName);
  const subtitleMentionsBrand = subtitle.includes(brandName);

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-22 md:pt-16" style={{ backgroundColor: 'var(--white-color)' }}>
      {/* Tech Grid Background */}
      <div className="absolute inset-0 tech-grid opacity-30" />
      
      {/* Floating Tech Icons */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-10 float-animation" style={{ animationDelay: '0s' }}>
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center">
            <Code2 className="h-8 w-8 text-green-500" />
          </div>
        </div>
        <div className="absolute top-40 right-20 float-animation" style={{ animationDelay: '2s' }}>
          <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center">
            <Cpu className="h-6 w-6 text-orange-600" />
          </div>
        </div>
        <div className="absolute bottom-40 left-20 float-animation" style={{ animationDelay: '4s' }}>
          <div className="w-14 h-14 bg-green-100 rounded-full flex items-center justify-center">
            <Database className="h-7 w-7 text-green-500" />
          </div>
        </div>
        <div className="absolute bottom-20 right-10 float-animation" style={{ animationDelay: '1s' }}>
          <div className="w-10 h-10 bg-orange-100 rounded-full flex items-center justify-center">
            <Globe className="h-5 w-5 text-orange-600" />
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="relative z-20 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="mb-8">
          {/* Badge */}
          <div className="inline-flex items-center px-4 py-2 bg-green-50 border border-green-100 rounded-full text-green-700 text-sm font-medium mb-6">
            <span className="w-2 h-2 bg-green-400 rounded-full mr-2 animate-pulse"></span>
            {t('common.learnAtYourOwnPace')}
          </div>

          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-bold text-gray-900 mb-6 leading-tight">
            {titleLead}{titleSeparator}{' '}
            <span className="bg-linear-to-r from-green-600 to-green-500 bg-clip-text text-transparent">
              {titleAccent?.trim()}
            </span>
          </h1>
          <p className="text-xl sm:text-2xl text-gray-600 mb-8 max-w-3xl mx-auto leading-relaxed">
            {subtitleLead}{subtitleMentionsBrand ? <><span className="text-orange-600 font-bold">{brandName}</span>{subtitleTail}</> : null}
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
          <Button 
            size="lg" 
            className="rounded-full px-8 py-4 text-lg font-semibold text-secondary shadow-lg shadow-primary/15 transition-all duration-200 hover:shadow-xl"
            style={{color: 'white', backgroundColor: 'lab(70.5521% -66.5147 45.8072)' }}
            asChild
          >
            <a href="#courses">
              {t('common.browseCourses')}
              <ChevronRight className="ml-2 h-5 w-5" />
            </a>
          </Button>
          <Button 
            variant="outline" 
            size="lg"
            className="border-2 border-orange-500 text-orange-500 hover:bg-orange-500 hover:text-white pl-1 pr-8 py-2 text-lg font-semibold rounded-full transition-all duration-100 group flex items-center gap-3"
            asChild
          >
            <Link href={localizedHref(locale, '/demo')}>
              <span className="bg-orange-500 text-white rounded-full p-2 flex items-center justify-center">
                <Play className="h-5 w-5" />
              </span>
              {t('demo.watchDemo')}
            </Link>
          </Button>
        </div>

      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-green-300 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-green-400 rounded-full mt-2 animate-pulse"></div>
        </div>
      </div>
    </section>
  );
}
