import RoutePlaceholder from '@/components/shared/RoutePlaceholder';

export default function StudentForgotPasswordPage() {
  return (
    <RoutePlaceholder
      area="Student"
      title="Student Password Recovery"
      route="/student/forgot-password"
      componentName="StudentForgotPasswordPage"
      description="Let students request a password reset link and recover account access."
      backHref="/student/signin"
    />
  );
}
