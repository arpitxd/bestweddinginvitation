import type { FaqItem } from '@/lib/marketing/landingData';

export interface LandingFaqFooterProps {
  faqs: FaqItem[];
  openFaqIndex: number | null;
  onToggleFaq: (index: number) => void;
}
