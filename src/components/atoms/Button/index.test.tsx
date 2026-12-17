import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { Button } from './index';

describe('Button atom', () => {
  it('renders label and handles click events', () => {
    const onClick = vi.fn();
    render(<Button onClick={onClick}>Continue</Button>);

    const button = screen.getByRole('button', { name: 'Continue' });
    fireEvent.click(button);

    expect(onClick).toHaveBeenCalledTimes(1);
    expect(button).toHaveClass('ui-button--primary');
  });

  it('disables interaction and sets aria-busy when loading', () => {
    const onClick = vi.fn();
    render(
      <Button isLoading variant="outline" onClick={onClick}>
        Sending link
      </Button>
    );

    const button = screen.getByRole('button', { name: 'Sending link' });
    expect(button).toBeDisabled();
    expect(button).toHaveAttribute('aria-busy', 'true');
    expect(button).toHaveClass('ui-button--outline');

    fireEvent.click(button);
    expect(onClick).not.toHaveBeenCalled();
  });
});
