import TeacherOverview from '@/components/features/teacher/dashboard/TeacherOverview';
import OperationalState from '@/components/shared/OperationalState';
import { getSupabaseProfile } from '@/lib/auth/server';
import { dashboardService, type TeacherCourseSummary } from '@/lib/dashboard/service';

export default async function TeacherDashboardPage() {
  let profile: Awaited<ReturnType<typeof getSupabaseProfile>> = null;
  let courses: TeacherCourseSummary[] | null = null;
  let unavailable = false;
  try {
    [profile, courses] = await Promise.all([
      getSupabaseProfile(),
      dashboardService.getTeacherCourses(),
    ]);
  } catch {
    unavailable = true;
  }
  if (unavailable || !courses) {
    return <OperationalState kind="error" title="Course data unavailable" message="Could not load assigned courses from Supabase. Check the connection and permissions." />;
  }
  return <TeacherOverview displayName={profile?.displayName || profile?.email || ''} courses={courses} />;
}
