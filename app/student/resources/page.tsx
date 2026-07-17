import RoutePlaceholder from '@/components/shared/RoutePlaceholder';

export default function StudentResourcesPage() {
  return (
    <RoutePlaceholder
      area="Student"
      title="Resources"
      route="/student/resources"
      componentName="StudentResourcesPage"
      description="Collect PDFs, links, guides, starter files, and lesson attachments."
      backHref="/student/dashboard"
    />
  );
}
