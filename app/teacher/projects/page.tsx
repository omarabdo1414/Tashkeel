import RoutePlaceholder from '@/components/shared/RoutePlaceholder';

export default function TeacherProjectsPage() {
  return (
    <RoutePlaceholder
      area="Teacher"
      title="Student Projects"
      route="/teacher/projects"
      componentName="TeacherProjectsPage"
      description="Review student submissions, grades, feedback, and revision requests."
      backHref="/teacher/dashboard"
    />
  );
}
