import { Button } from '@/components/ui/button';
import { ArrowRight, Sparkles } from 'lucide-react';
import Link from 'next/link';
import { localizedHref, translate } from '@/lib/i18n/messages';
import { getRequestLocale } from '@/lib/i18n/server';

export default async function CallToAction() {
  const locale = await getRequestLocale();
  const t = (key: string) => translate(locale, key);

  return (
    <section className="py-20 bg-linear-to-r from-green-600 via-green-700 to-green-800 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.4'%3E%3Ccircle cx='7' cy='7' r='7'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }} />
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <div className="mb-8">
          <div className="flex justify-center mb-6">
            <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm">
              <Sparkles className="h-8 w-8 text-white" />
            </div>
          </div>
          
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6">
            {t('landing.readyTitle')}
          </h2>
          <p className="text-xl text-white/90 mb-8 leading-relaxed">
            {t('landing.readyText')}
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
           <Button
            variant="outline"
            size="lg"
            className="border-white/30 bg-green-600 text-white hover:bg-white/10 px-8 py-4 text-lg font-semibold rounded-full backdrop-blur-sm transition-all duration-300"
            asChild
          >
            <Link href={localizedHref(locale, '/courses')}>
              {t('common.browseAllCourses')}
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 text-white/80">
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
