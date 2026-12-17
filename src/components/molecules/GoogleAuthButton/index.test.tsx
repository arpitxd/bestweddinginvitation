import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { GoogleAuthButton } from './index';

describe('GoogleAuthButton molecule', () => {
  it('invokes onClick when pressed', () => {
    const onClick = vi.fn();
    render(<GoogleAuthButton onClick={onClick} />);

    fireEvent.click(screen.getByRole('button', { name: 'Continue with Google' }));
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it('respects loading state', () => {
    const onClick = vi.fn();
    render(<GoogleAuthButton onClick={onClick} isLoading />);

    const button = screen.getByRole('button', { name: 'Continue with Google' });
    expect(button).toBeDisabled();
  });
});
