import Link from 'next/link';
import StudentShell from '@/components/student/StudentShell';
import { Button } from '@/components/ui/button';
import { getSupabaseProfile, getSupabaseServerClient } from '@/lib/auth/server';
import { getRequestLocale } from '@/lib/i18n/server';
import { localizedHref, translate } from '@/lib/i18n/messages';

export default async function StudentRequestsPage() {
  const [profile, supabase, locale] = await Promise.all([getSupabaseProfile(), getSupabaseServerClient(), getRequestLocale()]);
  const t = (key: string) => translate(locale, 'booking.' + key);
  const result = profile?.role === 'student' && supabase ? await supabase.from('enrollments')
    .select('id,course_id,status,courses(title,slug)')
    .eq('student_id', profile.id).order('created_at', { ascending: false }) : null;

  return (
    <StudentShell displayName={profile?.displayName}>
      <section className="space-y-5">
        <h1 className="text-2xl font-semibold text-secondary">{t('title')}</h1>
        {result?.error ? <p role="alert">{t('error')}</p> : result?.data?.length ? (
          <ul className="divide-y rounded-lg border bg-card">
            {result.data.map((row) => {
              const course = Array.isArray(row.courses) ? row.courses[0] : row.courses;
              const href = row.status === 'active' ? '/student/learning/' + row.course_id : course?.slug ? '/courses/' + course.slug : null;
              return (
                <li key={row.id} className="flex flex-wrap items-center justify-between gap-3 p-4">
                  <div className="min-w-0">
                    <p className="font-semibold" dir="auto">{course?.title ?? t('course')}</p>
                    <p className={row.status === 'active' ? 'text-sm text-primary-strong' : 'text-sm text-muted-foreground'}>{t(row.status)}</p>
                  </div>
                  {href && <Button asChild variant="outline" size="sm"><Link href={localizedHref(locale, href)}>
                    {translate(locale, row.status === 'active' ? 'dashboard.continueLearning' : 'coursesPage.viewDetails')}
                  </Link></Button>}
                </li>
              );
            })}
          </ul>
        ) : <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border bg-card p-4">
          <p className="text-sm text-muted-foreground">{t('empty')}</p>
          <Button variant="outline" asChild><Link href={localizedHref(locale, '/student/explore')}>{translate(locale, 'dashboard.browseCourses')}</Link></Button>
        </div>}
      </section>
    </StudentShell>
  );
}
