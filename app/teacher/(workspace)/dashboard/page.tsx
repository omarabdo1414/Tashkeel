import TeacherOverview from '@/components/features/teacher/dashboard/TeacherOverview';
import { teacherWorkspaceFixture } from '@/lib/teacherWorkspaceData';

export default function TeacherDashboardPage() {
  return (
    <TeacherOverview
      identity={teacherWorkspaceFixture.identity}
      data={teacherWorkspaceFixture.dashboard}
      classes={teacherWorkspaceFixture.classes}
      schedule={teacherWorkspaceFixture.schedule}
      community={teacherWorkspaceFixture.community}
    />
  );
}
