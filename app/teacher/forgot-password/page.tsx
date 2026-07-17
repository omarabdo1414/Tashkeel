import RoutePlaceholder from '@/components/shared/RoutePlaceholder';

export default function TeacherForgotPasswordPage() {
  return (
    <RoutePlaceholder
      area="Teacher"
      title="Teacher Password Recovery"
      route="/teacher/forgot-password"
      componentName="TeacherForgotPasswordPage"
      description="Let teachers request a password reset link and recover account access."
      backHref="/teacher/signin"
    />
  );
}
