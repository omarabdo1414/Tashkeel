import Link from 'next/link';
import { Play } from 'lucide-react';
import OperationalState from '@/components/shared/OperationalState';
import CourseCard from '@/components/shared/CourseCard';
import { Button } from '@/components/ui/button';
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
          <h1 className="text-2xl font-semibold tracking-tight text-secondary">Welcome, {displayName}</h1>
          <p className="mt-1 text-sm text-muted-foreground">Your learning activity will appear here after enrollment.</p>
        </header>
        <OperationalState
          kind="empty"
          title="No active enrollments"
          description="You do not have any active course enrollments yet."
          action={<Button asChild className="bg-primary-strong hover:bg-primary-strong/90"><Link href="/courses">Browse courses</Link></Button>}
        />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-2xl font-semibold tracking-tight text-secondary">Welcome, {displayName}</h1>
        <p className="mt-1 text-sm text-muted-foreground">Your active courses and lesson progress.</p>
      </header>
      <section className="grid min-w-0 items-stretch gap-5 sm:grid-cols-2 2xl:grid-cols-3" aria-label="My active courses">
        {courses.map((course) => {
          const percentage = course.totalLessons === null || course.totalLessons === 0
            ? null
            : Math.round((course.completedLessons / course.totalLessons) * 100);
          const progress = percentage === null ? (
            <p className="text-sm leading-6 text-muted-foreground">
              {course.totalLessons === null
                ? `${course.completedLessons} lessons complete. Lesson totals are currently unavailable.`
                : 'No lessons are available yet.'}
            </p>
          ) : (
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 text-sm text-muted-foreground">
                <span>{course.completedLessons} of {course.totalLessons} lessons complete</span>
                <span className="font-semibold text-secondary">{percentage}%</span>
              </div>
              <div className="mt-2 h-2 overflow-hidden rounded-full bg-muted" role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={percentage} aria-label={`${course.title} progress`}>
                <div className="h-full rounded-full bg-primary" style={{ width: `${percentage}%` }} />
              </div>
              {course.nextLesson ? <p className="mt-3 text-sm text-muted-foreground">Next lesson: <span className="font-medium text-foreground" dir="auto">{course.nextLesson.title}</span></p> : null}
            </div>
          );

          const actionHref = course.nextLesson
            ? `/student/learning/${course.id}/lessons/${course.nextLesson.id}`
            : `/student/learning/${course.id}`;

          return (
            <CourseCard
              key={course.id}
              course={{
                ...course,
                lessonCount: course.totalLessons,
              }}
              footer={(
                <Button asChild className="w-full bg-primary-strong hover:bg-primary-strong/90">
                  <Link href={actionHref}>
                    {course.nextLesson ? <><Play className="me-2 h-4 w-4" aria-hidden="true" />Continue learning</> : 'View course progress'}
                  </Link>
                </Button>
              )}
            >
              {progress}
            </CourseCard>
          );
        })}
      </section>
    </div>
  );
}
