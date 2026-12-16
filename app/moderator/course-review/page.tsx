import { dashboardService } from '@/lib/dashboard/service';
import PageHeader from '@/components/shared/PageHeader';
import CourseReviewQueue from '@/components/features/moderator/CourseReviewQueue';

export default async function CourseReviewPage() {
  const reviews = await dashboardService.listReviewQueue();

  return (
    <div className={'space-y-6'}>
      <PageHeader
        title={'Course review queue'}
        subtitle={'Courses in draft or coming-soon status, loaded from Supabase.'}
      />
      <CourseReviewQueue items={reviews.data} />
    </div>
  );
}
