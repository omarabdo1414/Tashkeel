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
    <StudentShell displayName={profile?.displayName} roleLabel={translate(locale, profile?.role === 'admin' ? 'dashboard.admin' : 'dashboard.studentRole')}>
      <section className="space-y-5">
        {courses ? <CourseCatalogGrid courses={courses} columns={3} /> : (
          <p className="text-destructive" role="alert">{translate(locale, 'coursesPage.unavailableText')}</p>
        )}
      </section>
    </StudentShell>
  );
}
