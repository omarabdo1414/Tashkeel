import { BookOpen, ClipboardList, BarChart3, MessageSquare } from 'lucide-react';

const features = [
  {
    icon: BookOpen,
    title: 'Easy Course Management',
    description:
      'Browse, enroll, and track all your courses from a single intuitive dashboard.',
    color: 'green' as const,
  },
  {
    icon: ClipboardList,
    title: 'Interactive Assignments',
    description:
      'Submit work, receive feedback, and stay on top of deadlines with smart reminders.',
    color: 'orange' as const,
  },
  {
    icon: BarChart3,
    title: 'Real-time Progress Tracking',
    description:
      'Visualize your learning journey with detailed progress bars and performance insights.',
    color: 'green' as const,
  },
  {
    icon: MessageSquare,
    title: 'Seamless Communication',
    description:
      'Connect with instructors and classmates through built-in messaging and notifications.',
    color: 'orange' as const,
  },
];

export default function DemoFeatures() {
  return (
    <section id="features" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 text-center mb-14">
          What you&apos;ll discover in the demo
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature) => (
            <div key={feature.title} className="text-center">
              <div
                className={`w-14 h-14 mx-auto mb-5 rounded-full flex items-center justify-center ${
                  feature.color === 'green'
                    ? 'bg-green-100 text-green-600'
                    : 'bg-orange-100 text-orange-600'
                }`}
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
