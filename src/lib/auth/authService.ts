import type { SupabaseClient } from '@supabase/supabase-js';
import { getSiteUrl } from '@/lib/env';
import { normalizeEmail, sanitizeRedirectPath } from '@/lib/auth/validation';

export function buildAuthCallbackUrl(nextPath = '/dashboard'): string {
  const safeNext = sanitizeRedirectPath(nextPath, '/dashboard');
  const baseUrl = getSiteUrl();
  return `${baseUrl}/auth/callback?next=${encodeURIComponent(safeNext)}`;
}

export async function signInWithGoogle(
  supabase: SupabaseClient,
  nextPath = '/dashboard'
): Promise<void> {
  const redirectTo = buildAuthCallbackUrl(nextPath);
  const { error } = await supabase.auth.signInWithOAuth({
    provider: 'google',
    options: {
      redirectTo,
      queryParams: {
        access_type: 'offline',
        prompt: 'consent',
      },
    },
  });

  if (error) {
    throw new Error(error.message);
  }
}

export async function signInWithMagicLink(
  supabase: SupabaseClient,
  email: string,
  nextPath = '/dashboard'
): Promise<void> {
  const normalizedEmail = normalizeEmail(email);
  const emailRedirectTo = buildAuthCallbackUrl(nextPath);

  const { error } = await supabase.auth.signInWithOtp({
    email: normalizedEmail,
    options: {
      emailRedirectTo,
    },
  });

  if (error) {
    throw new Error(error.message);
  }
}

export async function signOutUser(supabase: SupabaseClient): Promise<void> {
  const { error } = await supabase.auth.signOut();
  if (error) {
    throw new Error(error.message);
  }
}
