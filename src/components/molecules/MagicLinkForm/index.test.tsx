import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { MagicLinkForm } from './index';

describe('MagicLinkForm molecule', () => {
  it('forwards email changes and form submission', () => {
    const onEmailChange = vi.fn();
    const onSubmit = vi.fn();

    render(
      <MagicLinkForm
        email="priya@example.com"
        onEmailChange={onEmailChange}
        onSubmit={onSubmit}
      />
    );

    const input = screen.getByLabelText('Email address');
    fireEvent.change(input, { target: { value: 'arjun@example.com' } });
    expect(onEmailChange).toHaveBeenCalledWith('arjun@example.com');

    fireEvent.submit(input.closest('form')!);
    expect(onSubmit).toHaveBeenCalledTimes(1);
  });

  it('displays validation error passed from hook', () => {
    render(
      <MagicLinkForm
        email="bad"
        emailError="Please enter a valid email address."
        onEmailChange={vi.fn()}
        onSubmit={vi.fn()}
      />
    );

    expect(screen.getByRole('alert')).toHaveTextContent(
      'Please enter a valid email address.'
    );
  });
});
