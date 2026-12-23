import { dashboardService } from '@/lib/dashboard/service';
import CourseReviewQueue from '@/components/features/moderator/CourseReviewQueue';

export default async function CourseReviewPage() {
  const reviews = await dashboardService.listReviewQueue({ pageSize: 1000 });
  return <CourseReviewQueue items={reviews.data} />;
}
