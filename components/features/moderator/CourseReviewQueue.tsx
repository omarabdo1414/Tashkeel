import Link from 'next/link';
import { ArrowRight, Clock3 } from 'lucide-react';
import DataTable, { DataTableColumn } from '@/components/shared/DataTable';
import OperationalState from '@/components/shared/OperationalState';
import { getStatusPresentation } from '@/lib/dashboard/status';
import { ModerationStatus } from '@/types/dashboard';

export interface CourseReviewQueueItem {
  id: string;
  title: string;
  tutorName: string;
  submittedAt: string;
  status: ModerationStatus;
  category?: string;
  reviewNotes?: string;
}

interface CourseReviewQueueProps {
  items: CourseReviewQueueItem[];
}

function formatSubmittedAt(value: string) {
  const date = new Date(value);
  return Number.isNaN(date.getTime())
    ? value
    : new Intl.DateTimeFormat('en', { day: 'numeric', month: 'short', year: 'numeric' }).format(date);
}

export default function CourseReviewQueue({ items }: CourseReviewQueueProps) {
  if (items.length === 0) {
    return (
      <OperationalState
        kind={'empty'}
        title={'No courses need review'}
        description={'New course submissions will appear here when they are ready for moderation.'}
      />
    );
  }

  const columns: DataTableColumn<CourseReviewQueueItem>[] = [
    {
      key: 'title',
      header: 'Course',
      render: (course) => (
        <div>
          <p className={'font-medium text-gray-900'}>{course.title}</p>
          {course.category ? <p className={'mt-1 text-xs text-gray-500'}>{course.category}</p> : null}
        </div>
      ),
    },
    { key: 'tutorName', header: 'Tutor' },
    {
      key: 'submittedAt',
      header: 'Submitted',
      render: (course) => <span className={'whitespace-nowrap'}>{formatSubmittedAt(course.submittedAt)}</span>,
    },
    {
      key: 'status',
      header: 'Status',
      render: (course) => {
        const presentation = getStatusPresentation(course.status);
        const toneClass = {
          neutral: 'bg-gray-100 text-gray-700',
          success: 'bg-green-100 text-green-800',
          warning: 'bg-orange-100 text-orange-800',
          destructive: 'bg-red-100 text-red-800',
        }[presentation.tone];

        return <span className={`inline-flex rounded-full px-2.5 py-1 text-xs font-medium ${toneClass}`}>{presentation.label}</span>;
      },
    },
    {
      key: 'id',
      header: 'Review',
      render: (course) => (
        <Link
          href={`/moderator/course-review/${course.id}`}
          className={'inline-flex items-center gap-1 text-sm font-medium text-green-700 hover:text-green-800 focus:outline-none focus:ring-2 focus:ring-green-600 focus:ring-offset-2'}
        >
          Open <ArrowRight className={'h-4 w-4'} aria-hidden={'true'} />
        </Link>
      ),
    },
  ];

  return (
    <section aria-labelledby={'course-review-queue-title'}>
      <h2 id={'course-review-queue-title'} className={'sr-only'}>Course review queue</h2>
      <div className={'mb-4 flex items-center gap-2 text-sm text-gray-600'}>
        <Clock3 className={'h-4 w-4 text-orange-700'} aria-hidden={'true'} />
        Review each submission against its published course requirements.
      </div>
      <DataTable rows={items} columns={columns} rowKey={(course) => course.id} />
    </section>
  );
}
