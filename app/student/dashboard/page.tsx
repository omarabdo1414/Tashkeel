import Link from 'next/link';
import StudentShell from '@/components/student/StudentShell';
import StudentDashboardCourses from '@/components/student/StudentDashboardCourses';
import OperationalState from '@/components/shared/OperationalState';
import { getSupabaseProfile } from '@/lib/auth/server';
import { dashboardService, type StudentCourseSummary } from '@/lib/dashboard/service';
import { getPublicCourses } from '@/lib/catalog/service';
import CourseCatalogGrid from '@/components/shared/CourseCatalogGrid';
import { getRequestLocale } from '@/lib/i18n/server';
import { localizedHref, translate } from '@/lib/i18n/messages';

export default async function StudentDashboardPage() {
  const [catalog, locale] = await Promise.all([getPublicCourses().catch(() => null), getRequestLocale()]);
  let profile: Awaited<ReturnType<typeof getSupabaseProfile>> = null;
  let courses: StudentCourseSummary[] | null = null;
  try {
    [profile, courses] = await Promise.all([
      getSupabaseProfile(),
      dashboardService.getStudentCourses(),
    ]);
  } catch {
    return <OperationalState kind="error" iconSize={24} title={translate(locale, 'learner.unavailable')} message={translate(locale, 'learningPilot.loadError')} />;
  }
  const displayName = profile?.displayName || profile?.email || '';
  const enrolled = new Set(courses.map(({ id }) => id));
  const discover = catalog?.filter(({ id }) => !enrolled.has(id));
  return (
    <StudentShell displayName={displayName} roleLabel={translate(locale, profile?.role === 'admin' ? 'dashboard.admin' : 'dashboard.studentRole')}>
      <StudentDashboardCourses displayName={displayName} courses={courses} overview />
      {discover && discover.length > 0 && (
        <section className="mt-7 space-y-4" aria-labelledby="student-discover">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 id="student-discover" className="text-xl font-semibold text-secondary">{translate(locale, 'dashboard.browseCourses')}</h2>
            <Link className="text-sm font-medium text-primary hover:underline" href={localizedHref(locale, '/student/explore')}>{translate(locale, 'learner.allCourses')}</Link>
          </div>
          <CourseCatalogGrid courses={discover.slice(0, 3)} columns={3} coverFallbackIconSize={24} />
        </section>
      )}
    </StudentShell>
  );
}
