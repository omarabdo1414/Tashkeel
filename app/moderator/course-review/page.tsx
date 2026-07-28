import { dashboardService } from '@/lib/dashboard/service';
import PageHeader from '@/components/shared/PageHeader';
import CourseReviewQueue from '@/components/features/moderator/CourseReviewQueue';

export default async function CourseReviewPage() {
  const reviews = await dashboardService.listReviewQueue();

  return (
    <div className={'space-y-6'}>
      <PageHeader
        title={'Course review queue'}
        subtitle={'Open a submitted course to inspect its read-only content and record a moderation decision.'}
      />
      <CourseReviewQueue items={reviews.data} />
    </div>
  );
}
