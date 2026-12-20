import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, BookOpen, Clock3, Play } from 'lucide-react';
import Navbar from '@/components/sections/Navbar';
import Footer from '@/components/sections/Footer';
import OperationalState from '@/components/shared/OperationalState';
import CourseCover from '@/components/shared/CourseCover';
import CourseLessonPreviews from '@/components/student/CourseLessonPreviews';
import EnrollmentRequestButton from '@/components/student/EnrollmentRequestButton';
import { CourseStatusBadge } from '@/components/shared/CourseCard';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { getPublicCourseDetails } from '@/lib/catalog/service';
import { getSupabaseServiceConfig } from '@/lib/auth/service-role';
import { getCoursePreviews } from '@/lib/learning/service';
import { getSupabaseProfile, getSupabaseServerClient } from '@/lib/auth/server';
import { dashboardForRole } from '@/lib/auth/service';
import { getRequestLocale } from '@/lib/i18n/server';
import { translate } from '@/lib/i18n/messages';

function lessonDuration(seconds: number, t: (key: string, values?: Record<string, string | number>) => string) {
  const minutes = Math.round(seconds / 60);
  const hours = Math.floor(minutes / 60);
  const remainingMinutes = minutes % 60;
  if (hours === 0) return `${minutes} ${t('courseDetail.minutes')}`;
  return remainingMinutes === 0
    ? `${hours} ${t('courseDetail.hours')}`
    : t('courseDetail.hoursMinutes', { hours, minutes: remainingMinutes });
}

export default async function PublicCourseDetailPage({ params }: { params: Promise<{ courseId: string }> }) {
  const locale = await getRequestLocale();
  const t = (key: string, values?: Record<string, string | number>) => translate(locale, key, values);
  const localize = (path: string) => `/${locale}${path}`;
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
            <OperationalState kind="error" title={t('courseDetail.unavailableTitle')} message={t('courseDetail.unavailableMessage')} />
          </section>
        </main>
        <Footer />
      </>
    );
  }
  if (!course) notFound();
  const [previews, profile] = await Promise.all([
    getSupabaseServiceConfig() ? getCoursePreviews(course.id) : [],
    getSupabaseProfile(),
  ]);
  const supabase = profile?.role === 'student' ? await getSupabaseServerClient() : null;
  const enrollment = supabase && profile ? await supabase.from('enrollments').select('status')
    .eq('student_id', profile.id).eq('course_id', course.id).neq('status', 'rejected').maybeSingle() : null;
  const status = enrollment?.data?.status;
  const coursePath = localize(`/courses/${course.slug}`);
  const signInHref = localize(`/student/signin?next=${encodeURIComponent(coursePath)}`);
  const previewIds = new Set(previews.map(({ id }) => id));
  const lessons = course.lessons?.map((lesson) => ({
    id: lesson.id,
    title: lesson.title,
    isPreview: lesson.isPreview,
    playable: lesson.isPreview && previewIds.has(lesson.id),
    duration: lesson.durationSeconds === null ? null : lessonDuration(lesson.durationSeconds, t),
  })) ?? previews.map((lesson) => ({ ...lesson, isPreview: true, playable: true, duration: null }));
  const overview = course.description ? (
    <section aria-labelledby="course-overview">
      <h2 id="course-overview" className="text-xl font-semibold text-secondary">{t('courseDetail.overview')}</h2>
      <p className="mt-3 whitespace-pre-line text-sm leading-7 text-muted-foreground sm:text-base" dir="auto">{course.description}</p>
    </section>
  ) : null;

  return (
    <>
      <Navbar dashboardHref={profile ? dashboardForRole(profile.role) : undefined} />
      <main className="min-h-screen bg-background px-4 pb-20 pt-28 text-foreground sm:px-6">
        <article className="mx-auto max-w-6xl">
          <Link href={localize('/courses')} className="inline-flex items-center gap-2 rounded-sm text-sm font-semibold text-primary-strong hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />{t('courseDetail.allCourses')}
          </Link>

          <header className="mt-6 grid min-w-0 items-center gap-7 lg:grid-cols-[minmax(0,1.05fr)_minmax(19rem,0.95fr)] lg:gap-10">
            <CourseCover coverUrl={course.coverImageUrl} title={course.title} className="aspect-[16/10] rounded-xl" />
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-3">
                {course.category ? <p className="text-sm font-semibold uppercase tracking-wide text-primary-strong" dir="auto">{course.category}</p> : null}
                <CourseStatusBadge status={course.status} />
              </div>
              <h1 className="mt-4 break-words text-3xl font-bold tracking-tight text-secondary sm:text-4xl" dir="auto">{course.title}</h1>
              <div id="course-enrollment" className="mt-6 scroll-mt-24 space-y-3 rounded-lg border border-brand-orange/20 bg-beige/35 p-4 sm:p-5">
                <p className="text-sm leading-6 text-foreground">
                  {enrollment?.error ? t('booking.error') : t(status ? `booking.${status}` : profile && profile.role !== 'student' ? 'booking.studentRequired' : 'booking.intro')}
                </p>
                <div>
                  {status === 'active' ? (
                    <Button asChild>
                      <Link href={localize(`/student/learning/${course.id}`)}>{t('dashboard.continueLearning')}</Link>
                    </Button>
                  ) : status ? (
                    <Button asChild variant="outline"><Link href={localize('/student/requests')}>{t('booking.title')}</Link></Button>
                  ) : !profile && !enrollment?.error ? (
                    <Button asChild><Link href={signInHref}>{t('booking.signIn')}</Link></Button>
                  ) : enrollment && !enrollment.error ? (
                    <EnrollmentRequestButton courseId={course.id} />
                  ) : null}
                </div>
                {lessons.some(({ playable }) => playable) && (
                  <Button asChild variant="outline" className="w-full gap-2 border-primary/25 text-primary-strong hover:bg-primary/10 hover:text-primary-strong sm:w-auto">
                    <a href="#free-preview"><Play className="size-4" aria-hidden="true" />{t('learningPilot.watchFreePreview')}</a>
                  </Button>
                )}
              </div>
            </div>
          </header>

          <div className="mt-10 grid min-w-0 gap-8 lg:grid-cols-[minmax(0,1fr)_18rem] lg:items-start">
            <div className="min-w-0 space-y-8">
              {lessons.length > 0 ? (
                <CourseLessonPreviews lessons={lessons}>{overview}</CourseLessonPreviews>
              ) : (
                <>
                  {overview}
                  <section aria-labelledby="course-lessons">
                    <p className="text-xs font-semibold uppercase tracking-wide text-brand-orange-strong">{t('courseDetail.sequence')}</p>
                    <h2 id="course-lessons" className="mt-1 text-xl font-semibold text-secondary">{t('courseDetail.lessons')}</h2>
                    <p className="mt-4 rounded-xl border border-dashed border-border bg-card p-5 text-sm text-muted-foreground">
                      {t(course.lessons === null ? 'courseDetail.lessonsUnavailable' : 'courseDetail.noLessons')}
                    </p>
                  </section>
                </>
              )}

              {course.tracks.length > 0 ? (
                <section aria-labelledby="course-tracks">
                  <h2 id="course-tracks" className="text-xl font-semibold text-secondary">{t('courseDetail.includedTracks')}</h2>
                  <ul className="mt-3 flex flex-wrap gap-3">
                    {course.tracks.map((track) => (
                      <li key={track.id}>
                        <Link href={localize(`/tracks/${track.slug}`)} className="inline-flex rounded-full border border-border bg-card px-3 py-2 text-sm font-medium text-primary-strong hover:border-primary/30 hover:bg-primary/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring" dir="auto">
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
                <h2 className="text-lg font-semibold text-secondary">{t('courseDetail.details')}</h2>
                <dl className="mt-4 divide-y divide-border">
                  <div className="flex items-start justify-between gap-4 py-3">
                    <dt className="text-sm text-muted-foreground">{t('courseDetail.status')}</dt>
                    <dd><CourseStatusBadge status={course.status} /></dd>
                  </div>
                  <div className="flex items-start justify-between gap-4 py-3">
                    <dt className="text-sm text-muted-foreground">{t('courseDetail.price')}</dt>
                    <dd className="text-right text-sm font-semibold text-secondary">
                      {course.priceEgp === null ? t('courseDetail.notSet') : `${course.priceEgp.toLocaleString('en-EG')} ${t('common.egp')}`}
                    </dd>
                  </div>
                  {course.estimatedWeeks !== null ? (
                    <div className="flex items-start justify-between gap-4 py-3">
                      <dt className="inline-flex items-center gap-2 text-sm text-muted-foreground"><Clock3 className="h-4 w-4" aria-hidden="true" />{t('courseDetail.duration')}</dt>
                      <dd className="text-sm font-medium text-foreground">{course.estimatedWeeks} {course.estimatedWeeks === 1 ? t('common.week') : t('common.weeks')}</dd>
                    </div>
                  ) : null}
                  {course.lessons !== null ? (
                    <div className="flex items-start justify-between gap-4 py-3">
                      <dt className="inline-flex items-center gap-2 text-sm text-muted-foreground"><BookOpen className="h-4 w-4" aria-hidden="true" />{t('courseDetail.lessons')}</dt>
                      <dd className="text-sm font-medium text-foreground">{course.lessons.length}</dd>
                    </div>
                  ) : null}
                </dl>
                {(!profile || profile.role === 'student') && !enrollment?.error && (
                  <Button asChild className="mt-4 w-full">
                    <Link href={status === 'active' ? localize(`/student/learning/${course.id}`) : status ? localize('/student/requests') : '#course-enrollment'}>
                      {t(status === 'active' ? 'dashboard.continueLearning' : status ? 'booking.title' : 'booking.request')}
                    </Link>
                  </Button>
                )}
              </CardContent>
            </Card>
          </div>
        </article>
      </main>
      <Footer />
    </>
  );
}
