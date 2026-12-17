import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { BuilderStepNav } from './index';

describe('BuilderStepNav molecule', () => {
  it('marks active step and navigates when clicked', () => {
    const onSelectStep = vi.fn();
    render(<BuilderStepNav activeStep={1} onSelectStep={onSelectStep} />);

    expect(
      screen.getByRole('button', { name: '1. Couple & Photos' })
    ).toHaveAttribute('aria-current', 'step');

    fireEvent.click(screen.getByRole('button', { name: '2. Events' }));
    expect(onSelectStep).toHaveBeenCalledWith(2);

    fireEvent.click(screen.getByRole('button', { name: '5. Link & Branding' }));
    expect(onSelectStep).toHaveBeenCalledWith(5);
  });
});
