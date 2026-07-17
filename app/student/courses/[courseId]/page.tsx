import RoutePlaceholder from '@/components/shared/RoutePlaceholder';

export default function StudentCourseDetailPage({ params }: { params: { courseId: string } }) {
  return (
    <RoutePlaceholder
      area="Student"
      title="Student Course Details"
      route={`/student/courses/${params.courseId}`}
      componentName="StudentCourseDetailPage"
      description="Show enrolled course details, lessons, resources, assignments, and progress."
      backHref="/student/courses"
    />
  );
}
