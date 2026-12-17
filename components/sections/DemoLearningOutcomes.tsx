import Link from 'next/link';
import { Brain, Blocks, Route, Eye } from 'lucide-react';
import { Button } from '@/components/ui/button';

const learningOutcomes = [
  {
    icon: Brain,
    title: 'Think like a programmer',
    description:
      'Programming is more than code. Learn a new way to think through problems and find clear solutions.',
    color: 'green' as const,
  },
  {
    icon: Blocks,
    title: 'Build real things',
    description:
      'Want to make a game, build an app, or create a website? Learn the skills one step at a time.',
    color: 'orange' as const,
  },
  {
    icon: Route,
    title: 'From first lesson to first project',
    description:
      'Follow a clear path. Lessons unlock in order as you complete them, so you always know what comes next.',
    color: 'green' as const,
  },
  {
    icon: Eye,
    title: 'Try before you buy',
    description:
      'Explore free preview lessons inside paid courses before you decide to subscribe.',
    color: 'orange' as const,
  },
];

export default function DemoLearningOutcomes() {
  return (
    <section className="py-20 bg-white" aria-labelledby="demo-learning-heading">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2
          id="demo-learning-heading"
          className="text-2xl sm:text-3xl font-bold text-gray-900 text-center mb-14"
        >
          What you will learn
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
          Built for learners across the Arab world—not just Egypt.
        </p>

        <div className="mt-8 flex flex-col sm:flex-row justify-center gap-4">
          <Button asChild size="lg">
            <Link href="/courses">Browse courses</Link>
          </Button>
          <Button asChild size="lg" variant="outline">
            <Link href="/tracks">Explore tracks</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
