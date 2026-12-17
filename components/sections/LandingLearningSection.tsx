import Link from 'next/link';
import { Brain, Blocks, Route, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';

const learningPoints = [
  {
    icon: Brain,
    title: 'Think like a programmer',
    description: 'Learn a new way of thinking and solving problems, not just writing code.',
    color: 'green' as const,
  },
  {
    icon: Blocks,
    title: 'Build what you imagine',
    description:
      'A game, an app, a website. Learn step by step, from your first lesson to a real project of your own.',
    color: 'orange' as const,
  },
  {
    icon: Route,
    title: 'A clear path, no confusion',
    description:
      'Recorded lessons unlock in order, and free preview lessons let you try before you buy.',
    color: 'green' as const,
  },
];

export default function LandingLearningSection() {
  return (
    <section className="py-20 bg-green-50/50" aria-labelledby="what-you-will-learn-heading">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2
            id="what-you-will-learn-heading"
            className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4"
          >
            What will you learn?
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
                <h3 className="text-xl font-semibold text-gray-900 mb-4">{point.title}</h3>
                <p className="text-gray-600 leading-relaxed">{point.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        <p className="text-xl text-gray-600 text-center mt-12">
          For learners across the Arab world.
        </p>

        <div className="flex justify-center mt-8">
          <Button
            size="lg"
            className="bg-green-600 hover:bg-green-700 text-white px-8 py-4 text-lg font-semibold rounded-full shadow-xl transition-all duration-100"
            asChild
          >
            <Link href="/courses">
              Start learning
              <ChevronRight className="ml-2 h-5 w-5" aria-hidden="true" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
