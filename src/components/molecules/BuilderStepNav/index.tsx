'use client';

import type { BuilderStep } from '@/hooks/useInvitationBuilder';
import type { BuilderStepNavProps } from './types';

const STEPS: Array<{ step: BuilderStep; label: string }> = [
  { step: 1, label: '1. Template & Slug' },
  { step: 2, label: '2. Couple & Photos' },
  { step: 3, label: '3. Events' },
  { step: 4, label: '4. Story & Gallery' },
  { step: 5, label: '5. Venue & Audio' },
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
