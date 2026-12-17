import type { PricingAudienceFilter } from '@/hooks/useLandingPage';
import type {
  ComparisonRow,
  HowItWorksStep,
  PlannerBenefitItem,
  PricingPlanCard,
} from '@/lib/marketing/landingData';

export interface ComparisonPricingSectionProps {
  steps: HowItWorksStep[];
  plannerBenefits: PlannerBenefitItem[];
  comparisonRows: ComparisonRow[];
  pricingPlans: PricingPlanCard[];
  pricingAudience: PricingAudienceFilter;
  onSelectPricingAudience: (audience: PricingAudienceFilter) => void;
}
