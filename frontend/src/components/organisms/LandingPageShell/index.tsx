'use client';

import { ComparisonPricingSection } from '@/components/molecules/ComparisonPricingSection';
import { LandingFaqFooter } from '@/components/molecules/LandingFaqFooter';
import { LandingHero } from '@/components/molecules/LandingHero';
import { LandingNavbar } from '@/components/molecules/LandingNavbar';
import { TemplateShowcaseSection } from '@/components/molecules/TemplateShowcaseSection';
import {
  COMPARISON_ROWS,
  HOW_IT_WORKS_STEPS,
  LANDING_FAQS,
  PLANNER_BENEFITS,
  PRICING_PLANS,
  TEMPLATE_SHOWCASE_ITEMS,
} from '@/lib/marketing/landingData';
import type { LandingPageShellProps } from './types';

export function LandingPageShell({
  guestPreviewName,
  activeDemoTemplate,
  activeDemoHref,
  pricingAudience,
  openFaqIndex,
  mobileMenuOpen,
  isAuthenticated = false,
  userDisplayName = null,
  isSigningOut = false,
  onSignOut,
  onGuestPreviewNameChange,
  onSelectDemoTemplate,
  onSelectPricingAudience,
  onToggleFaq,
  onToggleMobileMenu,
  onCloseMobileMenu,
}: LandingPageShellProps) {
  return (
    <div className="ui-landing-page">
      <LandingNavbar
        mobileMenuOpen={mobileMenuOpen}
        isAuthenticated={isAuthenticated}
        userDisplayName={userDisplayName}
        isSigningOut={isSigningOut}
        onSignOut={onSignOut}
        onToggleMobileMenu={onToggleMobileMenu}
        onCloseMobileMenu={onCloseMobileMenu}
      />

      <main>
        <LandingHero
          guestPreviewName={guestPreviewName}
          activeDemoTemplate={activeDemoTemplate}
          activeDemoHref={activeDemoHref}
          onGuestPreviewNameChange={onGuestPreviewNameChange}
          onSelectDemoTemplate={onSelectDemoTemplate}
        />

        <TemplateShowcaseSection
          items={TEMPLATE_SHOWCASE_ITEMS}
          guestPreviewName={guestPreviewName}
        />

        <ComparisonPricingSection
          steps={HOW_IT_WORKS_STEPS}
          plannerBenefits={PLANNER_BENEFITS}
          comparisonRows={COMPARISON_ROWS}
          pricingPlans={PRICING_PLANS}
          pricingAudience={pricingAudience}
          onSelectPricingAudience={onSelectPricingAudience}
        />
      </main>

      <LandingFaqFooter
        faqs={LANDING_FAQS}
        openFaqIndex={openFaqIndex}
        isAuthenticated={isAuthenticated}
        onToggleFaq={onToggleFaq}
      />
    </div>
  );
}
