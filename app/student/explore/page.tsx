import StudentShell from '@/components/student/StudentShell';
import CourseCatalogGrid from '@/components/shared/CourseCatalogGrid';
import { getSupabaseProfile } from '@/lib/auth/server';
import { getPublicCourses } from '@/lib/catalog/service';
import { getRequestLocale } from '@/lib/i18n/server';
import { translate } from '@/lib/i18n/messages';

export default async function StudentExplorePage() {
  const [profile, courses, locale] = await Promise.all([
    getSupabaseProfile(), getPublicCourses().catch(() => null), getRequestLocale(),
  ]);
  return (
    <StudentShell displayName={profile?.displayName}>
      <section className="space-y-5">
        <h1 className="text-2xl font-semibold text-secondary">{translate(locale, 'dashboard.browseCourses')}</h1>
        {courses ? <CourseCatalogGrid courses={courses} columns={3} /> : (
          <p role="alert">{translate(locale, 'coursesPage.unavailableText')}</p>
        )}
      </section>
    </StudentShell>
  );
}
