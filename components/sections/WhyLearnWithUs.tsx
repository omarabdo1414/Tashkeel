import { Card, CardContent } from '@/components/ui/card';
import { Users, Code, Target, Clock } from 'lucide-react';
import { translate } from '@/lib/i18n/messages';
import { getRequestLocale } from '@/lib/i18n/server';

const features = [
  {
    icon: Users,
    title: 'landing.expertInstructorsTitle',
    description: 'landing.expertInstructorsText',
    color: 'beige',
  },
  {
    icon: Code,
    title: 'landing.projectBasedTitle',
    description: 'landing.projectBasedText',
    color: 'green',
  },
  {
    icon: Target,
    title: 'landing.careerFocusedTitle',
    description: 'landing.careerFocusedText',
    color: 'blue',
  },
  {
    icon: Clock,
    title: 'landing.flexibleAccessTitle',
    description: 'landing.flexibleAccessText',
    color: 'orange',
  },
] as const;

const iconColorStyles = {
  beige: 'bg-beige text-amber-800',
  green: 'bg-green-100 text-green-700',
  blue: 'bg-blue-100 text-blue-700',
  orange: 'bg-orange-100 text-orange-700',
} as const;

export default async function WhyLearnWithUs() {
  const locale = await getRequestLocale();
  const t = (key: string) => translate(locale, key);

  return (
    <section id="about" className="scroll-mt-22 bg-green-50/50 py-20 md:scroll-mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            {t('landing.whyTitle')}
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            {t('landing.whySubtitle')}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <Card
              key={index}
              className="group hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 border-0 shadow-lg bg-white"
            >
              <CardContent className="p-8 text-center">
                <div className={`mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl ring-1 ring-black/5 transition-transform duration-300 group-hover:scale-110 ${iconColorStyles[feature.color]}`}>
                  <feature.icon className="h-8 w-8" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">
                  {t(feature.title)}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {t(feature.description)}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
