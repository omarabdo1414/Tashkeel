import CourseCard from '@/components/shared/CourseCard';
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
      <div className="rounded-xl border border-dashed border-border bg-card px-6 py-14 text-center">
        <h2 className="text-lg font-semibold text-secondary">No courses found</h2>
        <p className="mt-2 text-sm text-muted-foreground">{emptyMessage}</p>
      </div>
    );
  }

  return (
    <div className={`grid min-w-0 grid-cols-1 items-stretch gap-5 sm:grid-cols-2 lg:grid-cols-3 ${columns === 4 ? '2xl:grid-cols-4' : ''}`}>
      {courses.map((course) => (
        <CourseCard
          key={course.id}
          course={course}
          href={`/courses/${course.slug}`}
          actionLabel="View details"
        />
      ))}
    </div>
  );
}
