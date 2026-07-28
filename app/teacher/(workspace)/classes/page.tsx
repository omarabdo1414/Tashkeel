import RoutePlaceholder from '@/components/shared/RoutePlaceholder';

export default function TeacherClassesPage() {
  return (
    <RoutePlaceholder
      area="Teacher"
      title="My Classes"
      route="/teacher/classes"
      componentName="TeacherClassesPage"
      description="Show active classes, students, upcoming sessions, and class management actions."
      backHref="/teacher/dashboard"
    />
  );
}
