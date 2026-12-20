import TeacherOverview from '@/components/features/teacher/dashboard/TeacherOverview';
import { getSupabaseProfile } from '@/lib/auth/server';
import { dashboardService } from '@/lib/dashboard/service';

export default async function TeacherDashboardPage() {
  const [profileResult, courseResult] = await Promise.allSettled([
    getSupabaseProfile(),
    dashboardService.getTeacherCourses(),
  ]);
  const profile = profileResult.status === 'fulfilled' ? profileResult.value : null;
  const courses = courseResult.status === 'fulfilled' ? courseResult.value : null;
  return <TeacherOverview displayName={profile?.displayName || profile?.email || ''} courses={courses} />;
}
