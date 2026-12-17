import { fireEvent, render, screen, within } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { LandingNavbar } from './index';

describe('LandingNavbar molecule', () => {
  it('renders navigation links, auth CTAs, and toggles mobile menu when signed out', () => {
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

  it('shows decluttered My Dashboard + compact Account menu dropdown when authenticated', () => {
    const onSignOut = vi.fn();

    render(
      <LandingNavbar
        mobileMenuOpen={false}
        isAuthenticated
        userDisplayName="arpit1993vijay@gmail.com"
        onSignOut={onSignOut}
        onToggleMobileMenu={vi.fn()}
        onCloseMobileMenu={vi.fn()}
      />
    );

    expect(screen.queryByRole('link', { name: 'Sign In' })).not.toBeInTheDocument();
    expect(
      screen.queryByText('arpit1993vijay@gmail.com')
    ).not.toBeInTheDocument();
    expect(
      screen.queryByRole('button', { name: 'Sign Out' })
    ).not.toBeInTheDocument();

    expect(screen.getByRole('link', { name: 'My Dashboard' })).toHaveAttribute(
      'href',
      '/dashboard'
    );

    const accountTrigger = screen.getByRole('button', { name: 'Account menu' });
    expect(accountTrigger).toHaveAttribute('aria-expanded', 'false');
    expect(within(accountTrigger).getByText('A')).toBeInTheDocument();

    fireEvent.click(accountTrigger);
    expect(accountTrigger).toHaveAttribute('aria-expanded', 'true');

    const menu = screen.getByRole('menu', { name: 'Account options' });
    expect(
      within(menu).getByText('arpit1993vijay@gmail.com')
    ).toBeInTheDocument();
    expect(
      within(menu).getByRole('menuitem', { name: 'Browse Templates' })
    ).toHaveAttribute('href', '/templates');

    fireEvent.click(within(menu).getByRole('menuitem', { name: 'Sign Out' }));
    expect(onSignOut).toHaveBeenCalledTimes(1);
    expect(screen.queryByRole('menu')).not.toBeInTheDocument();
  });

  it('closes the Account menu dropdown on Escape key and outside click', () => {
    render(
      <LandingNavbar
        mobileMenuOpen={false}
        isAuthenticated
        userDisplayName="Meera Kapoor"
        onSignOut={vi.fn()}
        onToggleMobileMenu={vi.fn()}
        onCloseMobileMenu={vi.fn()}
      />
    );

    const accountTrigger = screen.getByRole('button', { name: 'Account menu' });

    fireEvent.click(accountTrigger);
    expect(screen.getByRole('menu')).toBeInTheDocument();

    fireEvent.keyDown(document, { key: 'Escape' });
    expect(screen.queryByRole('menu')).not.toBeInTheDocument();

    fireEvent.click(accountTrigger);
    expect(screen.getByRole('menu')).toBeInTheDocument();

    fireEvent.mouseDown(document.body);
    expect(screen.queryByRole('menu')).not.toBeInTheDocument();
  });

  it('displays full account info and Sign Out inside the mobile/tablet drawer', () => {
    const onSignOut = vi.fn();
    const onCloseMobileMenu = vi.fn();

    render(
      <LandingNavbar
        mobileMenuOpen
        isAuthenticated
        userDisplayName="arpit1993vijay@gmail.com"
        onSignOut={onSignOut}
        onToggleMobileMenu={vi.fn()}
        onCloseMobileMenu={onCloseMobileMenu}
      />
    );

    const mobileNav = screen.getByRole('navigation', {
      name: 'Mobile navigation',
    });
    expect(
      within(mobileNav).getByText('arpit1993vijay@gmail.com')
    ).toBeInTheDocument();

    fireEvent.click(
      within(mobileNav).getByRole('button', { name: 'Sign Out' })
    );
    expect(onCloseMobileMenu).toHaveBeenCalledTimes(1);
    expect(onSignOut).toHaveBeenCalledTimes(1);
  });
});
