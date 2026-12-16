import Link from 'next/link';
import { ArrowUpRight, BookOpen, Clock3 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';
import type { PublicCourse } from '@/lib/catalog/service';

export default function CourseCatalogGrid({
  courses,
  columns = 4,
  emptyMessage = 'Try a different search or category.',
}: {
  courses: PublicCourse[];
  columns?: 3 | 4;
  emptyMessage?: string;
}) {
  if (courses.length === 0) {
    return (
      <div className="rounded-lg border border-dashed border-slate-300 bg-white px-6 py-14 text-center">
        <h2 className="text-lg font-semibold text-slate-900">No courses found</h2>
        <p className="mt-2 text-sm text-slate-600">{emptyMessage}</p>
      </div>
    );
  }
  return (
    <div className={`grid grid-cols-1 gap-5 sm:grid-cols-2 ${columns === 3 ? 'lg:grid-cols-3' : 'lg:grid-cols-4'}`}>
      {courses.map((course) => (
        <Card key={course.id} className="flex min-w-0 flex-col overflow-hidden border-slate-200 bg-white shadow-sm">
          <CardHeader className="p-0">
            <div className="flex min-h-32 items-end justify-between bg-emerald-50 px-5 py-4">
              <BookOpen className="h-8 w-8 text-emerald-700" aria-hidden="true" />
              <span className="rounded-full border border-emerald-200 bg-white px-3 py-1 text-xs font-semibold capitalize text-emerald-800">
                {course.status.replace('_', ' ')}
              </span>
            </div>
          </CardHeader>
          <CardContent className="flex flex-1 flex-col p-5">
            <p className="text-xs font-semibold uppercase tracking-wide text-emerald-700">{course.category || 'Course'}</p>
            <h2 className="mt-2 line-clamp-2 text-lg font-bold leading-6 text-slate-950">{course.title}</h2>
            <p className="mt-2 line-clamp-3 text-sm leading-6 text-slate-600">{course.description || 'Course details will be added soon.'}</p>
            {course.estimatedWeeks !== null ? (
              <p className="mt-4 flex items-center gap-2 text-xs font-medium text-slate-600">
                <Clock3 className="h-4 w-4" aria-hidden="true" />{course.estimatedWeeks} weeks
              </p>
            ) : null}
          </CardContent>
          <CardFooter className="flex items-center justify-between gap-3 border-t border-slate-100 px-5 py-4">
            <span className="text-sm font-semibold text-slate-800">
              {course.priceEgp === null ? 'Price not set' : `${course.priceEgp.toLocaleString('en-EG')} EGP`}
            </span>
            {course.status === 'published' ? (
              <Button asChild size="sm" className="cursor-pointer">
                <Link href={`/courses/${course.slug}`}>View course <ArrowUpRight className="ml-2 h-4 w-4" aria-hidden="true" /></Link>
              </Button>
            ) : (
              <Button type="button" size="sm" variant="outline" disabled title="Enrollment is not open yet">
                Coming soon
              </Button>
            )}
          </CardFooter>
        </Card>
      ))}
    </div>
  );
}
