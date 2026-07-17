import RoutePlaceholder from '@/components/shared/RoutePlaceholder';

export default function TeacherProfilePage() {
  return (
    <RoutePlaceholder
      area="Teacher"
      title="Profile"
      route="/teacher/profile"
      componentName="TeacherProfilePage"
      description="Edit teaching bio, expertise, experience, profile image, and public instructor details."
      backHref="/teacher/dashboard"
    />
  );
}
