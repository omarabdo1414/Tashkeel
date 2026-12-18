import { BookOpen, ClipboardList, BarChart3, MessageSquare } from 'lucide-react';
import { getRequestLocale } from '@/lib/i18n/server';
import { translate } from '@/lib/i18n/messages';

const iconColorStyles = {
  beige: 'bg-beige text-amber-800',
  green: 'bg-green-100 text-green-700',
  blue: 'bg-blue-100 text-blue-700',
  orange: 'bg-orange-100 text-orange-700',
} as const;

export default async function DemoFeatures() {
  const locale = await getRequestLocale();
  const t = (key: string) => translate(locale, key);
  const features = [
    { icon: BookOpen, title: t('demo.managementTitle'), description: t('demo.managementText'), color: 'beige' as const },
    { icon: ClipboardList, title: t('demo.assignmentsTitle'), description: t('demo.assignmentsText'), color: 'green' as const },
    { icon: BarChart3, title: t('demo.progressTitle'), description: t('demo.progressText'), color: 'blue' as const },
    { icon: MessageSquare, title: t('demo.communicationTitle'), description: t('demo.communicationText'), color: 'orange' as const },
  ];
  return (
    <section id="features" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 text-center mb-14">
          {t('demo.discoverTitle')}
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature) => (
            <div key={feature.title} className="text-center">
              <div
                className={`mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full ring-1 ring-black/5 ${iconColorStyles[feature.color]}`}
              >
                <feature.icon className="h-6 w-6" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-3">
                {feature.title}
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
