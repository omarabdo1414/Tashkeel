import { notFound } from 'next/navigation';

import TeacherClassDetail from '@/components/features/teacher/classes/TeacherClassDetail';
import { getTeacherClassById, teacherWorkspaceFixture } from '@/lib/teacherWorkspaceData';

export default async function TeacherClassPage({
  params,
}: {
  params: Promise<{ classId: string }>;
}) {
  const { classId } = await params;
  const teacherClass = getTeacherClassById(classId);

  if (!teacherClass) {
    notFound();
  }

  return (
    <TeacherClassDetail
      teacherClass={teacherClass}
      sessions={teacherWorkspaceFixture.schedule.filter(({ classId: id }) => id === classId)}
    />
  );
}
