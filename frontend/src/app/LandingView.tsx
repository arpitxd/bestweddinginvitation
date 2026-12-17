'use client';

import { LandingPageShell } from '@/components/organisms/LandingPageShell';
import { useLandingPage } from '@/hooks/useLandingPage';

export function LandingView() {
  const landing = useLandingPage();

  return (
    <LandingPageShell
      guestPreviewName={landing.guestPreviewName}
      activeDemoTemplate={landing.activeDemoTemplate}
      activeDemoHref={landing.activeDemoHref}
      pricingAudience={landing.pricingAudience}
      openFaqIndex={landing.openFaqIndex}
      mobileMenuOpen={landing.mobileMenuOpen}
      onGuestPreviewNameChange={landing.setGuestPreviewName}
      onSelectDemoTemplate={landing.setActiveDemoTemplate}
      onSelectPricingAudience={landing.setPricingAudience}
      onToggleFaq={landing.toggleFaq}
      onToggleMobileMenu={landing.toggleMobileMenu}
      onCloseMobileMenu={landing.closeMobileMenu}
    />
  );
}
