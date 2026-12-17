import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { getDemoInvitationBundle } from '@/lib/invite/demoInvitations';
import { BuilderPreviewPane } from './index';

describe('BuilderPreviewPane molecule', () => {
  it('switches between mobile 375px and desktop frames and renders live invite content', () => {
    const { invitation, events } = getDemoInvitationBundle('royal-heritage');
    const onChangeDevice = vi.fn();

    const { rerender } = render(
      <BuilderPreviewPane
        invitation={invitation}
        events={events}
        previewDevice="mobile"
        onChangeDevice={onChangeDevice}
      />
    );

    expect(screen.getByTestId('builder-preview-frame')).toHaveClass(
      'ui-builder-preview__frame--mobile'
    );
    expect(
      screen.getByRole('heading', {
        level: 1,
        name: /Aarav Singhania & Meera Kapoor/i,
      })
    ).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /Desktop/i }));
    expect(onChangeDevice).toHaveBeenCalledWith('desktop');

    rerender(
      <BuilderPreviewPane
        invitation={invitation}
        events={events}
        previewDevice="desktop"
        onChangeDevice={onChangeDevice}
      />
    );

    expect(screen.getByTestId('builder-preview-frame')).toHaveClass(
      'ui-builder-preview__frame--desktop'
    );
  });
});
