import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import {
  COMPARISON_ROWS,
  HOW_IT_WORKS_STEPS,
  PLANNER_BENEFITS,
  PRICING_PLANS,
} from '@/lib/marketing/landingData';
import { ComparisonPricingSection } from './index';

describe('ComparisonPricingSection molecule', () => {
  it('renders comparison table, pricing tiers, and audience filter', () => {
    const onSelectAudience = vi.fn();

    render(
      <ComparisonPricingSection
        steps={HOW_IT_WORKS_STEPS}
        plannerBenefits={PLANNER_BENEFITS}
        comparisonRows={COMPARISON_ROWS}
        pricingPlans={PRICING_PLANS}
        pricingAudience="all"
        onSelectPricingAudience={onSelectAudience}
      />
    );

    expect(screen.getAllByText('₹1,999').length).toBeGreaterThanOrEqual(1);
    expect(screen.getAllByText('₹2,999').length).toBeGreaterThanOrEqual(1);
    expect(screen.getAllByText('₹3,999').length).toBeGreaterThanOrEqual(1);
    expect(screen.getByText('₹6,999')).toBeInTheDocument();
    expect(screen.getByText('5 minutes self-serve')).toBeInTheDocument();

    fireEvent.click(
      screen.getByRole('button', { name: 'For Wedding Planners' })
    );
    expect(onSelectAudience).toHaveBeenCalledWith('planners');
  });
});
