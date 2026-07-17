import RoutePlaceholder from '@/components/shared/RoutePlaceholder';

export default function AdminCoursesPage() {
  return (
    <RoutePlaceholder
      area="Admin"
      title="Courses Management"
      route="/admin/courses"
      componentName="AdminCoursesPage"
      description="Review, publish, edit, and organize all platform courses."
      backHref="/admin"
    />
  );
}
