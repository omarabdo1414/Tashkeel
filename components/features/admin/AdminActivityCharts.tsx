'use client';

import { Area, AreaChart, Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import type { ActivitySeriesPoint } from '@/types/dashboard';

type AdminActivityChartsProps = {
  signupActivity: ActivitySeriesPoint[];
  enrollmentActivity: ActivitySeriesPoint[];
};

function formatDate(value: string) {
  return new Intl.DateTimeFormat('en', { month: 'short', day: 'numeric' }).format(new Date(value));
}

export default function AdminActivityCharts({ signupActivity, enrollmentActivity }: AdminActivityChartsProps) {
  const latestSignups = signupActivity.at(-1)?.value ?? 0;
  const latestEnrollments = enrollmentActivity.at(-1)?.value ?? 0;

  return (
    <section className={'grid gap-6 xl:grid-cols-2'} aria-label={'Platform activity charts'}>
      <Card className={'rounded-lg'}>
        <CardHeader>
          <CardTitle className={'text-base'}>Signup activity</CardTitle>
          <p className={'text-sm text-muted-foreground'}>Latest period: {latestSignups} new signups.</p>
        </CardHeader>
        <CardContent>
          <div className={'h-64'} role={'img'} aria-label={`Signup activity chart. Latest period has ${latestSignups} new signups.`}>
            <ResponsiveContainer width={'100%'} height={'100%'}>
              <AreaChart data={signupActivity} margin={{ top: 8, right: 8, left: -20, bottom: 0 }}>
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
              <BarChart data={enrollmentActivity} margin={{ top: 8, right: 8, left: -20, bottom: 0 }}>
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
  );
}
