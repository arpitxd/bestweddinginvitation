import type { BuilderStep } from '@/hooks/useInvitationBuilder';

export interface BuilderStepNavProps {
  activeStep: BuilderStep;
  onSelectStep: (step: BuilderStep) => void;
}
