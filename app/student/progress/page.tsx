import { getRequestLocale } from '@/lib/i18n/server';
import { localizedHref } from '@/lib/i18n/messages';
import { redirect } from 'next/navigation';

export default async function StudentProgressPage() {
  redirect(localizedHref(await getRequestLocale(), '/student/learning'));
}
