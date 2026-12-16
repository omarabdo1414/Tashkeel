import { notFound } from 'next/navigation';
import PageHeader from '@/components/shared/PageHeader';
import { dashboardService } from '@/lib/dashboard/service';

interface CourseReviewPageProps {
  params: Promise<{ courseId: string }>;
}

export default async function CourseReviewDetailPage({ params }: CourseReviewPageProps) {
  const { courseId } = await params;
  const reviews = await dashboardService.listReviewQueue({ pageSize: 1000 });
  const course = reviews.data.find((item) => item.id === courseId);

  if (!course) notFound();

  return (
    <div className="space-y-6">
      <PageHeader title={course.title} subtitle="Course details from the database." />
      <section className="grid gap-4 rounded-lg border bg-card p-5 sm:grid-cols-2" aria-label="Course metadata">
        <div>
          <p className="text-sm text-muted-foreground">Category</p>
          <p className="mt-1 font-medium">{course.category || 'Not provided'}</p>
        </div>
        <div>
          <p className="text-sm text-muted-foreground">Created</p>
          <p className="mt-1 font-medium">{new Date(course.createdAt).toLocaleDateString()}</p>
        </div>
        <div>
          <p className="text-sm text-muted-foreground">Status</p>
          <p className="mt-1 font-medium capitalize">{course.status.replace('_', ' ')}</p>
        </div>
      </section>
      <p className="rounded-lg border border-dashed p-5 text-sm text-muted-foreground">
        Review decisions are not available: the current database schema does not store moderation decisions. No action has been recorded.
      </p>
    </div>
  );
}
