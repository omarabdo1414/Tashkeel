import { getRequestLocale } from '@/lib/i18n/server';
import { translate } from '@/lib/i18n/messages';
import StudentShell from '@/components/student/StudentShell';
import StudentDashboardCourses from '@/components/student/StudentDashboardCourses';
import OperationalState from '@/components/shared/OperationalState';
import { getSupabaseProfile } from '@/lib/auth/server';
import { dashboardService } from '@/lib/dashboard/service';

export default async function StudentLearningPage() {
  const locale = await getRequestLocale();
  let profile: Awaited<ReturnType<typeof getSupabaseProfile>> = null;
  let courses = null;
  try {
    [profile, courses] = await Promise.all([getSupabaseProfile(), dashboardService.getStudentCourses()]);
  } catch {
    return <OperationalState kind="error" title={translate(locale, 'learner.unavailable')} message={translate(locale, 'learningPilot.loadError')} />;
  }
  const displayName = profile?.displayName || profile?.email || '';
  return (
    <StudentShell displayName={displayName} roleLabel={translate(locale, profile?.role === 'admin' ? 'dashboard.admin' : 'dashboard.studentRole')}>
      <StudentDashboardCourses displayName={displayName} courses={courses} />
    </StudentShell>
  );
}
