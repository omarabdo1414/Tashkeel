import { Card, CardContent } from '@/components/ui/card';
import { Users, Code, Target, Clock } from 'lucide-react';
import { translate } from '@/lib/i18n/messages';
import { getRequestLocale } from '@/lib/i18n/server';

const features = [
  {
    icon: Users,
    title: 'landing.expertInstructorsTitle',
    description: 'landing.expertInstructorsText',
    color: 'green',
  },
  {
    icon: Code,
    title: 'landing.projectBasedTitle',
    description: 'landing.projectBasedText',
    color: 'orange',
  },
  {
    icon: Target,
    title: 'landing.careerFocusedTitle',
    description: 'landing.careerFocusedText',
    color: 'green',
  },
  {
    icon: Clock,
    title: 'landing.flexibleAccessTitle',
    description: 'landing.flexibleAccessText',
    color: 'orange',
  },
];

export default async function WhyLearnWithUs() {
  const locale = await getRequestLocale();
  const t = (key: string) => translate(locale, key);

  return (
    <section id="about" className="py-20 bg-green-50/50">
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
                <div className={`w-16 h-16 mx-auto mb-6 bg-linear-to-br ${
                  feature.color === 'green' 
                    ? 'from-green-500 to-green-600' 
                    : 'from-orange-500 to-orange-600'
                } rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300 pulse-glow`}>
                  <feature.icon className="h-8 w-8 text-white" />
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
