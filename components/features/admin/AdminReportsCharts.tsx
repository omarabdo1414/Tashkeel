'use client';

import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import type { AdminReportTrendPoint } from '@/types/admin';

const chartColors = {
  learning: 'var(--color-success)',
  engagement: 'var(--color-info)',
  revenue: 'var(--color-accent)',
  grid: 'var(--color-base-300)',
  text: 'var(--color-neutral)',
  surface: 'var(--color-base-100)',
} as const;

const reportRevenueFormatter = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'EGP',
  maximumFractionDigits: 0,
});

function indexValue(value: number, baseline: number): number {
  return baseline === 0 ? 0 : Math.round((value / baseline) * 100);
}

export default function AdminReportsCharts({
  trend,
}: {
  trend: AdminReportTrendPoint[];
}): JSX.Element {
  const firstPoint = trend[0];
  const latestPoint = trend.at(-1);
  const indexedTrend = firstPoint
    ? trend.map((point) => ({
        label: point.label,
        learning: indexValue(point.learning, firstPoint.learning),
        engagement: indexValue(point.engagement, firstPoint.engagement),
        revenue: indexValue(point.revenue, firstPoint.revenue),
      }))
    : [];
  const breakdownValues = firstPoint && latestPoint
    ? [
        {
          label: 'Learning',
          value: `${latestPoint.learning}%`,
          index: indexValue(latestPoint.learning, firstPoint.learning),
          bar: 'bg-success',
        },
        {
          label: 'Engagement',
          value: latestPoint.engagement.toLocaleString('en-US'),
          index: indexValue(latestPoint.engagement, firstPoint.engagement),
          bar: 'bg-info',
        },
        {
          label: 'Revenue',
          value: reportRevenueFormatter.format(latestPoint.revenue),
          index: indexValue(latestPoint.revenue, firstPoint.revenue),
          bar: 'bg-accent',
        },
      ]
    : [];
  const maximumBreakdownIndex = Math.max(...breakdownValues.map((category) => category.index), 1);
  const breakdown = breakdownValues.map((category) => ({
    ...category,
    width: (category.index / maximumBreakdownIndex) * 100,
  }));
  const trendDescription = latestPoint
    ? `Indexed weekly trend chart from ${trend[0].label} to ${latestPoint.label}. Each category starts at 100 so learning, engagement, and revenue momentum can be compared.`
    : 'Indexed weekly trend chart with no preview data available.';
  const breakdownDescription = latestPoint
    ? `Report category breakdown for ${latestPoint.label}: learning ${latestPoint.learning} percent, engagement ${latestPoint.engagement.toLocaleString('en-US')}, and revenue ${latestPoint.revenue.toLocaleString('en-US')} Egyptian pounds. Bar lengths compare each category's latest index from a baseline of 100.`
    : 'Report category breakdown with no preview data available.';

  return (
    <section className={'grid grid-cols-1 gap-5 xl:grid-cols-[minmax(0,1.35fr)_minmax(18rem,0.65fr)]'} aria-label={'Report charts'}>
      <article className={'card card-border min-w-0 bg-base-100 shadow-sm'}>
        <div className={'card-body gap-5 p-5 sm:p-6'}>
          <div>
            <h2 className={'card-title text-base font-bold'}>Weekly momentum</h2>
            <p className={'mt-1 text-xs leading-5 text-base-content/55'}>
              Indexed to 100 in {firstPoint?.label ?? 'the first week'} for a like-for-like trend comparison.
            </p>
          </div>

          <div className={'flex flex-wrap gap-x-5 gap-y-2 text-xs text-base-content/70'} aria-label={'Trend legend'}>
            {[
              ['Learning', 'bg-success'],
              ['Engagement', 'bg-info'],
              ['Revenue', 'bg-accent'],
            ].map(([label, color]) => (
              <span key={label} className={'inline-flex items-center gap-2'}>
                <span className={`h-2.5 w-2.5 rounded-full ${color}`} aria-hidden={'true'} />
                {label}
              </span>
            ))}
          </div>

          <div className={'h-72 min-w-0 sm:h-80'} role={'img'} aria-label={trendDescription}>
            {indexedTrend.length === 0 ? (
              <p className={'grid h-full place-items-center text-sm text-base-content/55'}>No weekly trend data</p>
            ) : (
              <ResponsiveContainer width={'100%'} height={'100%'}>
                <LineChart
                  data={indexedTrend}
                  margin={{ top: 10, right: 8, left: -18, bottom: 0 }}
                  accessibilityLayer
                >
                  <CartesianGrid stroke={chartColors.grid} strokeDasharray={'3 3'} vertical={false} />
                  <XAxis
                    dataKey={'label'}
                    axisLine={false}
                    tickLine={false}
                    interval={'preserveStartEnd'}
                    tick={{ fill: chartColors.text, fontSize: 11 }}
                  />
                  <YAxis
                    axisLine={false}
                    tickLine={false}
                    domain={['auto', 'auto']}
                    tick={{ fill: chartColors.text, fontSize: 11 }}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: chartColors.surface,
                      border: `1px solid ${chartColors.grid}`,
                      borderRadius: '0.75rem',
                    }}
                  />
                  <Line
                    type={'monotone'}
                    dataKey={'learning'}
                    name={'Learning index'}
                    stroke={chartColors.learning}
                    strokeWidth={2.5}
                    dot={{ r: 3 }}
                    activeDot={{ r: 5 }}
                  />
                  <Line
                    type={'monotone'}
                    dataKey={'engagement'}
                    name={'Engagement index'}
                    stroke={chartColors.engagement}
                    strokeDasharray={'7 4'}
                    strokeWidth={2.5}
                    dot={{ r: 3 }}
                    activeDot={{ r: 5 }}
                  />
                  <Line
                    type={'monotone'}
                    dataKey={'revenue'}
                    name={'Revenue index'}
                    stroke={chartColors.revenue}
                    strokeDasharray={'2 4'}
                    strokeWidth={2.5}
                    dot={{ r: 3 }}
                    activeDot={{ r: 5 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            )}
          </div>
        </div>
      </article>

      <article className={'card card-border bg-base-100 shadow-sm'}>
        <div className={'card-body gap-5 p-5 sm:p-6'}>
          <div>
            <h2 className={'card-title text-base font-bold'}>Report category breakdown</h2>
            <p className={'mt-1 text-xs leading-5 text-base-content/55'}>
              Latest momentum · Week 1 = 100
            </p>
          </div>

          <div className={'min-h-72'} role={'img'} aria-label={breakdownDescription}>
            {breakdown.length === 0 ? (
              <p className={'grid min-h-72 place-items-center text-sm text-base-content/55'}>No category data</p>
            ) : (
              <ul className={'space-y-6 pt-2'}>
                {breakdown.map((category) => (
                  <li key={category.label}>
                    <div className={'flex items-baseline justify-between gap-3'}>
                      <span className={'text-sm font-semibold text-base-content'}>{category.label}</span>
                      <strong className={'text-sm tabular-nums text-base-content'}>{category.value}</strong>
                    </div>
                    <div className={'mt-2 h-2 overflow-hidden rounded-full bg-base-200'} aria-hidden={'true'}>
                      <div className={`h-full rounded-full ${category.bar}`} style={{ width: `${category.width}%` }} />
                    </div>
                    <p className={'mt-1.5 text-right text-[0.6875rem] font-semibold tabular-nums text-base-content/50'}>
                      Index {category.index}
                    </p>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </article>
    </section>
  );
}
