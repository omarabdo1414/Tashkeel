import RoutePlaceholder from '@/components/shared/RoutePlaceholder';

export default async function PublicCourseDetailPage({
  params,
}: {
  params: Promise<{ courseId: string }>;
}) {
  const { courseId } = await params;

  return (
    <RoutePlaceholder
      area="Public"
      title="Course Details"
      route={`/courses/${courseId}`}
      componentName="PublicCourseDetailPage"
      description="Show course overview, syllabus, instructor details, pricing, previews, and enrollment actions."
      backHref="/courses"
    />
  );
}
