import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { LandingNavbar } from './index';

describe('LandingNavbar molecule', () => {
  it('renders navigation links, auth CTAs, and toggles mobile menu', () => {
    const onToggle = vi.fn();

    render(
      <LandingNavbar
        mobileMenuOpen={false}
        onToggleMobileMenu={onToggle}
        onCloseMobileMenu={vi.fn()}
      />
    );

    expect(screen.getByText('BestWeddingInvitation')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Templates' })).toHaveAttribute(
      'href',
      '/templates'
    );
    expect(screen.getByRole('link', { name: 'Sign In' })).toHaveAttribute(
      'href',
      '/login'
    );
    expect(
      screen.getByRole('link', { name: 'Start Building Free' })
    ).toHaveAttribute('href', '/dashboard');

    fireEvent.click(
      screen.getByRole('button', { name: 'Toggle navigation menu' })
    );
    expect(onToggle).toHaveBeenCalledTimes(1);
  });
});
