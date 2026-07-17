import { Button } from '@/components/ui/button';
import { GraduationCap, BookOpen } from 'lucide-react';
import Link from 'next/link';

export default function DemoCTA() {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-r from-green-50 via-green-50/80 to-orange-50 rounded-3xl p-8 sm:p-10 lg:p-12 border border-green-100">
          <div className="flex flex-col lg:flex-row items-center gap-8 lg:gap-12">
            {/* Illustration */}
            <div className="relative shrink-0 hidden sm:flex items-end justify-center w-40 h-32">
              <div className="absolute bottom-0 flex gap-1">
                <div className="w-8 h-12 bg-orange-400 rounded-sm" />
                <div className="w-8 h-14 bg-green-500 rounded-sm" />
                <div className="w-8 h-10 bg-orange-300 rounded-sm" />
              </div>
              <GraduationCap className="absolute -top-2 left-1/2 -translate-x-1/2 h-16 w-16 text-green-600" />
              <BookOpen className="absolute bottom-0 right-0 h-8 w-8 text-orange-500" />
              <div className="absolute -bottom-1 right-4 flex flex-col items-center">
                <div className="w-5 h-5 bg-green-500 rounded-full" />
                <div className="w-6 h-5 bg-orange-700 rounded-b-full" />
              </div>
            </div>

            {/* Content */}
            <div className="flex-1 text-center lg:text-left">
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-3">
                Ready to get started?
              </h2>
              <p className="text-gray-600 mb-0 max-w-md mx-auto lg:mx-0">
                Join thousands of students and instructors already learning and teaching on Tashkeel.
              </p>
            </div>

            {/* CTA */}
            <div className="shrink-0 text-center">
              <Link href="/signup">
                <Button
                  size="lg"
                  className="bg-green-600 hover:bg-green-700 text-white px-8 py-4 text-lg font-semibold rounded-full shadow-lg whitespace-nowrap"
                >
                  Create Free Account
                </Button>
              </Link>
              <p className="text-sm text-gray-500 mt-3">No credit card required</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
