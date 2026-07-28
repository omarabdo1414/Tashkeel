import Link from 'next/link';
import { Activity, BookOpen, ClipboardCheck, GraduationCap, ShieldAlert, UserCheck, UserRound, Users } from 'lucide-react';
import { Area, AreaChart, Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import OperationalState from '@/components/shared/OperationalState';
import StatCard from '@/components/shared/StatCard';
import { getStatusPresentation } from '@/lib/dashboard/status';
import { dashboardService } from '@/lib/dashboard/service';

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

  const latestSignups = overview.signupActivity.at(-1)?.value ?? 0;
  const latestEnrollments = overview.enrollmentActivity.at(-1)?.value ?? 0;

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

        <section className={'grid gap-6 xl:grid-cols-2'} aria-label={'Platform activity charts'}>
          <Card className={'rounded-lg'}>
            <CardHeader>
              <CardTitle className={'text-base'}>Signup activity</CardTitle>
              <p className={'text-sm text-muted-foreground'}>Latest period: {latestSignups} new signups.</p>
            </CardHeader>
            <CardContent>
              <div className={'h-64'} role={'img'} aria-label={`Signup activity chart. Latest period has ${latestSignups} new signups.`}>
                <ResponsiveContainer width={'100%'} height={'100%'}>
                  <AreaChart data={overview.signupActivity} margin={{ top: 8, right: 8, left: -20, bottom: 0 }}>
                    <defs>
                      <linearGradient id={'admin-signups'} x1={'0'} y1={'0'} x2={'0'} y2={'1'}>
                        <stop offset={'5%'} stopColor={'#15803d'} stopOpacity={0.25} />
                        <stop offset={'95%'} stopColor={'#15803d'} stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray={'3 3'} vertical={false} />
                    <XAxis dataKey={'date'} tickFormatter={formatDate} tickLine={false} axisLine={false} />
                    <YAxis allowDecimals={false} tickLine={false} axisLine={false} />
                    <Tooltip labelFormatter={formatDate} />
                    <Area type={'monotone'} dataKey={'value'} stroke={'#15803d'} strokeWidth={2} fill={'url(#admin-signups)'} />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
          <Card className={'rounded-lg'}>
            <CardHeader>
              <CardTitle className={'text-base'}>Enrollment activity</CardTitle>
              <p className={'text-sm text-muted-foreground'}>Latest period: {latestEnrollments} enrollments.</p>
            </CardHeader>
            <CardContent>
              <div className={'h-64'} role={'img'} aria-label={`Enrollment activity chart. Latest period has ${latestEnrollments} enrollments.`}>
                <ResponsiveContainer width={'100%'} height={'100%'}>
                  <BarChart data={overview.enrollmentActivity} margin={{ top: 8, right: 8, left: -20, bottom: 0 }}>
                    <CartesianGrid strokeDasharray={'3 3'} vertical={false} />
                    <XAxis dataKey={'date'} tickFormatter={formatDate} tickLine={false} axisLine={false} />
                    <YAxis allowDecimals={false} tickLine={false} axisLine={false} />
                    <Tooltip labelFormatter={formatDate} />
                    <Bar dataKey={'value'} fill={'#ea580c'} radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </section>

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
