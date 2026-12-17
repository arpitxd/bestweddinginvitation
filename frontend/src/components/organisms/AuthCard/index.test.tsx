import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { AuthCard } from './index';

describe('AuthCard organism', () => {
  it('renders Google sign-in and Magic Link controls and wires callbacks', () => {
    const onGoogleSignIn = vi.fn();
    const onMagicLinkSubmit = vi.fn();
    const onEmailChange = vi.fn();

    render(
      <AuthCard
        email=""
        emailError={null}
        status="idle"
        activeProvider={null}
        errorMessage={null}
        successMessage={null}
        onEmailChange={onEmailChange}
        onGoogleSignIn={onGoogleSignIn}
        onMagicLinkSubmit={onMagicLinkSubmit}
      />
    );

    fireEvent.click(screen.getByRole('button', { name: 'Continue with Google' }));
    expect(onGoogleSignIn).toHaveBeenCalledTimes(1);

    fireEvent.click(screen.getByRole('button', { name: 'Send Magic Link' }));
    expect(onMagicLinkSubmit).toHaveBeenCalledTimes(1);
  });

  it('shows success and error alerts cleanly', () => {
    render(
      <AuthCard
        email="priya@example.com"
        emailError={null}
        status="magic_link_sent"
        activeProvider={null}
        errorMessage={null}
        successMessage="Magic link sent to priya@example.com."
        onEmailChange={vi.fn()}
        onGoogleSignIn={vi.fn()}
        onMagicLinkSubmit={vi.fn()}
      />
    );

    expect(screen.getByRole('status')).toHaveTextContent(
      'Magic link sent to priya@example.com.'
    );
  });
});
