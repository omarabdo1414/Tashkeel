import PasswordResetForm from '@/components/auth/PasswordResetForm';

export default function ModeratorForgotPasswordPage() {
  return <PasswordResetForm role="Moderator" signInHref="/moderator/signin" />;
}
