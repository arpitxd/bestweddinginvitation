import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { getDemoInvitationBundle } from '@/lib/invite/demoInvitations';
import { InvitationCard } from './index';

describe('InvitationCard molecule', () => {
  it('renders status, template, builder/preview/rsvp links, and copy action', () => {
    const { invitation } = getDemoInvitationBundle('royal-heritage');
    const draftInvite = { ...invitation, status: 'draft' as const };
    const onCopyLink = vi.fn();

    render(
      <InvitationCard
        invitation={draftInvite}
        isCopied={false}
        onCopyLink={onCopyLink}
      />
    );

    expect(screen.getByText('Aarav Singhania & Meera Kapoor')).toBeInTheDocument();
    expect(screen.getByText('draft')).toBeInTheDocument();
    expect(screen.getByText('Royal Heritage')).toBeInTheDocument();

    expect(screen.getByRole('link', { name: /Edit in Builder/i })).toHaveAttribute(
      'href',
      `/builder/${draftInvite.id}`
    );
    expect(screen.getByRole('link', { name: /View RSVPs/i })).toHaveAttribute(
      'href',
      `/dashboard/${draftInvite.id}/rsvps`
    );

    fireEvent.click(screen.getByRole('button', { name: /Copy Link/i }));
    expect(onCopyLink).toHaveBeenCalledWith(draftInvite);
  });
});
