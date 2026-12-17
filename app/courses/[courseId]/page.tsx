import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, BookOpen, Clock3 } from 'lucide-react';
import Navbar from '@/components/sections/Navbar';
import Footer from '@/components/sections/Footer';
import OperationalState from '@/components/shared/OperationalState';
import CourseCover from '@/components/shared/CourseCover';
import { CourseStatusBadge } from '@/components/shared/CourseCard';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { getPublicCourseDetails } from '@/lib/catalog/service';

function lessonDuration(seconds: number) {
  const minutes = Math.round(seconds / 60);
  const hours = Math.floor(minutes / 60);
  const remainingMinutes = minutes % 60;
  if (hours === 0) return `${minutes} min`;
  return remainingMinutes === 0 ? `${hours} hr` : `${hours} hr ${remainingMinutes} min`;
}

export default async function PublicCourseDetailPage({ params }: { params: Promise<{ courseId: string }> }) {
  const { courseId: slug } = await params;
  let course;
  try {
    course = await getPublicCourseDetails(slug);
  } catch {
    course = undefined;
  }
  if (course === undefined) {
    return (
      <>
        <Navbar />
        <main className="min-h-screen bg-background px-4 pb-20 pt-28">
          <section className="mx-auto max-w-6xl">
            <OperationalState kind="error" title="Course details unavailable" message="Could not load this course from Supabase." />
          </section>
        </main>
        <Footer />
      </>
    );
  }
  if (!course) notFound();

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-background px-4 pb-20 pt-28 text-foreground sm:px-6">
        <article className="mx-auto max-w-6xl">
          <Link href="/courses" className="inline-flex items-center gap-2 rounded-sm text-sm font-semibold text-primary-strong hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />All courses
          </Link>

          <header className="mt-6 grid min-w-0 items-center gap-7 lg:grid-cols-[minmax(0,1.05fr)_minmax(19rem,0.95fr)] lg:gap-10">
            <CourseCover coverUrl={course.coverImageUrl} title={course.title} className="aspect-[16/10] rounded-xl" />
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-3">
                {course.category ? <p className="text-sm font-semibold uppercase tracking-wide text-primary-strong" dir="auto">{course.category}</p> : null}
                <CourseStatusBadge status={course.status} />
              </div>
              <h1 className="mt-4 break-words text-3xl font-bold tracking-tight text-secondary sm:text-4xl" dir="auto">{course.title}</h1>
              <div className="mt-6 rounded-xl border border-brand-orange/20 bg-brand-orange/5 p-4 sm:p-5">
                <p className="text-sm leading-6 text-foreground">
                  {course.status === 'coming_soon'
                    ? 'This course is coming soon. Enrollment details are not available yet.'
                    : 'Course enrollment requests are not available yet.'}
                </p>
                <Button asChild variant="outline" className="mt-4">
                  <Link href="/courses">Browse all courses</Link>
                </Button>
              </div>
            </div>
          </header>

          <div className="mt-10 grid min-w-0 gap-8 lg:grid-cols-[minmax(0,1fr)_18rem] lg:items-start">
            <div className="min-w-0 space-y-8">
              {course.description ? (
                <section aria-labelledby="course-overview">
                  <h2 id="course-overview" className="text-xl font-semibold text-secondary">Overview</h2>
                  <p className="mt-3 whitespace-pre-line text-sm leading-7 text-muted-foreground sm:text-base" dir="auto">{course.description}</p>
                </section>
              ) : null}

              <section aria-labelledby="course-lessons">
                <div className="flex items-end justify-between gap-4">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wide text-brand-orange-strong">Course sequence</p>
                    <h2 id="course-lessons" className="mt-1 text-xl font-semibold text-secondary">Lessons</h2>
                  </div>
                  {course.lessons ? <p className="text-sm text-muted-foreground">{course.lessons.length} total</p> : null}
                </div>
                {course.lessons === null ? (
                  <p className="mt-4 rounded-xl border border-dashed border-border bg-card p-5 text-sm text-muted-foreground">
                    Lesson details are unavailable right now.
                  </p>
                ) : course.lessons.length === 0 ? (
                  <p className="mt-4 rounded-xl border border-dashed border-border bg-card p-5 text-sm text-muted-foreground">
                    No lessons have been added to this course yet.
                  </p>
                ) : (
                  <ol className="mt-4 divide-y divide-border overflow-hidden rounded-xl border border-border bg-card">
                    {course.lessons.map((lesson, index) => (
                      <li key={lesson.id} className="flex min-w-0 flex-wrap items-center justify-between gap-3 px-4 py-4 sm:px-5">
                        <div className="flex min-w-0 items-start gap-3">
                          <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-primary/10 text-xs font-semibold text-primary" aria-hidden="true">{index + 1}</span>
                          <span className="min-w-0 pt-1 text-sm font-medium text-foreground" dir="auto">{lesson.title}</span>
                        </div>
                        <div className="flex shrink-0 flex-wrap items-center gap-2">
                          {lesson.durationSeconds !== null ? <span className="text-xs text-muted-foreground">{lessonDuration(lesson.durationSeconds)}</span> : null}
                          {lesson.isPreview ? <span className="rounded-full bg-primary/10 px-2.5 py-1 text-xs font-semibold text-primary">Free preview</span> : null}
                        </div>
                      </li>
                    ))}
                  </ol>
                )}
              </section>

              {course.tracks.length > 0 ? (
                <section aria-labelledby="course-tracks">
                  <h2 id="course-tracks" className="text-xl font-semibold text-secondary">Included in tracks</h2>
                  <ul className="mt-3 flex flex-wrap gap-3">
                    {course.tracks.map((track) => (
                      <li key={track.id}>
                        <Link href={`/tracks/${track.slug}`} className="inline-flex rounded-full border border-border bg-card px-3 py-2 text-sm font-medium text-primary-strong hover:border-primary/30 hover:bg-primary/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring" dir="auto">
                          {track.title}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </section>
              ) : null}
            </div>

            <Card className="min-w-0 rounded-xl border-border bg-card lg:sticky lg:top-24">
              <CardContent className="p-5">
                <h2 className="text-lg font-semibold text-secondary">Course details</h2>
                <dl className="mt-4 divide-y divide-border">
                  <div className="flex items-start justify-between gap-4 py-3">
                    <dt className="text-sm text-muted-foreground">Status</dt>
                    <dd><CourseStatusBadge status={course.status} /></dd>
                  </div>
                  <div className="flex items-start justify-between gap-4 py-3">
                    <dt className="text-sm text-muted-foreground">Price</dt>
                    <dd className="text-right text-sm font-semibold text-secondary">
                      {course.priceEgp === null ? 'Not set' : `${course.priceEgp.toLocaleString('en-EG')} EGP`}
                    </dd>
                  </div>
                  {course.estimatedWeeks !== null ? (
                    <div className="flex items-start justify-between gap-4 py-3">
                      <dt className="inline-flex items-center gap-2 text-sm text-muted-foreground"><Clock3 className="h-4 w-4" aria-hidden="true" />Duration</dt>
                      <dd className="text-sm font-medium text-foreground">{course.estimatedWeeks} weeks</dd>
                    </div>
                  ) : null}
                  {course.lessons !== null ? (
                    <div className="flex items-start justify-between gap-4 py-3">
                      <dt className="inline-flex items-center gap-2 text-sm text-muted-foreground"><BookOpen className="h-4 w-4" aria-hidden="true" />Lessons</dt>
                      <dd className="text-sm font-medium text-foreground">{course.lessons.length}</dd>
                    </div>
                  ) : null}
                </dl>
              </CardContent>
            </Card>
          </div>
        </article>
      </main>
      <Footer />
    </>
  );
}
