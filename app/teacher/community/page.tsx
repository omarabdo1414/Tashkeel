import RoutePlaceholder from '@/components/shared/RoutePlaceholder';

export default function TeacherCommunityPage() {
  return (
    <RoutePlaceholder
      area="Teacher"
      title="Community"
      route="/teacher/community"
      componentName="TeacherCommunityPage"
      description="Connect with learners, other teachers, announcements, and discussion threads."
      backHref="/teacher/dashboard"
    />
  );
}
