import type { PricingAudienceFilter } from '@/hooks/useLandingPage';
import type { TemplateId } from '@/types/invitation';

export interface LandingPageShellProps {
  guestPreviewName: string;
  activeDemoTemplate: TemplateId;
  activeDemoHref: string;
  pricingAudience: PricingAudienceFilter;
  openFaqIndex: number | null;
  mobileMenuOpen: boolean;
  isAuthenticated?: boolean;
  userDisplayName?: string | null;
  isSigningOut?: boolean;
  onSignOut?: () => void;
  onGuestPreviewNameChange: (name: string) => void;
  onSelectDemoTemplate: (templateId: TemplateId) => void;
  onSelectPricingAudience: (audience: PricingAudienceFilter) => void;
  onToggleFaq: (index: number) => void;
  onToggleMobileMenu: () => void;
  onCloseMobileMenu: () => void;
}
