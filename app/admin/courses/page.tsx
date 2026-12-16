import RecordList from '@/components/shared/RecordList';
import OperationalState from '@/components/shared/OperationalState';
import { dashboardService } from '@/lib/dashboard/service';

export default async function AdminCoursesPage() {
  let courses;
  try {
    courses = await dashboardService.listAdminCourses();
  } catch {
    courses = null;
  }
  if (!courses) return <OperationalState kind="error" title="Course records unavailable" message="Could not load courses from Supabase." />;
  return (
    <RecordList
      title="Courses"
      description="Course records from Supabase. Lesson editing is not available in this MVP slice."
      emptyDescription="No course records are present."
      rows={courses}
      columns={[
        { key: 'title', header: 'Course' },
        { key: 'slug', header: 'Slug' },
        { key: 'category', header: 'Category', render: ({ category }) => category || 'Not set' },
        { key: 'status', header: 'Status', render: ({ status }) => status.replace('_', ' ') },
        { key: 'priceEgp', header: 'Price (EGP)', render: ({ priceEgp }) => priceEgp === null ? 'Not set' : priceEgp.toLocaleString('en-EG') },
        { key: 'updatedAt', header: 'Updated', render: ({ updatedAt }) => new Date(updatedAt).toLocaleDateString() },
      ]}
    />
  );
}
