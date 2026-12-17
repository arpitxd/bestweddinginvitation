import type { TemplateId } from '@/types/invitation';

export interface LandingHeroProps {
  guestPreviewName: string;
  activeDemoTemplate: TemplateId;
  activeDemoHref: string;
  onGuestPreviewNameChange: (name: string) => void;
  onSelectDemoTemplate: (templateId: TemplateId) => void;
}
