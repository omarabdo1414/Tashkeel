import TeacherOverview from '@/components/features/teacher/dashboard/TeacherOverview';
import { teacherWorkspaceFixture } from '@/lib/teacherWorkspaceData';

export default function TeacherDashboardPage() {
  return (
    <TeacherOverview
      data={teacherWorkspaceFixture.dashboard}
      classes={teacherWorkspaceFixture.classes}
    />
  );
}
