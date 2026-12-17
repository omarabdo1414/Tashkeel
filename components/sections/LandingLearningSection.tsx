import Link from 'next/link';
import { Brain, Blocks, Route, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { localizedHref, translate } from '@/lib/i18n/messages';
import { getRequestLocale } from '@/lib/i18n/server';

const learningPoints = [
  {
    icon: Brain,
    title: 'landing.thinkTitle',
    description: 'landing.thinkText',
    color: 'green' as const,
  },
  {
    icon: Blocks,
    title: 'landing.buildTitle',
    description: 'landing.buildText',
    color: 'orange' as const,
  },
  {
    icon: Route,
    title: 'landing.pathTitle',
    description: 'landing.pathText',
    color: 'green' as const,
  },
];

export default async function LandingLearningSection() {
  const locale = await getRequestLocale();
  const t = (key: string) => translate(locale, key);

  return (
    <section className="py-20 bg-green-50/50" aria-labelledby="what-you-will-learn-heading">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2
            id="what-you-will-learn-heading"
            className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4"
          >
            {t('landing.whatTitle')}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {learningPoints.map((point) => (
            <Card key={point.title} className="border-0 shadow-lg bg-white">
              <CardContent className="p-8 text-center">
                <div
                  className={`w-16 h-16 mx-auto mb-6 bg-linear-to-br ${
                    point.color === 'green'
                      ? 'from-green-500 to-green-600'
                      : 'from-orange-500 to-orange-600'
                  } rounded-2xl flex items-center justify-center`}
                >
                  <point.icon className="h-8 w-8 text-white" aria-hidden="true" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">{t(point.title)}</h3>
                <p className="text-gray-600 leading-relaxed">{t(point.description)}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        <p className="text-xl text-gray-600 text-center mt-12">
          {t('landing.vision')}
        </p>

        <div className="flex justify-center mt-8">
          <Button
            size="lg"
            className="bg-green-600 hover:bg-green-700 text-white px-8 py-4 text-lg font-semibold rounded-full shadow-xl transition-all duration-100"
            asChild
          >
            <Link href={localizedHref(locale, '/courses')}>
              {t('common.startLearning')}
              <ChevronRight className="ml-2 h-5 w-5" aria-hidden="true" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
