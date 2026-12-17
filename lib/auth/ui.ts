import { AUTH_NOT_CONFIGURED_MESSAGE } from '@/lib/auth/service';

export function translateAuthError(message: string, t: (key: string) => string) {
  if (message === AUTH_NOT_CONFIGURED_MESSAGE) return t('auth.notConfigured');
  if (message === 'Unable to sign in.') return t('auth.unableToSignIn');
  if (message === 'Your account profile is unavailable.') return t('auth.profileUnavailable');
  return message;
}
