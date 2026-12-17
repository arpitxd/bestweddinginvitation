import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { getDemoInvitationBundle } from '@/lib/invite/demoInvitations';
import { InviteRenderer } from './index';

describe('InviteRenderer organism', () => {
  it('applies ?to= personalization on splash, hero, and RSVP guest name field', () => {
    const { invitation, events } = getDemoInvitationBundle('royal-heritage');

    const { container } = render(
      <InviteRenderer
        invitation={invitation}
        events={events}
        guestName="Rahul Sharma"
        mode="demo"
      />
    );

    expect(
      container.querySelector('[data-template="royal-heritage"]')
    ).toBeInTheDocument();
    expect(screen.getByText('Shubh Vivah · Royal Edition')).toBeInTheDocument();
    expect(
      screen.getByText('Crafted with BestWeddingInvitation')
    ).toBeInTheDocument();
    expect(screen.getAllByText('Warmly inviting Rahul Sharma').length).toBeGreaterThanOrEqual(1);

    fireEvent.click(screen.getByRole('button', { name: 'Open Invitation' }));

    expect(screen.getByLabelText('Your Name')).toHaveValue('Rahul Sharma');
    const soundBtn = screen.getByRole('button', { name: 'Sound On' });
    expect(soundBtn).toHaveAttribute('aria-pressed', 'true');

    fireEvent.click(soundBtn);
    expect(screen.getByRole('button', { name: 'Sound Off' })).toHaveAttribute(
      'aria-pressed',
      'false'
    );
  });

  it('renders distinct template components for ivory-minimalist and temple-lotus', () => {
    const ivory = getDemoInvitationBundle('ivory-minimalist');
    const { container: ivoryContainer } = render(
      <InviteRenderer
        invitation={ivory.invitation}
        events={ivory.events}
        mode="demo"
        embeddedPreview
      />
    );
    expect(
      ivoryContainer.querySelector('[data-template="ivory-minimalist"]')
    ).toBeInTheDocument();
    expect(screen.getByText('K & A · Editorial Edition')).toBeInTheDocument();
    expect(screen.getByText('Curated by Atelier Vows & Co.')).toBeInTheDocument();

    const lotus = getDemoInvitationBundle('temple-lotus');
    const { container: lotusContainer } = render(
      <InviteRenderer
        invitation={lotus.invitation}
        events={lotus.events}
        mode="demo"
        embeddedPreview
      />
    );
    expect(
      lotusContainer.querySelector('[data-template="temple-lotus"]')
    ).toBeInTheDocument();
    expect(
      screen.getByText('Subha Muhurtham · Temple Lotus Edition')
    ).toBeInTheDocument();

    const dholakBtn = screen.getByRole('button', {
      name: 'Tap for Shubh Dholak Beat',
    });
    fireEvent.click(dholakBtn);
    expect(
      screen.getByRole('button', { name: 'Tap for Shubh Dholak Beat (1)' })
    ).toBeInTheDocument();
  });

  it('renders distinct custom templates for sunset-vows, coastal-breeze, and nikah-emerald with ?to= greeting', () => {
    const sunset = getDemoInvitationBundle('sunset-vows');
    const { container: sunsetContainer } = render(
      <InviteRenderer
        invitation={sunset.invitation}
        events={sunset.events}
        guestName="Neha Kapoor"
        mode="demo"
        embeddedPreview
      />
    );
    expect(
      sunsetContainer.querySelector('[data-template="sunset-vows"]')
    ).toBeInTheDocument();
    expect(
      screen.getByText('Sunset Vows · Destination Edition')
    ).toBeInTheDocument();
    expect(screen.getByText('Warmly inviting Neha Kapoor')).toBeInTheDocument();

    const coastal = getDemoInvitationBundle('coastal-breeze');
    const { container: coastalContainer } = render(
      <InviteRenderer
        invitation={coastal.invitation}
        events={coastal.events}
        mode="demo"
        embeddedPreview
      />
    );
    expect(
      coastalContainer.querySelector('[data-template="coastal-breeze"]')
    ).toBeInTheDocument();
    expect(
      screen.getByText('Coastal Breeze · Destination Edition')
    ).toBeInTheDocument();

    const nikah = getDemoInvitationBundle('nikah-emerald');
    const { container: nikahContainer } = render(
      <InviteRenderer
        invitation={nikah.invitation}
        events={nikah.events}
        mode="demo"
        embeddedPreview
      />
    );
    expect(
      nikahContainer.querySelector('[data-template="nikah-emerald"]')
    ).toBeInTheDocument();
    expect(
      screen.getByText('Nikah Mubarak · Emerald & Gold Edition')
    ).toBeInTheDocument();
  });

  it('falls back gracefully to default template when template_id is unknown', () => {
    const { invitation, events } = getDemoInvitationBundle('royal-heritage');
    const unknownInvite = {
      ...invitation,
      template_id: 'future-custom-theme',
    };

    render(
      <InviteRenderer
        invitation={unknownInvite}
        events={events}
        mode="demo"
        embeddedPreview
      />
    );

    expect(screen.getByText('Shubh Vivah · Royal Edition')).toBeInTheDocument();
  });
});
