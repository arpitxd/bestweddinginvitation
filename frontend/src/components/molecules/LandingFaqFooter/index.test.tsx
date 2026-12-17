import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { LANDING_FAQS } from '@/lib/marketing/landingData';
import { LandingFaqFooter } from './index';

describe('LandingFaqFooter molecule', () => {
  it('toggles FAQ items and displays demo footer links', () => {
    const onToggleFaq = vi.fn();

    render(
      <LandingFaqFooter
        faqs={LANDING_FAQS}
        openFaqIndex={0}
        onToggleFaq={onToggleFaq}
      />
    );

    expect(screen.getByText(LANDING_FAQS[0].answer)).toBeInTheDocument();

    fireEvent.click(
      screen.getByRole('button', { name: LANDING_FAQS[1].question })
    );
    expect(onToggleFaq).toHaveBeenCalledWith(1);
    expect(
      screen.getByRole('link', { name: 'Temple Lotus Demo' })
    ).toHaveAttribute('href', '/demo/temple-lotus');
  });
});
