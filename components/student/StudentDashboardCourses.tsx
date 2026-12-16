import Link from 'next/link';
import { BookOpen, Play } from 'lucide-react';
import OperationalState from '@/components/shared/OperationalState';
import { Button } from '@/components/ui/button';
import CourseCover from '@/components/shared/CourseCover';
import type { StudentCourseSummary } from '@/lib/dashboard/service';

export default function StudentDashboardCourses({
  displayName,
  courses,
}: {
  displayName: string;
  courses: StudentCourseSummary[];
}) {
  if (courses.length === 0) {
    return (
      <div className="space-y-6">
        <header>
          <h1 className="text-2xl font-semibold tracking-tight">Welcome, {displayName}</h1>
          <p className="mt-1 text-sm text-muted-foreground">Your learning activity will appear here after enrollment.</p>
        </header>
        <OperationalState
          kind="empty"
          title="No active enrollments"
          description="You do not have any active course enrollments yet."
          action={<Button asChild><Link href="/courses">Browse courses</Link></Button>}
        />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-2xl font-semibold tracking-tight">Welcome, {displayName}</h1>
        <p className="mt-1 text-sm text-muted-foreground">Your active courses and lesson progress.</p>
      </header>
      <section className="grid gap-4 lg:grid-cols-2" aria-label="My active courses">
        {courses.map((course) => {
          const percentage = course.totalLessons === null || course.totalLessons === 0
            ? null
            : Math.round((course.completedLessons / course.totalLessons) * 100);
          return (
            <article key={course.id} className="min-w-0 overflow-hidden rounded-xl border bg-card shadow-sm">
              <CourseCover coverUrl={course.coverImageUrl} title={course.title} />
              <div className="p-5">
                <div className="flex min-w-0 items-start gap-3">
                  <BookOpen className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
                  <div className="min-w-0 flex-1">
                  <h2 className="font-semibold">{course.title}</h2>
                  <p className="mt-1 text-sm capitalize text-muted-foreground">{course.status.replace('_', ' ')}</p>
                  </div>
                </div>
              {percentage === null ? (
                <p className="mt-5 text-sm text-muted-foreground">
                  {course.totalLessons === null ? `${course.completedLessons} lessons complete. Lesson totals are currently unavailable.` : 'No lessons are available yet.'}
                </p>
              ) : (
                <>
                  <p className="mt-5 text-sm text-muted-foreground">
                    {course.completedLessons} of {course.totalLessons} lessons complete · {percentage}%
                  </p>
                  <div className="mt-2 h-2 overflow-hidden rounded-full bg-muted" role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={percentage} aria-label={`${course.title} progress`}>
                    <div className="h-full rounded-full bg-primary" style={{ width: `${percentage}%` }} />
                  </div>
                </>
              )}
              {course.nextLesson ? (
                <Button asChild className="mt-5">
                  <Link href={`/student/learning/${course.id}/lessons/${course.nextLesson.id}`}>
                    <Play className="mr-2 h-4 w-4" aria-hidden="true" />
                    Continue: {course.nextLesson.title}
                  </Link>
                </Button>
              ) : null}
              </div>
            </article>
          );
        })}
      </section>
    </div>
  );
}
