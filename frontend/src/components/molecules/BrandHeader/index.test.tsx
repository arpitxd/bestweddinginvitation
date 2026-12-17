import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { BrandHeader } from './index';

describe('BrandHeader molecule', () => {
  it('renders title, subtitle, and optional badge', () => {
    render(
      <BrandHeader
        badgeText="Wedding Invitations"
        title="Welcome back"
        subtitle="Sign in to manage your celebrations."
      />
    );

    expect(screen.getByText('Wedding Invitations')).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Welcome back' })).toBeInTheDocument();
    expect(screen.getByText('Sign in to manage your celebrations.')).toBeInTheDocument();
  });
});
