import Link from 'next/link';
import { BookOpen, ChevronRight, ClipboardCheck, UsersRound } from 'lucide-react';
import { Button } from '@/components/ui/button';
import type { AdminOverview as AdminOverviewData } from '@/types/dashboard';
import { getRequestLocale } from '@/lib/i18n/server';
import { localizedHref, translate } from '@/lib/i18n/messages';

export default async function AdminOverview({ overview }: { overview: AdminOverviewData }) {
  const locale = await getRequestLocale();
  const t = (key: string) => translate(locale, `dashboard.${key}`);
  const groups = [
    {
      title: translate(locale, 'staff.people'),
      icon: UsersRound,
      records: [
        { label: t('users'), count: overview.totalUsers, path: 'users' },
        { label: t('students'), count: overview.totalStudents, path: 'users?role=STUDENT' },
        { label: t('instructors'), count: overview.totalInstructors, path: 'users?role=TUTOR' },
        { label: t('moderators'), count: overview.totalModerators, path: 'users?role=MODERATOR' },
      ],
    },
    {
      title: translate(locale, 'staff.catalog'),
      icon: BookOpen,
      records: [
        { label: t('draftCourses'), count: overview.draftCourses, path: 'courses?status=draft' },
        { label: t('publishedCourses'), count: overview.publishedCourses, path: 'courses?status=published' },
        { label: t('comingSoonCourses'), count: overview.comingSoonCourses, path: 'courses?status=coming_soon', pending: true },
        { label: t('tracks'), count: overview.totalTracks, path: 'tracks' },
      ],
    },
  ];
  const activity = [
    { label: t('enrollments'), count: overview.totalEnrollments, path: 'enrollments' },
    { label: t('pendingPayments'), count: overview.pendingPayments, path: 'payments', pending: true },
  ];

  return (
    <section className="space-y-4" aria-label={t('platformTotals')}>
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl bg-beige/70 p-5">
        <div>
          <h2 className="text-xl font-semibold text-secondary">{t('adminDashboard')}</h2>
          <p className="mt-1 text-sm text-secondary">{translate(locale, 'staff.adminIntro')}</p>
        </div>
        <Button asChild className="gap-2 hover:bg-primary-strong">
          <Link href={localizedHref(locale, '/admin/enrollments?filter=pending')}>
            <ClipboardCheck className="size-4" aria-hidden="true" />
            {translate(locale, 'staff.reviewEnrollments')}
          </Link>
        </Button>
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        {activity.map(({ label, count, path, pending }) => (
          <Link key={path} href={localizedHref(locale, `/admin/${path}`)} className="flex items-center gap-3 rounded-xl border bg-card px-5 py-4 hover:border-primary/50">
            <span className="flex-1 text-sm font-medium text-secondary">{label}</span>
            <strong className={pending && count ? 'text-xl text-[var(--color-warning)]' : 'text-xl text-secondary'}>{count.toLocaleString(locale)}</strong>
            <ChevronRight aria-hidden="true" className="size-4 text-primary rtl:rotate-180" />
          </Link>
        ))}
        {groups.map(({ title, icon: Icon, records }) => (
          <section key={title} className="rounded-xl border bg-card">
            <h3 className="flex items-center gap-2 border-b px-5 py-4 font-semibold text-secondary">
              <Icon className="size-5" aria-hidden="true" />{title}
            </h3>
            <ul className="divide-y">
              {records.map(({ label, count, path, pending }) => (
                <li key={path}>
                  <Link className="flex items-center gap-3 px-5 py-3 text-sm hover:bg-primary/5" href={localizedHref(locale, `/admin/${path}`)}>
                    <span className="flex-1">{label}</span>
                    <strong className={pending && count ? 'text-[var(--color-warning)]' : 'text-secondary'}>{count.toLocaleString(locale)}</strong>
                    <ChevronRight className="size-4 text-primary rtl:rotate-180" aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </section>
  );
}
