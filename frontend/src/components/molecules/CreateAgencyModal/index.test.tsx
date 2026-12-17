import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { CreateAgencyModal } from './index';

describe('CreateAgencyModal molecule', () => {
  it('validates workspace name and submits form values', () => {
    const onSubmit = vi.fn();
    render(
      <CreateAgencyModal
        isOpen
        isSubmitting={false}
        onClose={vi.fn()}
        onSubmit={onSubmit}
      />
    );

    fireEvent.click(screen.getByRole('button', { name: 'Create Workspace' }));
    expect(screen.getByRole('alert')).toHaveTextContent(
      'Please enter a workspace name.'
    );

    fireEvent.change(screen.getByLabelText('Workspace Name'), {
      target: { value: 'Marigold Events' },
    });
    fireEvent.change(screen.getByLabelText('Agency Brand Name (Optional)'), {
      target: { value: 'Marigold Planners' },
    });
    fireEvent.click(screen.getByRole('button', { name: 'Create Workspace' }));

    expect(onSubmit).toHaveBeenCalledWith({
      name: 'Marigold Events',
      agencyBrandName: 'Marigold Planners',
    });
  });
});
