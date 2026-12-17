'use client';

import { useRouter } from 'next/navigation';
import { LandingPageShell } from '@/components/organisms/LandingPageShell';
import { useLandingPage } from '@/hooks/useLandingPage';

export interface LandingViewProps {
  initialIsAuthenticated?: boolean;
  initialUserDisplayName?: string | null;
}

export function LandingView({
  initialIsAuthenticated = false,
  initialUserDisplayName = null,
}: LandingViewProps) {
  const router = useRouter();
  const landing = useLandingPage({
    initialIsAuthenticated,
    initialUserDisplayName,
    onSignedOut: () => {
      router.refresh();
    },
  });

  return (
    <LandingPageShell
      guestPreviewName={landing.guestPreviewName}
      activeDemoTemplate={landing.activeDemoTemplate}
      activeDemoHref={landing.activeDemoHref}
      pricingAudience={landing.pricingAudience}
      openFaqIndex={landing.openFaqIndex}
      mobileMenuOpen={landing.mobileMenuOpen}
      isAuthenticated={landing.isAuthenticated}
      userDisplayName={landing.userDisplayName}
      isSigningOut={landing.isSigningOut}
      onSignOut={() => void landing.handleSignOut()}
      onGuestPreviewNameChange={landing.setGuestPreviewName}
      onSelectDemoTemplate={landing.setActiveDemoTemplate}
      onSelectPricingAudience={landing.setPricingAudience}
      onToggleFaq={landing.toggleFaq}
      onToggleMobileMenu={landing.toggleMobileMenu}
      onCloseMobileMenu={landing.closeMobileMenu}
    />
  );
}
