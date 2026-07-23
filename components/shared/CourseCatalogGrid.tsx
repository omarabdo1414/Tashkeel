import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, CalendarDays, Clock3, Folder } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';
import { courseCatalog } from '@/lib/courseCatalog';
import { cn } from '@/lib/utils';

export default function CourseCatalogGrid({
  courses = courseCatalog,
  actionHref = (courseId) => `/courses/${courseId}`,
  columns = 4,
}: {
  courses?: typeof courseCatalog;
  actionHref?: (courseId: number) => string;
  columns?: 3 | 4;
}) {
  return (
    <div
      className={cn(
        'grid grid-cols-1 gap-5 sm:grid-cols-2',
        columns === 3 ? 'lg:grid-cols-3' : 'lg:grid-cols-4'
      )}
    >
      {courses.map((course) => (
        <Card
          key={course.id}
          className="group relative flex min-w-0 flex-col overflow-hidden rounded-lg border border-slate-200/80 bg-white shadow-[0_5px_18px_rgba(15,23,42,0.06)] transition duration-200 hover:-translate-y-0.5 hover:shadow-[0_10px_26px_rgba(15,23,42,0.1)]"
        >

          <CardHeader className="p-2 pb-0">
            <div className="relative aspect-[2.65/1] min-h-[140px] overflow-hidden rounded-md bg-slate-100">
              <Image
                src={course.image}
                alt={course.title}
                width={800}
                height={320}
                className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
              />
            </div>
          </CardHeader>

          <CardContent className="flex flex-1 flex-col p-4 pb-3">
            <h2 className="line-clamp-2 text-lg font-bold leading-6 text-slate-950">
              {course.title}
            </h2>
            <p className="mt-1.5 line-clamp-2 min-h-10 text-sm leading-5 text-slate-600">
              {course.description}
            </p>

            <div className="mt-5 grid grid-cols-3 gap-2 text-xs font-medium text-slate-600">
              <span className="flex min-w-0 items-center gap-2 capitalize">
                <CalendarDays className="h-4 w-4 shrink-0 text-slate-700" />
                <span className="truncate">{course.duration}</span>
              </span>
              <span className="flex min-w-0 items-center gap-2">
                <Clock3 className="h-4 w-4 shrink-0 text-slate-700" />
                <span className="truncate">{course.hours} Hours</span>
              </span>
              <span className="flex min-w-0 items-center gap-2">
                <Folder className="h-4 w-4 shrink-0 text-slate-700" />
                <span className="truncate">{course.projects} Projects</span>
              </span>
            </div>
          </CardContent>

          <CardFooter className="flex items-center justify-between gap-4 p-4 pt-0">
            <span className="text-xl font-bold text-orange-600">{course.price}</span>
            <Button
              asChild
              size="sm"
              className="h-10 min-w-[138px] bg-emerald-600 px-5 font-semibold text-white shadow-sm hover:bg-emerald-700"
            >
              <Link href={actionHref(course.id)}>
                Start Now
                <ArrowRight className="ml-3 h-4 w-4" />
              </Link>
            </Button>
          </CardFooter>
        </Card>
      ))}
    </div>
  );
}
