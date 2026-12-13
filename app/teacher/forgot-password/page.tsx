import RoutePlaceholder from '@/components/shared/RoutePlaceholder';

export default function TeacherForgotPasswordPage() {
  return (
    <RoutePlaceholder
      area="Teacher"
      title="Teacher Password Recovery"
      route="/teacher/forgot-password"
      componentName="TeacherForgotPasswordPage"
      description="Password recovery is temporarily unavailable until Supabase Auth is configured."
      backHref="/teacher/signin"
    />
  );
}
