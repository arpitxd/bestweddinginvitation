import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { LandingPageShell } from './index';

describe('LandingPageShell organism', () => {
  it('renders full landing page sections and wires interactive controls', () => {
    const onGuestPreviewNameChange = vi.fn();

    render(
      <LandingPageShell
        guestPreviewName="Rahul Sharma"
        activeDemoTemplate="royal-heritage"
        activeDemoHref="/demo/royal-heritage?to=Rahul%20Sharma"
        pricingAudience="all"
        openFaqIndex={0}
        mobileMenuOpen={false}
        onGuestPreviewNameChange={onGuestPreviewNameChange}
        onSelectDemoTemplate={vi.fn()}
        onSelectPricingAudience={vi.fn()}
        onToggleFaq={vi.fn()}
        onToggleMobileMenu={vi.fn()}
        onCloseMobileMenu={vi.fn()}
      />
    );

    expect(
      screen.getByRole('heading', {
        name: /Create & Launch Your Interactive Wedding Website in 5 Minutes/i,
      })
    ).toBeInTheDocument();
    expect(screen.getByText('Royal Heritage')).toBeInTheDocument();
    expect(screen.getByText('Ivory Minimalist')).toBeInTheDocument();
    expect(screen.getByText('Temple Lotus')).toBeInTheDocument();
    expect(screen.getByText('Planner 5-Pack')).toBeInTheDocument();

    fireEvent.change(screen.getByLabelText('Test ?to= Guest Personalization'), {
      target: { value: 'Ananya' },
    });
    expect(onGuestPreviewNameChange).toHaveBeenCalledWith('Ananya');
  });
});
