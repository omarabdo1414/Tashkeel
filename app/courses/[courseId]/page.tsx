import RoutePlaceholder from '@/components/shared/RoutePlaceholder';

export default function PublicCourseDetailPage({ params }: { params: { courseId: string } }) {
  return (
    <RoutePlaceholder
      area="Public"
      title="Course Details"
      route={`/courses/${params.courseId}`}
      componentName="PublicCourseDetailPage"
      description="Show course overview, syllabus, instructor details, pricing, previews, and enrollment actions."
      backHref="/courses"
    />
  );
}
