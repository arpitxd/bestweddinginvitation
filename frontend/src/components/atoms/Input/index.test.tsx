import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { Input } from './index';

describe('Input atom', () => {
  it('renders accessible label and emits change events', () => {
    const onChange = vi.fn();
    render(
      <Input
        id="email"
        label="Email address"
        placeholder="you@example.com"
        onChange={onChange}
      />
    );

    const input = screen.getByLabelText('Email address');
    fireEvent.change(input, { target: { value: 'priya@example.com' } });

    expect(onChange).toHaveBeenCalledTimes(1);
    expect(input).toHaveAttribute('aria-invalid', 'false');
  });

  it('displays error message and marks input aria-invalid', () => {
    render(
      <Input
        id="email"
        label="Email address"
        error="Please enter a valid email address."
      />
    );

    const input = screen.getByLabelText('Email address');
    expect(input).toHaveAttribute('aria-invalid', 'true');
    expect(screen.getByRole('alert')).toHaveTextContent(
      'Please enter a valid email address.'
    );
  });
});
