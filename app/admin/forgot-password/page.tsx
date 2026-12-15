import PasswordResetForm from '@/components/auth/PasswordResetForm';

export default function AdminForgotPasswordPage() {
  return <PasswordResetForm role="Admin" signInHref="/admin/signin" />;
}
