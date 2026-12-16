import Link from 'next/link';
import CourseCatalogGrid from '@/components/shared/CourseCatalogGrid';
import { Button } from '@/components/ui/button';
import type { PublicCourse } from '@/lib/catalog/service';

export default function Courses({ courses }: { courses: PublicCourse[] | null }) {
  const visibleCourses = courses?.slice(0, 6) ?? [];

  return (
    <section id="courses" className="bg-white py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-16 text-center">
          <h2 className="mb-4 text-3xl font-bold text-gray-900 sm:text-4xl lg:text-5xl">
            Courses
          </h2>
          <p className="mx-auto max-w-3xl text-xl text-gray-600">
            Courses are listed from the live catalog. Availability and pricing are shown only when configured.
          </p>
        </div>

        <div className="mb-12">
          {courses ? <CourseCatalogGrid courses={visibleCourses} columns={3} /> : (
            <p className="rounded-lg border border-dashed border-slate-300 p-8 text-center text-sm text-slate-600">Courses are temporarily unavailable.</p>
          )}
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
