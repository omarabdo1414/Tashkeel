import DataTable, { DataTableColumn } from '@/components/shared/DataTable';
import { StudentCourseRow } from '@/types/student';

const courseRows: StudentCourseRow[] = [
  { id: '1', course: 'Full-Stack Web Development', progress: '72%', status: 'In Progress' },
  { id: '2', course: 'AI & Machine Learning', progress: '100%', status: 'Completed' },
  { id: '3', course: 'Mobile App Development', progress: '18%', status: 'In Progress' },
];

const columns: DataTableColumn<StudentCourseRow>[] = [
  { key: 'course', header: 'Course' },
  { key: 'progress', header: 'Progress' },
  {
    key: 'status',
    header: 'Status',
    render: (row) => (
      <span
        className={`rounded-full px-2 py-1 text-xs font-medium ${
          row.status === 'Completed' ? 'bg-green-100 text-green-700' : 'bg-orange-100 text-orange-700'
        }`}
      >
        {row.status}
      </span>
    ),
  },
];

export default function StudentCoursesPanel() {
  return <DataTable rows={courseRows} columns={columns} rowKey={(row) => row.id} />;
}
