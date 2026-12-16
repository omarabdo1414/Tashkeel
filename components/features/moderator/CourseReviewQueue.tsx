import Link from 'next/link';
import { ArrowRight, Clock3 } from 'lucide-react';
import DataTable, { DataTableColumn } from '@/components/shared/DataTable';
import OperationalState from '@/components/shared/OperationalState';
import type { ReviewQueueItem } from '@/types/dashboard';

export type CourseReviewQueueItem = ReviewQueueItem;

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
    {
      key: 'createdAt',
      header: 'Created',
      render: (course) => <span className={'whitespace-nowrap'}>{formatSubmittedAt(course.createdAt)}</span>,
    },
    {
      key: 'status',
      header: 'Status',
      render: (course) => {
        return <span className={'inline-flex rounded-full bg-muted px-2.5 py-1 text-xs font-medium capitalize text-muted-foreground'}>{course.status.replace('_', ' ')}</span>;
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
        Draft and coming-soon courses from the database.
      </div>
      <DataTable rows={items} columns={columns} rowKey={(course) => course.id} />
    </section>
  );
}
