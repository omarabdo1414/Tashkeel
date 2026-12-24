import { StudentCoursesSkeleton } from '@/components/shared/DashboardSkeletons';
import StudentLoadingShell from '@/components/student/StudentLoadingShell';

export default function StudentLearningLoading() {
  return <StudentLoadingShell><StudentCoursesSkeleton /></StudentLoadingShell>;
}
