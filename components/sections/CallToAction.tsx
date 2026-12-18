import { Button } from '@/components/ui/button';
import { ArrowRight, Sparkles } from 'lucide-react';
import Link from 'next/link';
import { localizedHref, translate } from '@/lib/i18n/messages';
import { getRequestLocale } from '@/lib/i18n/server';

export default async function CallToAction() {
  const locale = await getRequestLocale();
  const t = (key: string) => translate(locale, key);

  return (
    <section className="border-y border-amber-200/70 py-20" style={{ backgroundColor: 'var(--white-color)' }}>
      <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        <div className="mb-8">
          <div className="flex justify-center mb-6">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-100 text-blue-700">
              <Sparkles className="h-7 w-7" />
            </div>
          </div>
          
          <h2 className="mb-5 text-3xl font-bold text-gray-900 sm:text-4xl lg:text-5xl">
            {t('landing.readyTitle')}
          </h2>
          <p className="mx-auto mb-8 max-w-2xl text-lg leading-relaxed text-gray-700 sm:text-xl">
            {t('landing.readyText')}
          </p>
        </div>

        <div className="mb-12 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Button
            size="lg"
            className="h-12 rounded-full bg-blue-600 px-8 text-lg font-semibold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-blue-700 hover:shadow-md"
            asChild
          >
            <Link href={localizedHref(locale, '/courses')}>
              {t('common.browseAllCourses')}
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
        </div>

        <div className="grid grid-cols-1 gap-5 text-gray-700 sm:grid-cols-3 sm:gap-8">
          <div className="text-center">
            <div className="text-sm font-medium">✨ {t('landing.moneyBack')}</div>
          </div>
          <div className="text-center">
            <div className="text-sm font-medium">🎓 {t('landing.lifetimeAccess')}</div>
          </div>
          <div className="text-center">
            <div className="text-sm font-medium">👥 {t('landing.expertSupport')}</div>
          </div>
        </div>
      </div>
    </section>
  );
}
