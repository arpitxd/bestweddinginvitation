import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { LandingHero } from './index';

describe('LandingHero molecule', () => {
  it('updates personalized ?to= greeting preview and links directly to demo', () => {
    const onGuestChange = vi.fn();

    render(
      <LandingHero
        guestPreviewName="Priya Nair"
        activeDemoTemplate="royal-heritage"
        activeDemoHref="/demo/royal-heritage?to=Priya%20Nair"
        onGuestPreviewNameChange={onGuestChange}
        onSelectDemoTemplate={vi.fn()}
      />
    );

    expect(screen.getByText('Warmly inviting Priya Nair')).toBeInTheDocument();
    expect(
      screen.getByRole('link', { name: 'Browse Templates' })
    ).toHaveAttribute('href', '/templates');
    expect(
      screen.getByRole('link', { name: /Open Demo as Priya Nair/i })
    ).toHaveAttribute('href', '/demo/royal-heritage?to=Priya%20Nair');

    fireEvent.change(screen.getByLabelText('Test ?to= Guest Personalization'), {
      target: { value: 'Vikram Iyer' },
    });
    expect(onGuestChange).toHaveBeenCalledWith('Vikram Iyer');
  });
});
