import TeacherClassesPanel from '@/components/features/teacher/dashboard/TeacherClassesPanel';
import OperationalState from '@/components/shared/OperationalState';
import { dashboardService } from '@/lib/dashboard/service';

export default async function TeacherCoursesPage() {
  let courses;
  try {
    courses = await dashboardService.getTeacherCourses();
  } catch {
    courses = null;
  }
  if (!courses) return <OperationalState kind="error" title="Course data unavailable" message="Could not load assigned courses from Supabase. Check the connection and permissions." />;
  return <TeacherClassesPanel courses={courses} />;
}
