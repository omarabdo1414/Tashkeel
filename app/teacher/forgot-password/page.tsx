import PasswordResetForm from '@/components/auth/PasswordResetForm';

export default function TeacherForgotPasswordPage() {
  return <PasswordResetForm role="Teacher" signInHref="/teacher/signin" />;
}
