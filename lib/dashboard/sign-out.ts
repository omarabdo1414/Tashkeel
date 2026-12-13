'use client';

/**
 * Dashboard shells use one boundary so the real Supabase sign-out call can be
 * added in one place. Until Supabase is configured, there is no local session
 * or legacy cookie to clear; navigation is deliberately fail-closed.
 */
export function signOutDashboard(destination = '/') {
  window.location.assign(destination);
}
