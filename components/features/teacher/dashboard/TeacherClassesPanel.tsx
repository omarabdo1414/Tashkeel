import OperationalState from '@/components/shared/OperationalState';
import CourseCover from '@/components/shared/CourseCover';
import type { TeacherCourseSummary } from '@/lib/dashboard/service';

export default function TeacherClassesPanel({ courses }: { courses: TeacherCourseSummary[] }) {
  if (courses.length === 0) {
    return <OperationalState kind="empty" title="No assigned courses" description="Courses assigned to your instructor profile will appear here." />;
  }

  return (
    <section className="space-y-4" aria-label="My courses">
      <header>
        <h1 className="text-2xl font-semibold tracking-tight">My courses</h1>
        <p className="mt-1 text-sm text-muted-foreground">Courses assigned to your instructor profile.</p>
      </header>
      <div className="grid min-w-0 gap-4 sm:grid-cols-2">
        {courses.map((course) => (
          <article className="min-w-0 overflow-hidden rounded-xl border bg-card shadow-sm" key={course.id}>
            <CourseCover coverUrl={course.coverImageUrl} title={course.title} />
            <div className="p-4 sm:p-5">
              <div className="flex min-w-0 items-start justify-between gap-3">
                <h2 className="min-w-0 break-words font-semibold">{course.title}</h2>
                <span className="shrink-0 rounded-full bg-primary/10 px-2.5 py-1 text-xs capitalize text-primary">
                  {course.status.replace('_', ' ')}
                </span>
              </div>
              <dl className="mt-4 grid grid-cols-2 gap-4 text-sm">
                <div><dt className="text-muted-foreground">Lessons</dt><dd className="mt-1 font-medium">{course.lessonCount}</dd></div>
                <div><dt className="text-muted-foreground">Active students</dt><dd className="mt-1 font-medium">{course.activeStudentCount}</dd></div>
              </dl>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
