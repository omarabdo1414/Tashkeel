import Link from 'next/link';
import CourseCatalogGrid from '@/components/shared/CourseCatalogGrid';
import { Button } from '@/components/ui/button';
import { courseCatalog } from '@/lib/courseCatalog';

const COLUMNS = 3;
const INITIAL_ROWS = 2;

export default function Courses() {
  const visibleCount = Math.min(INITIAL_ROWS * COLUMNS, courseCatalog.length);
  const visibleCourses = courseCatalog.slice(0, visibleCount);

  return (
    <section id="courses" className="bg-white py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-16 text-center">
          <h2 className="mb-4 text-3xl font-bold text-gray-900 sm:text-4xl lg:text-5xl">
            Top Courses
          </h2>
          <p className="mx-auto max-w-3xl text-xl text-gray-600">
            Choose from our carefully crafted courses designed to take you from beginner to professional.
          </p>
        </div>

        <div className="mb-12">
          <CourseCatalogGrid courses={visibleCourses} columns={3} />
        </div>

        <div className="text-center">
          <Button
            asChild
            variant="outline"
            size="lg"
            className="rounded-full border-green-600 px-8 text-green-600 hover:bg-green-600 hover:text-white"
          >
            <Link href="/courses">View More Courses</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
