import { redirect } from 'next/navigation';
import { getRequestLocale } from '@/lib/i18n/server';

export default async function TeacherLearningPage() {
  const locale = await getRequestLocale();
  redirect(`/${locale}/teacher/courses`);
}
