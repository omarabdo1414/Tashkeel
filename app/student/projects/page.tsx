import RoutePlaceholder from '@/components/shared/RoutePlaceholder';

export default function StudentProjectsPage() {
  return (
    <RoutePlaceholder
      area="Student"
      title="Projects"
      route="/student/projects"
      componentName="StudentProjectsPage"
      description="Manage project submissions, feedback, grades, and revision status."
      backHref="/student/dashboard"
    />
  );
}
