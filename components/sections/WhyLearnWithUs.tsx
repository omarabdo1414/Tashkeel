import { Card, CardContent } from '@/components/ui/card';
import { Users, Code, Target, Clock } from 'lucide-react';

const features = [
  {
    icon: Users,
    title: 'Expert Instructors',
    description: 'Learn from industry professionals with years of real-world experience at top tech companies.',
    color: 'green',
  },
  {
    icon: Code,
    title: 'Project-Based Learning',
    description: 'Build real-world applications and create a portfolio that showcases your skills to employers.',
    color: 'orange',
  },
  {
    icon: Target,
    title: 'Career Focused',
    description: 'Our curriculum is designed to prepare you for high-demand tech jobs and career advancement.',
    color: 'green',
  },
  {
    icon: Clock,
    title: 'Flexible Access',
    description: 'Learn at your own pace with lifetime access to course materials and regular content updates.',
    color: 'orange',
  },
];

export default function WhyLearnWithUs() {
  return (
    <section id="about" className="py-20 bg-green-50/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Why Learn With Us?
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            We&apos;re committed to providing the best learning experience with proven methods and expert guidance.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <Card
              key={index}
              className="group hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 border-0 shadow-lg bg-white"
            >
              <CardContent className="p-8 text-center">
                <div className={`w-16 h-16 mx-auto mb-6 bg-gradient-to-br ${
                  feature.color === 'green' 
                    ? 'from-green-500 to-green-600' 
                    : 'from-orange-500 to-orange-600'
                } rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300 pulse-glow`}>
                  <feature.icon className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">
                  {feature.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {feature.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}