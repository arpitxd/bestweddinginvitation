import { useCallback, useState } from 'react';
import { useRouter } from 'next/navigation';
import { createBrowserSupabaseClient } from '@/lib/supabase/client';
import { signOutUser } from '@/lib/auth/authService';

export interface UseSignOutReturn {
  isSigningOut: boolean;
  errorMessage: string | null;
  handleSignOut: () => Promise<void>;
}

/**
 * Handles signing out the current Supabase session and routing back to /login.
 */
export function useSignOut(): UseSignOutReturn {
  const router = useRouter();
  const [isSigningOut, setIsSigningOut] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleSignOut = useCallback(async () => {
    setIsSigningOut(true);
    setErrorMessage(null);

    try {
      const supabase = createBrowserSupabaseClient();
      await signOutUser(supabase);
      router.replace('/login');
      router.refresh();
    } catch (error) {
      const message =
        error instanceof Error ? error.message : 'Unable to sign out right now.';
      setErrorMessage(message);
      setIsSigningOut(false);
    }
  }, [router]);

  return {
    isSigningOut,
    errorMessage,
    handleSignOut,
  };
}
