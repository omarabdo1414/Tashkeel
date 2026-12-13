import PasswordResetForm from '@/components/auth/PasswordResetForm';

export default function StudentForgotPasswordPage() {
  return <PasswordResetForm role="Student" signInHref="/student/signin" />;
}
