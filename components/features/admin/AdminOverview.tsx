import Link from 'next/link';
import { Activity, BookOpen, ClipboardCheck, GraduationCap, ShieldAlert, UserCheck, UserRound, Users } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import OperationalState from '@/components/shared/OperationalState';
import StatCard from '@/components/shared/StatCard';
import { getStatusPresentation } from '@/lib/dashboard/status';
import { dashboardService } from '@/lib/dashboard/service';
import AdminActivityCharts from './AdminActivityCharts';

const toneClasses = {
  neutral: 'border-slate-200 bg-slate-100 text-slate-700',
  success: 'border-green-200 bg-green-50 text-green-800',
  warning: 'border-orange-200 bg-orange-50 text-orange-800',
  destructive: 'border-red-200 bg-red-50 text-red-800',
};

function formatDate(value: string) {
  return new Intl.DateTimeFormat('en', { month: 'short', day: 'numeric' }).format(new Date(value));
}

export default async function AdminOverview() {
  const overview = await dashboardService.getAdminOverview().catch(() => null);

  if (!overview) {
    return <OperationalState kind={'error'} title={'Dashboard data is unavailable'} message={'We could not load the platform overview. Please refresh and try again.'} />;
  }

  return (
      <div className={'space-y-6'}>
        <section className={'grid gap-4 sm:grid-cols-2 xl:grid-cols-4'} aria-label={'Platform metrics'}>
          <StatCard label={'Total users'} value={overview.totalUsers} icon={Users} />
          <StatCard label={'Active users'} value={overview.activeUsers} icon={UserCheck} />
          <StatCard label={'Students'} value={overview.totalStudents} icon={GraduationCap} />
          <StatCard label={'Approved Tutors'} value={overview.approvedTutors} icon={UserRound} />
          <StatCard label={'Pending Tutor approvals'} value={overview.pendingTutorApprovals} icon={ClipboardCheck} iconBgClass={'bg-orange-100'} iconClass={'text-orange-700'} />
          <StatCard label={'Published courses'} value={overview.publishedCourses} icon={BookOpen} />
          <StatCard label={'Courses in review'} value={overview.coursesInReview} icon={Activity} iconBgClass={'bg-orange-100'} iconClass={'text-orange-700'} />
          <StatCard label={'Open reports'} value={overview.openReports} icon={ShieldAlert} iconBgClass={'bg-red-100'} iconClass={'text-red-700'} />
        </section>

        <AdminActivityCharts
          signupActivity={overview.signupActivity}
          enrollmentActivity={overview.enrollmentActivity}
        />

        <section className={'grid gap-6 xl:grid-cols-[1.2fr_0.8fr]'}>
          <Card className={'rounded-lg'}>
            <CardHeader>
              <CardTitle className={'text-base'}>Pending action queue</CardTitle>
            </CardHeader>
            <CardContent>
              {overview.actionQueue.length === 0 ? (
                <OperationalState kind={'empty'} title={'Action queue is clear'} description={'There are no pending administrative actions.'} />
              ) : (
                <ul className={'divide-y'}>
                  {overview.actionQueue.map((item) => {
                    const presentation = getStatusPresentation(item.status);
                    const content = (
                      <>
                        <div>
                          <p className={'font-medium text-gray-900'}>{item.title}</p>
                          <p className={'mt-1 text-sm text-gray-600'}>{item.description}</p>
                        </div>
                        <Badge variant={'outline'} className={toneClasses[presentation.tone]}>{presentation.label}</Badge>
                      </>
                    );

                    return (
                      <li key={item.id}>
                        {item.href ? (
                          <Link href={item.href} className={'flex items-start justify-between gap-4 py-4 transition-colors hover:bg-slate-50'}>{content}</Link>
                        ) : (
                          <div className={'flex items-start justify-between gap-4 py-4'}>{content}</div>
                        )}
                      </li>
                    );
                  })}
                </ul>
              )}
            </CardContent>
          </Card>
          <Card className={'rounded-lg'}>
            <CardHeader>
              <CardTitle className={'text-base'}>Recent activity</CardTitle>
            </CardHeader>
            <CardContent>
              {overview.activity.length === 0 ? (
                <OperationalState kind={'empty'} title={'No recent activity'} description={'New administrative activity will appear here.'} />
              ) : (
                <ul className={'space-y-4'}>
                  {overview.activity.map((item) => (
                    <li key={item.id} className={'border-l-2 border-green-600 pl-3'}>
                      <p className={'text-sm font-medium text-gray-900'}>{item.action} <span className={'font-normal'}>{item.subject}</span></p>
                      <p className={'mt-1 text-xs text-gray-600'}>{item.actor} · {formatDate(item.occurredAt)}</p>
                    </li>
                  ))}
                </ul>
              )}
            </CardContent>
          </Card>
        </section>
      </div>
    );
}
