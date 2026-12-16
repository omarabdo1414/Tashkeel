import StudentShell from '@/components/student/StudentShell';
import StudentDashboardCourses from '@/components/student/StudentDashboardCourses';
import OperationalState from '@/components/shared/OperationalState';
import { getSupabaseProfile } from '@/lib/auth/server';
import { dashboardService } from '@/lib/dashboard/service';

export default async function StudentLearningPage() {
  let profile: Awaited<ReturnType<typeof getSupabaseProfile>> = null;
  let courses = null;
  try {
    [profile, courses] = await Promise.all([getSupabaseProfile(), dashboardService.getStudentCourses()]);
  } catch {
    return <OperationalState kind="error" title="Learning data unavailable" message="Could not load active enrollments from Supabase." />;
  }
  const displayName = profile?.displayName || profile?.email || '';
  return (
    <StudentShell displayName={displayName} roleLabel={profile?.role === 'admin' ? 'Administrator' : 'Student'}>
      <StudentDashboardCourses displayName={displayName} courses={courses} />
    </StudentShell>
  );
}
