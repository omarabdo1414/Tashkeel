import Link from 'next/link';
import { CheckCircle2, Clock, CircleMinus } from 'lucide-react';
import StudentShell from '@/components/student/StudentShell';
import { Button } from '@/components/ui/button';
import { getSupabaseProfile, getSupabaseServerClient } from '@/lib/auth/server';
import { getRequestLocale } from '@/lib/i18n/server';
import { localizedHref, translate } from '@/lib/i18n/messages';

export default async function StudentRequestsPage() {
  const [profile, supabase, locale] = await Promise.all([getSupabaseProfile(), getSupabaseServerClient(), getRequestLocale()]);
  const t = (key: string) => translate(locale, 'booking.' + key);
  const result = profile?.role === 'student' && supabase ? await supabase.from('enrollments')
    .select('id,course_id,status,created_at,courses(title,slug)')
    .eq('student_id', profile.id).order('created_at', { ascending: false }) : null;
  const dateFormat = new Intl.DateTimeFormat(locale === 'ar' ? 'ar-EG' : 'en-EG', {
    dateStyle: 'medium',
    timeZone: 'Africa/Cairo',
  });

  return (
    <StudentShell displayName={profile?.displayName} roleLabel={translate(locale, profile?.role === 'admin' ? 'dashboard.admin' : 'dashboard.studentRole')}>
      <section className="space-y-5">
        {profile?.role !== 'student' ? (
          <p className="text-muted-foreground">{translate(locale, 'learner.requestsUnavailable')}</p>
        ) : !result || result.error ? (
          <p className="text-destructive" role="alert">{t('error')}</p>
        ) : result.data.length ? (
          <ul className="divide-y rounded-xl border bg-card">
            {result.data.map((row) => {
              const course = Array.isArray(row.courses) ? row.courses[0] : row.courses;
              const active = row.status === 'active';
              const pending = row.status === 'pending_review' || row.status === 'pending_payment';
              const href = active ? '/student/learning/' + row.course_id : course?.slug ? '/courses/' + course.slug : null;
              const Icon = active ? CheckCircle2 : pending ? Clock : CircleMinus;
              const statusColor = active ? 'text-[color:var(--color-success)]'
                : pending ? 'text-[color:var(--color-warning)]' : 'text-muted-foreground';
              return (
                <li key={row.id} className="flex flex-wrap items-center justify-between gap-3 p-4">
                  <div className="min-w-0">
                    <p className="break-words font-semibold text-secondary" dir="auto">{course?.title ?? t('course')}</p>
                    <div className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm">
                      <span className={`inline-flex items-center gap-1.5 font-medium ${statusColor}`}>
                        <Icon className="size-4 shrink-0" aria-hidden="true" />{t(row.status)}
                      </span>
                      <time className="text-muted-foreground" dateTime={row.created_at}>
                        {t('dateLabel')} {dateFormat.format(new Date(row.created_at))}
                      </time>
                    </div>
                  </div>
                  {href && (
                    <Button asChild variant={active ? 'default' : 'outline'} className={active ? 'hover:bg-primary-strong' : 'hover:text-secondary'} size="sm">
                      <Link href={localizedHref(locale, href)}>
                        {translate(locale, active ? 'dashboard.continueLearning' : 'coursesPage.viewDetails')}
                      </Link>
                    </Button>
                  )}
                </li>
              );
            })}
          </ul>
        ) : <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border bg-card p-4">
          <p className="text-sm text-muted-foreground">{t('empty')}</p>
          <Button asChild><Link href={localizedHref(locale, '/student/explore')}>{translate(locale, 'dashboard.browseCourses')}</Link></Button>
        </div>}
      </section>
    </StudentShell>
  );
}
