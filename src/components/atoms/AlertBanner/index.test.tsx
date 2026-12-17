import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { AlertBanner } from './index';

describe('AlertBanner atom', () => {
  it('renders error alert with role="alert"', () => {
    render(<AlertBanner tone="error" title="Sign-in failed" message="Invalid token" />);

    const alert = screen.getByRole('alert');
    expect(alert).toHaveClass('ui-alert--error');
    expect(alert).toHaveTextContent('Sign-in failed');
    expect(alert).toHaveTextContent('Invalid token');
  });

  it('renders success status with role="status"', () => {
    render(<AlertBanner tone="success" message="Magic link sent!" />);

    const status = screen.getByRole('status');
    expect(status).toHaveClass('ui-alert--success');
    expect(status).toHaveTextContent('Magic link sent!');
  });
});
