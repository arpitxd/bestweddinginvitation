import type { AuthProvider, AuthStatus } from '@/types/auth';

export interface AuthCardProps {
  email: string;
  emailError: string | null;
  status: AuthStatus;
  activeProvider: AuthProvider | null;
  errorMessage: string | null;
  successMessage: string | null;
  isConfigured?: boolean;
  onEmailChange: (value: string) => void;
  onGoogleSignIn: () => void;
  onMagicLinkSubmit: () => void;
}
