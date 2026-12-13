import { isSupabaseAuthConfigured } from './config';

export const AUTH_NOT_CONFIGURED_MESSAGE =
  'Sign-in is UI-only for now. No account was signed in.';

export const AUTH_NOT_WIRED_MESSAGE =
  'Sign-in is UI-only for now. No account was signed in.';

/**
 * Temporary service boundary for auth UI.
 *
 * This deliberately performs no network request. Supabase credentials and
 * the client implementation belong behind this boundary once Phase 1 wiring
 * is approved and configured.
 */
export function getAuthUnavailableMessage(): string {
  return isSupabaseAuthConfigured()
    ? AUTH_NOT_WIRED_MESSAGE
    : AUTH_NOT_CONFIGURED_MESSAGE;
}
