import { useCallback, useMemo, useState } from 'react';
import { apiFetch } from '@/lib/apiClient';
import {
  signInWithGoogle,
  signInWithMagicLink,
} from '@/lib/auth/authService';
import {
  isValidEmail,
  normalizeEmail,
  sanitizeRedirectPath,
} from '@/lib/auth/validation';
import { getSiteUrl, isInstantMagicLinkEnabled } from '@/lib/env';
import { createBrowserSupabaseClient } from '@/lib/supabase/client';
import type { AuthProvider, AuthStatus } from '@/types/auth';

export interface UseAuthActionsOptions {
  nextPath?: string;
  navigateTo?: (url: string) => void;
}

export interface UseAuthActionsReturn {
  email: string;
  emailError: string | null;
  status: AuthStatus;
  activeProvider: AuthProvider | null;
  errorMessage: string | null;
  successMessage: string | null;
  isSubmitting: boolean;
  setEmail: (value: string) => void;
  clearFeedback: () => void;
  handleGoogleSignIn: () => Promise<void>;
  handleMagicLinkSubmit: () => Promise<void>;
}

/**
 * Encapsulates Google OAuth and Email Magic Link sign-in flows so UI components stay purely presentational.
 */
export function useAuthActions(
  options: UseAuthActionsOptions = {}
): UseAuthActionsReturn {
  const { nextPath, navigateTo } = options;

  const safeNextPath = useMemo(
    () => sanitizeRedirectPath(nextPath, '/dashboard'),
    [nextPath]
  );

  const navigate = useCallback(
    (url: string) => {
      if (navigateTo) {
        navigateTo(url);
        return;
      }
      window.location.assign(url);
    },
    [navigateTo]
  );

  const [email, setEmailState] = useState('');
  const [emailError, setEmailError] = useState<string | null>(null);
  const [status, setStatus] = useState<AuthStatus>('idle');
  const [activeProvider, setActiveProvider] = useState<AuthProvider | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  const clearFeedback = useCallback(() => {
    setEmailError(null);
    setErrorMessage(null);
    setSuccessMessage(null);
    if (status === 'error' || status === 'magic_link_sent') {
      setStatus('idle');
    }
  }, [status]);

  const setEmail = useCallback((value: string) => {
    setEmailState(value);
    setEmailError(null);
    setErrorMessage(null);
  }, []);

  const handleGoogleSignIn = useCallback(async () => {
    setEmailError(null);
    setErrorMessage(null);
    setSuccessMessage(null);
    setActiveProvider('google');
    setStatus('redirecting');

    try {
      const supabase = createBrowserSupabaseClient();
      await signInWithGoogle(supabase, safeNextPath);
    } catch (error) {
      const message =
        error instanceof Error
          ? error.message
          : 'Unable to sign in with Google right now.';
      setErrorMessage(message);
      setStatus('error');
      setActiveProvider(null);
    }
  }, [safeNextPath]);

  const handleMagicLinkSubmit = useCallback(async () => {
    const normalized = normalizeEmail(email);

    if (!isValidEmail(normalized)) {
      setEmailError('Please enter a valid email address.');
      return;
    }

    setEmailError(null);
    setErrorMessage(null);
    setSuccessMessage(null);
    setActiveProvider('magic_link');
    setStatus('submitting');

    try {
      if (isInstantMagicLinkEnabled()) {
        setStatus('redirecting');
        const response = await apiFetch('/api/auth/instant-magic-link', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            email: normalized,
            nextPath: safeNextPath,
            frontendOrigin: getSiteUrl(),
          }),
        });

        const payload = (await response.json().catch(() => null)) as {
          ok?: boolean;
          callbackUrl?: string;
          error?: string;
        } | null;

        if (!response.ok || !payload?.ok || !payload.callbackUrl) {
          throw new Error(
            payload?.error ?? 'Unable to open instant magic link right now.'
          );
        }

        navigate(payload.callbackUrl);
        return;
      }

      const supabase = createBrowserSupabaseClient();
      await signInWithMagicLink(supabase, normalized, safeNextPath);
      setStatus('magic_link_sent');
      setSuccessMessage(
        `Magic link sent to ${normalized}. Check your inbox to finish signing in.`
      );
      setActiveProvider(null);
    } catch (error) {
      const message =
        error instanceof Error
          ? error.message
          : 'Unable to send magic link right now.';
      setErrorMessage(message);
      setStatus('error');
      setActiveProvider(null);
    }
  }, [email, navigate, safeNextPath]);

  return {
    email,
    emailError,
    status,
    activeProvider,
    errorMessage,
    successMessage,
    isSubmitting: status === 'submitting' || status === 'redirecting',
    setEmail,
    clearFeedback,
    handleGoogleSignIn,
    handleMagicLinkSubmit,
  };
}
