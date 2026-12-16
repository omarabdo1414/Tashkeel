import StudentShell from '@/components/student/StudentShell';
import StudentDashboardCourses from '@/components/student/StudentDashboardCourses';
import OperationalState from '@/components/shared/OperationalState';
import { getSupabaseProfile } from '@/lib/auth/server';
import { dashboardService, type StudentCourseSummary } from '@/lib/dashboard/service';

export default async function StudentDashboardPage() {
  let profile: Awaited<ReturnType<typeof getSupabaseProfile>> = null;
  let courses: StudentCourseSummary[] | null = null;
  try {
    [profile, courses] = await Promise.all([
      getSupabaseProfile(),
      dashboardService.getStudentCourses(),
    ]);
  } catch {
    return <OperationalState kind="error" title="Learning data unavailable" message="Could not load your active enrollments from Supabase. Check the connection and permissions." />;
  }
  const displayName = profile?.displayName || profile?.email || '';
  return (
    <StudentShell displayName={displayName} roleLabel={profile?.role === 'admin' ? 'Administrator' : 'Student'}>
      <StudentDashboardCourses displayName={displayName} courses={courses} />
    </StudentShell>
  );
}
