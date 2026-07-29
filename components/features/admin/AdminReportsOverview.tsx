import type { LucideIcon } from 'lucide-react';
import { Activity, BadgeDollarSign, BookOpenCheck, MessageSquareWarning } from 'lucide-react';
import AdminMetricCard from '@/components/features/admin/AdminMetricCard';
import AdminPageHeading from '@/components/features/admin/AdminPageHeading';
import AdminPreviewBadge from '@/components/features/admin/AdminPreviewBadge';
import type { AdminReportSummary, AdminReportTrendPoint } from '@/types/admin';
import AdminReportsCharts from './AdminReportsCharts';

const reportDetails: Record<
  AdminReportSummary['id'],
  { category: string; icon: LucideIcon }
> = {
  learning: { category: 'Learning', icon: BookOpenCheck },
  engagement: { category: 'Engagement', icon: Activity },
  feedback: { category: 'Feedback', icon: MessageSquareWarning },
  revenue: { category: 'Revenue', icon: BadgeDollarSign },
};

export default function AdminReportsOverview({
  summaries,
  trend,
}: {
  summaries: AdminReportSummary[];
  trend: AdminReportTrendPoint[];
}): JSX.Element {
  return (
    <div className={'space-y-6'}>
      <AdminPageHeading
        eyebrow={'Insights'}
        title={'Platform reports'}
        description={'Preview learning, engagement, feedback, and revenue signals with weekly date context.'}
        actions={<AdminPreviewBadge />}
      />

      <section className={'grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4'} aria-label={'Report summaries'}>
        {summaries.map((summary) => {
          const detail = reportDetails[summary.id];

          return (
            <AdminMetricCard
              key={summary.id}
              label={`${detail.category} · ${summary.label}`}
              value={summary.value}
              detail={summary.comparison}
              icon={detail.icon}
              tone={summary.tone}
            />
          );
        })}
      </section>

      {summaries.length === 0 ? (
        <section className={'card card-border bg-base-100 shadow-sm'} aria-label={'Empty report summaries'}>
          <div className={'card-body grid min-h-40 place-items-center text-center'}>
            <div>
              <p className={'font-bold text-base-content'}>No report summaries available</p>
              <p className={'mt-1 text-sm text-base-content/55'}>Preview summary cards will appear when report data is provided.</p>
            </div>
          </div>
        </section>
      ) : null}

      <AdminReportsCharts trend={trend} />
    </div>
  );
}
