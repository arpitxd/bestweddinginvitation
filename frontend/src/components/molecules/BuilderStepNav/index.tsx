'use client';

import type { BuilderStep } from '@/hooks/useInvitationBuilder';
import type { BuilderStepNavProps } from './types';

const STEPS: Array<{ step: BuilderStep; label: string }> = [
  { step: 1, label: '1. Couple & Photos' },
  { step: 2, label: '2. Events' },
  { step: 3, label: '3. Story & Gallery' },
  { step: 4, label: '4. Venue & Audio' },
  { step: 5, label: '5. Link & Branding' },
];

export function BuilderStepNav({
  activeStep,
  onSelectStep,
}: BuilderStepNavProps) {
  return (
    <nav className="ui-builder-steps" aria-label="Builder steps">
      {STEPS.map((item) => {
        const isActive = item.step === activeStep;
        return (
          <button
            key={item.step}
            type="button"
            aria-current={isActive ? 'step' : undefined}
            onClick={() => onSelectStep(item.step)}
            className={`ui-builder-steps__btn ${
              isActive ? 'ui-builder-steps__btn--active' : ''
            }`}
          >
            {item.label}
          </button>
        );
      })}
    </nav>
  );
}
