import RoutePlaceholder from '@/components/shared/RoutePlaceholder';

export default function StudentForgotPasswordPage() {
  return (
    <RoutePlaceholder
      area="Student"
      title="Student Password Recovery"
      route="/student/forgot-password"
      componentName="StudentForgotPasswordPage"
      description="Password recovery is temporarily unavailable until Supabase Auth is configured."
      backHref="/student/signin"
    />
  );
}
