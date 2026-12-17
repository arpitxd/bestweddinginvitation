'use client';

import { motion } from 'framer-motion';
import { AlertBanner } from '@/components/atoms/AlertBanner';
import { BrandLogo } from '@/components/atoms/BrandLogo';
import { BrandHeader } from '@/components/molecules/BrandHeader';
import { GoogleAuthButton } from '@/components/molecules/GoogleAuthButton';
import { MagicLinkForm } from '@/components/molecules/MagicLinkForm';
import type { AuthCardProps } from './types';

export function AuthCard({
  email,
  emailError,
  status,
  activeProvider,
  errorMessage,
  successMessage,
  isConfigured = true,
  onEmailChange,
  onGoogleSignIn,
  onMagicLinkSubmit,
}: AuthCardProps) {
  const isBusy = status === 'submitting' || status === 'redirecting';

  return (
    <motion.section
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25 }}
      aria-label="Sign in"
      className="ui-auth-card"
    >
      <div className="flex justify-center">
        <BrandLogo variant="dark" size="md" />
      </div>

      <BrandHeader
        badgeText="Digital Wedding Invitations"
        title="Sign in to your studio"
        subtitle="Create and manage wedding invitations. A personal workspace is created automatically on your first sign-in."
      />

      {!isConfigured && (
        <AlertBanner
          tone="info"
          title="Supabase setup required"
          message="Add NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY to .env.local to enable authentication."
        />
      )}

      {errorMessage && <AlertBanner tone="error" message={errorMessage} />}
      {successMessage && (
        <AlertBanner
          tone="success"
          title="Check your email"
          message={successMessage}
        />
      )}

      <GoogleAuthButton
        onClick={onGoogleSignIn}
        isLoading={activeProvider === 'google' && isBusy}
        disabled={!isConfigured || (isBusy && activeProvider !== 'google')}
      />

      <div className="ui-auth-card__divider" role="separator">
        <span>or continue with email</span>
      </div>

      <MagicLinkForm
        email={email}
        emailError={emailError}
        isSubmitting={activeProvider === 'magic_link' && isBusy}
        disabled={!isConfigured || (isBusy && activeProvider !== 'magic_link')}
        onEmailChange={onEmailChange}
        onSubmit={onMagicLinkSubmit}
      />

      <p className="ui-auth-card__footer">
        No password needed. We&apos;ll send a secure one-tap sign-in link to your
        inbox.
      </p>
    </motion.section>
  );
}
