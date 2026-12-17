'use client';

import { useSearchParams } from 'next/navigation';
import { AuthCard } from '@/components/organisms/AuthCard';
import { useAuthActions } from '@/hooks/useAuthActions';

interface LoginViewProps {
  isConfigured: boolean;
}

export function LoginView({ isConfigured }: LoginViewProps) {
  const searchParams = useSearchParams();
  const nextPath = searchParams.get('next') ?? '/dashboard';
  const callbackError = searchParams.get('error');

  const {
    email,
    emailError,
    status,
    activeProvider,
    errorMessage,
    successMessage,
    setEmail,
    handleGoogleSignIn,
    handleMagicLinkSubmit,
  } = useAuthActions({ nextPath });

  return (
    <AuthCard
      email={email}
      emailError={emailError}
      status={status}
      activeProvider={activeProvider}
      errorMessage={errorMessage ?? callbackError}
      successMessage={successMessage}
      isConfigured={isConfigured}
      onEmailChange={setEmail}
      onGoogleSignIn={handleGoogleSignIn}
      onMagicLinkSubmit={handleMagicLinkSubmit}
    />
  );
}
