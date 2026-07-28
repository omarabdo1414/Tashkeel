import { BookOpenCheck, ClipboardList, FileText, Link2, ShieldCheck } from 'lucide-react';
import { dashboardService } from '@/lib/dashboard/service';
import PageHeader from '@/components/shared/PageHeader';
import OperationalState from '@/components/shared/OperationalState';
import ReviewDecisionDialog from '@/components/features/moderator/ReviewDecisionDialog';

interface CourseReviewContent {
  curriculum?: string[];
  resources?: string[];
  assignments?: string[];
  completenessChecklist?: Array<{ label: string; complete: boolean }>;
}

interface CourseReviewPageProps {
  params: Promise<{ courseId: string }>;
}

function ReadOnlyList({ items, emptyLabel }: { items?: string[]; emptyLabel: string }) {
  if (!items || items.length === 0) {
    return <p className={'text-sm text-gray-600'}>{emptyLabel}</p>;
  }

  return (
    <ul className={'space-y-2 text-sm text-gray-700'}>
      {items.map((item) => <li key={item} className={'rounded-md bg-gray-50 px-3 py-2'}>{item}</li>)}
    </ul>
  );
}

export default async function CourseReviewDetailPage({ params }: CourseReviewPageProps) {
  const { courseId } = await params;
  const reviews = await dashboardService.listReviewQueue();
  const course = reviews.data.find((item) => item.id === courseId);

  if (!course) {
    return (
      <OperationalState
        kind={'error'}
        title={'Course review not found'}
        message={'This review may no longer be available in your current moderation queue.'}
      />
    );
  }

  const content = course as typeof course & CourseReviewContent;
  const checklist = content.completenessChecklist ?? [
    { label: 'Course metadata', complete: Boolean(course.title && course.category) },
    { label: 'Curriculum', complete: Boolean(content.curriculum?.length) },
    { label: 'Resources', complete: Boolean(content.resources?.length) },
    { label: 'Assignments', complete: Boolean(content.assignments?.length) },
  ];

  return (
    <div className={'space-y-6'}>
      <PageHeader
        title={course.title}
        subtitle={'Read-only course review'}
        actions={<ReviewDecisionDialog courseId={course.id} courseTitle={course.title} />}
      />

      <section className={'grid gap-4 rounded-lg border bg-white p-5 shadow-sm sm:grid-cols-2'} aria-labelledby={'course-metadata'}>
        <div>
          <h2 id={'course-metadata'} className={'text-base font-semibold text-gray-900'}>Course metadata</h2>
          <dl className={'mt-4 grid gap-4 text-sm sm:grid-cols-2'}>
            <div><dt className={'text-gray-500'}>Tutor</dt><dd className={'mt-1 font-medium text-gray-900'}>{course.tutorName}</dd></div>
            <div><dt className={'text-gray-500'}>Category</dt><dd className={'mt-1 font-medium text-gray-900'}>{course.category ?? 'Not provided'}</dd></div>
            <div><dt className={'text-gray-500'}>Submitted</dt><dd className={'mt-1 font-medium text-gray-900'}>{course.submittedAt}</dd></div>
            <div><dt className={'text-gray-500'}>Current status</dt><dd className={'mt-1 font-medium text-gray-900'}>{course.status.replaceAll('_', ' ')}</dd></div>
          </dl>
        </div>
        <div className={'rounded-md border border-green-100 bg-green-50 p-4'}>
          <div className={'flex gap-3'}>
            <ShieldCheck className={'h-5 w-5 shrink-0 text-green-700'} aria-hidden={'true'} />
            <div>
              <h2 className={'font-semibold text-green-900'}>Moderation boundary</h2>
              <p className={'mt-1 text-sm text-green-800'}>This view is read-only. Record feedback through the review decision workflow; do not edit Tutor content.</p>
            </div>
          </div>
        </div>
      </section>

      <section className={'grid gap-6 xl:grid-cols-3'}>
        <article className={'rounded-lg border bg-white p-5 shadow-sm'}>
          <div className={'mb-4 flex items-center gap-2'}><BookOpenCheck className={'h-5 w-5 text-green-700'} aria-hidden={'true'} /><h2 className={'font-semibold text-gray-900'}>Curriculum</h2></div>
          <ReadOnlyList items={content.curriculum} emptyLabel={'No curriculum items were supplied for this review.'} />
        </article>
        <article className={'rounded-lg border bg-white p-5 shadow-sm'}>
          <div className={'mb-4 flex items-center gap-2'}><Link2 className={'h-5 w-5 text-green-700'} aria-hidden={'true'} /><h2 className={'font-semibold text-gray-900'}>Resources</h2></div>
          <ReadOnlyList items={content.resources} emptyLabel={'No resource records were supplied for this review.'} />
        </article>
        <article className={'rounded-lg border bg-white p-5 shadow-sm'}>
          <div className={'mb-4 flex items-center gap-2'}><ClipboardList className={'h-5 w-5 text-green-700'} aria-hidden={'true'} /><h2 className={'font-semibold text-gray-900'}>Assignments</h2></div>
          <ReadOnlyList items={content.assignments} emptyLabel={'No assignment records were supplied for this review.'} />
        </article>
      </section>

      <section className={'grid gap-6 lg:grid-cols-[1fr_1.4fr]'}>
        <article className={'rounded-lg border bg-white p-5 shadow-sm'}>
          <h2 className={'font-semibold text-gray-900'}>Completeness checklist</h2>
          <ul className={'mt-4 space-y-3'}>
            {checklist.map((item) => (
              <li key={item.label} className={'flex items-center justify-between gap-4 text-sm'}>
                <span className={'text-gray-700'}>{item.label}</span>
                <span className={item.complete ? 'font-medium text-green-700' : 'font-medium text-orange-800'}>{item.complete ? 'Complete' : 'Needs review'}</span>
              </li>
            ))}
          </ul>
        </article>
        <article className={'rounded-lg border bg-white p-5 shadow-sm'}>
          <div className={'mb-3 flex items-center gap-2'}><FileText className={'h-5 w-5 text-green-700'} aria-hidden={'true'} /><h2 className={'font-semibold text-gray-900'}>Submission notes</h2></div>
          <p className={'whitespace-pre-wrap text-sm leading-6 text-gray-700'}>{course.reviewNotes ?? 'No submission notes were provided.'}</p>
        </article>
      </section>
    </div>
  );
}
