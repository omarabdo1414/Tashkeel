import TeacherClassesPanel from '@/components/features/teacher/dashboard/TeacherClassesPanel';
import OperationalState from '@/components/shared/OperationalState';
import { dashboardService } from '@/lib/dashboard/service';
import { getRequestLocale } from '@/lib/i18n/server';
import { translate } from '@/lib/i18n/messages';

export default async function TeacherCoursesPage() {
  let courses;
  try {
    courses = await dashboardService.getTeacherCourses();
  } catch {
    courses = null;
  }
  if (!courses) {
    const locale = await getRequestLocale();
    return <OperationalState kind="error" title={translate(locale, 'lessonEditor.courseUnavailable')} message={translate(locale, 'common.tryAgainLater')} />;
  }
  return <TeacherClassesPanel courses={courses} />;
}
