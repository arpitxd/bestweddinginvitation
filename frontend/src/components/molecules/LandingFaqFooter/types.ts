import type { FaqItem } from '@/lib/marketing/landingData';

export interface LandingFaqFooterProps {
  faqs: FaqItem[];
  openFaqIndex: number | null;
  isAuthenticated?: boolean;
  onToggleFaq: (index: number) => void;
}
