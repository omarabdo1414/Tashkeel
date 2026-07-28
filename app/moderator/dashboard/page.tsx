import { ClipboardCheck } from 'lucide-react';
import { dashboardService } from '@/lib/dashboard/service';
import PageHeader from '@/components/shared/PageHeader';
import ModeratorOverview from '@/components/features/moderator/ModeratorOverview';

export default async function ModeratorDashboardPage() {
  const overview = await dashboardService.getModeratorOverview();

  return (
    <div className={'space-y-6'}>
      <PageHeader
        title={'Moderator dashboard'}
        subtitle={'Prioritize review work, reports, and escalations across the platform.'}
      />
      <ModeratorOverview overview={overview} />
      <section className={'rounded-lg border bg-white p-5 shadow-sm'} aria-labelledby={'moderation-principles'}>
        <div className={'flex items-start gap-3'}>
          <ClipboardCheck className={'mt-0.5 h-5 w-5 text-green-700'} aria-hidden={'true'} />
          <div>
            <h2 id={'moderation-principles'} className={'font-semibold text-gray-900'}>Review with clear feedback</h2>
            <p className={'mt-1 text-sm text-gray-600'}>
              Course decisions are read-only reviews. Requests for changes, rejections, and escalations always include written feedback for the Tutor.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
