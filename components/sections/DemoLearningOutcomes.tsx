import Link from 'next/link';
import { Brain, Blocks, Route, Eye } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { getRequestLocale } from '@/lib/i18n/server';
import { localizedHref, translate } from '@/lib/i18n/messages';

export default async function DemoLearningOutcomes() {
  const locale = await getRequestLocale();
  const t = (key: string) => translate(locale, key);
  const learningOutcomes = [
    { icon: Brain, title: t('demo.thinkTitle'), description: t('demo.thinkText'), color: 'green' as const },
    { icon: Blocks, title: t('demo.buildTitle'), description: t('demo.buildText'), color: 'orange' as const },
    { icon: Route, title: t('demo.pathTitle'), description: t('demo.pathText'), color: 'green' as const },
    { icon: Eye, title: t('demo.tryTitle'), description: t('demo.tryText'), color: 'orange' as const },
  ];
  return (
    <section className="py-20 bg-white" aria-labelledby="demo-learning-heading">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2
          id="demo-learning-heading"
          className="text-2xl sm:text-3xl font-bold text-gray-900 text-center mb-14"
        >
          {t('demo.whatTitle')}
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {learningOutcomes.map((outcome) => (
            <div key={outcome.title} className="text-center">
              <div
                className={`w-14 h-14 mx-auto mb-5 rounded-full flex items-center justify-center ${
                  outcome.color === 'green'
                    ? 'bg-green-100 text-green-600'
                    : 'bg-orange-100 text-orange-600'
                }`}
              >
                <outcome.icon className="h-6 w-6" aria-hidden="true" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-3">{outcome.title}</h3>
              <p className="text-gray-600 text-sm leading-relaxed">{outcome.description}</p>
            </div>
          ))}
        </div>

        <p className="mt-12 text-center text-gray-600 leading-relaxed">
          {t('demo.vision')}
        </p>

        <div className="mt-8 flex flex-col sm:flex-row justify-center gap-4">
          <Button asChild size="lg">
            <Link href={localizedHref(locale, '/courses')}>{t('common.browseCourses')}</Link>
          </Button>
          <Button asChild size="lg" variant="outline">
            <Link href={localizedHref(locale, '/tracks')}>{t('common.exploreTracks')}</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
