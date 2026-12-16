import { notFound, redirect } from 'next/navigation';
import Link from 'next/link';
import OperationalState from '@/components/shared/OperationalState';
import { getSupabaseProfile } from '@/lib/auth/server';
import { dashboardService } from '@/lib/dashboard/service';

export default async function StudentCourseDetailPage({
  params,
}: {
  params: Promise<{ courseId: string }>;
}) {
  const { courseId } = await params;
  const [profile, courses] = await Promise.all([getSupabaseProfile(), dashboardService.getStudentCourses()]);
  if (!profile) redirect('/student/signin');
  const course = courses.find((item) => item.id === courseId);
  if (!course) notFound();
  if (course.nextLesson) redirect(`/student/learning/${course.id}/lessons/${course.nextLesson.id}`);
  return (
    <main className="mx-auto max-w-3xl p-6">
      <h1 className="text-2xl font-semibold">{course.title}</h1>
      <OperationalState kind="empty" title="No lesson to continue" description="There are no currently unlocked, incomplete lessons in this course." />
      <Link className="mt-4 inline-block text-sm font-medium text-primary underline" href="/student/learning">Back to My Learning</Link>
    </main>
  );
}
