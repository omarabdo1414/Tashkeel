'use client';

import {
  CartesianGrid,
  Cell,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import type { AdminDashboardRole, AdminDashboardTrendPoint } from '@/types/admin-dashboard';

type AdminActivityChartsProps = {
  trends: AdminDashboardTrendPoint[];
  roles: AdminDashboardRole[];
};

const chartColors = {
  users: '#16a34a',
  courses: '#f97316',
  revenue: '#6d4bd1',
};

function formatAxisValue(value: number) {
  if (value >= 1000) {
    const compactValue = value / 1000;
    return `${Number.isInteger(compactValue) ? compactValue : compactValue.toFixed(1)}K`;
  }
  return String(value);
}

export default function AdminActivityCharts({ trends, roles }: AdminActivityChartsProps) {
  const totalUsers = roles.reduce((total, role) => total + role.count, 0);

  return (
    <section className={'grid gap-5 xl:grid-cols-[1.2fr_1fr]'} aria-label={'Dashboard analytics'}>
      <article className={'card card-border bg-base-100 shadow-sm'}>
        <div className={'card-body gap-5 p-5 sm:p-6'}>
          <div className={'flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between'}>
            <h2 className={'card-title text-base font-bold'}>Overview</h2>
            <select className={'select select-sm w-full border-base-300 bg-base-100 sm:w-32'} aria-label={'Overview period'} defaultValue={'month'}>
              <option value={'month'}>This Month</option>
            </select>
          </div>

          <div className={'flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-base-content/70'} aria-label={'Chart legend'}>
            {[
              ['Users', chartColors.users],
              ['Courses', chartColors.courses],
              ['Revenue', chartColors.revenue],
            ].map(([label, color]) => (
              <span key={label} className={'inline-flex items-center gap-2'}>
                <span className={'h-2.5 w-2.5 rounded-full'} style={{ backgroundColor: color }} aria-hidden={'true'} />
                {label}
              </span>
            ))}
          </div>

          {trends.length === 0 ? (
            <p className={'grid h-64 place-items-center text-sm text-base-content/60'}>No overview data</p>
          ) : (
            <div className={'h-64 min-w-0 sm:h-72'} role={'img'} aria-label={'Overview line chart comparing users, courses, and revenue throughout May'}>
              <ResponsiveContainer width={'100%'} height={'100%'}>
                <LineChart data={trends} margin={{ top: 10, right: 8, left: -18, bottom: 0 }} accessibilityLayer>
                  <CartesianGrid stroke={'#e2e8f0'} strokeDasharray={'3 3'} vertical={false} />
                  <XAxis dataKey={'label'} axisLine={false} tickLine={false} interval={'preserveStartEnd'} tick={{ fill: '#64748b', fontSize: 11 }} />
                  <YAxis axisLine={false} tickLine={false} tickFormatter={formatAxisValue} tick={{ fill: '#64748b', fontSize: 11 }} />
                  <Tooltip contentStyle={{ border: '1px solid #e2e8f0', borderRadius: '12px', boxShadow: '0 10px 28px rgba(15, 23, 42, 0.08)' }} />
                  <Line type={'monotone'} dataKey={'users'} name={'Users'} stroke={chartColors.users} strokeWidth={2.5} dot={{ r: 3 }} activeDot={{ r: 5 }} />
                  <Line type={'monotone'} dataKey={'courses'} name={'Courses'} stroke={chartColors.courses} strokeWidth={2.5} dot={{ r: 3 }} activeDot={{ r: 5 }} />
                  <Line type={'monotone'} dataKey={'revenue'} name={'Revenue'} stroke={chartColors.revenue} strokeWidth={2.5} dot={{ r: 3 }} activeDot={{ r: 5 }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          )}
        </div>
      </article>

      <article className={'card card-border bg-base-100 shadow-sm'}>
        <div className={'card-body gap-5 p-5 sm:p-6'}>
          <h2 className={'card-title text-base font-bold'}>User Roles Distribution</h2>
          {roles.length === 0 ? (
            <p className={'grid h-64 place-items-center text-sm text-base-content/60'}>No user role data</p>
          ) : (
            <div className={'grid items-center gap-5 sm:grid-cols-[minmax(190px,0.9fr)_minmax(190px,1fr)]'}>
              <div className={'relative mx-auto h-60 w-full max-w-64'} role={'img'} aria-label={`Donut chart showing ${roles.map((role) => `${role.label} ${role.percentage} percent`).join(', ')}`}>
                <ResponsiveContainer width={'100%'} height={'100%'}>
                  <PieChart accessibilityLayer>
                    <Pie data={roles} dataKey={'percentage'} nameKey={'label'} cx={'50%'} cy={'50%'} innerRadius={'58%'} outerRadius={'82%'} stroke={'#ffffff'} strokeWidth={2}>
                      {roles.map((role) => <Cell key={role.label} fill={role.color} />)}
                    </Pie>
                    <Tooltip formatter={(value) => [`${value}%`, 'Share']} />
                  </PieChart>
                </ResponsiveContainer>
                <div className={'pointer-events-none absolute inset-0 grid place-content-center text-center'}>
                  <strong className={'text-2xl font-extrabold tracking-tight'}>{totalUsers.toLocaleString('en-US')}</strong>
                  <span className={'mt-1 text-xs text-base-content/60'}>Total Users</span>
                </div>
              </div>

              <ul className={'list gap-1'} aria-label={'User role totals'}>
                {roles.map((role) => (
                  <li key={role.label} className={'list-row grid grid-cols-[auto_1fr_auto_auto] items-center gap-3 rounded-lg px-1 py-2.5'}>
                    <span className={'h-3 w-3 rounded-full'} style={{ backgroundColor: role.color }} aria-hidden={'true'} />
                    <span className={'text-sm font-medium'}>{role.label}</span>
                    <strong className={'text-sm'}>{role.percentage}%</strong>
                    <span className={'w-10 text-right text-xs text-base-content/55'}>{role.count}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </article>
    </section>
  );
}
