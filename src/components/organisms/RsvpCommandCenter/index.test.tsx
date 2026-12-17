import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { getDemoInvitationBundle } from '@/lib/invite/demoInvitations';
import { computeRsvpSummary } from '@/lib/rsvps/rsvpAnalytics';
import type { RsvpRecord } from '@/types/invitation';
import { RsvpCommandCenter } from './index';

describe('RsvpCommandCenter organism', () => {
  it('renders RSVP table, filter buttons, and CSV export trigger', () => {
    const { invitation, events } = getDemoInvitationBundle('royal-heritage');
    const rsvps: RsvpRecord[] = [
      {
        id: 'r1',
        invitation_id: invitation.id,
        guest_name: 'Rahul Sharma',
        status: 'attending',
        adults_count: 2,
        children_count: 1,
        attending_event_ids: [events[0].id],
        message: 'Congratulations!',
        created_at: '2026-12-16T00:00:00Z',
      },
    ];

    const onChangeFilter = vi.fn();
    const onExportCsv = vi.fn();

    render(
      <RsvpCommandCenter
        invitation={invitation}
        events={events}
        summary={computeRsvpSummary(rsvps, events)}
        filteredRsvps={rsvps}
        filter="all"
        coupleTitle="Aarav Singhania & Meera Kapoor"
        baseUrl="http://localhost:3000"
        guestNameInput=""
        guestPhoneInput=""
        previewGeneratedUrl=""
        previewWhatsAppUrl=""
        isSavingLink={false}
        linkError={null}
        copiedUrl={null}
        guestLinks={[]}
        onChangeFilter={onChangeFilter}
        onExportCsv={onExportCsv}
        onGuestNameChange={vi.fn()}
        onGuestPhoneChange={vi.fn()}
        onSaveGuestLink={vi.fn()}
        onCopyUrl={vi.fn()}
      />
    );

    expect(screen.getByText('Rahul Sharma')).toBeInTheDocument();
    expect(screen.getByText('2A + 1C')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /Attending \(1\)/i }));
    expect(onChangeFilter).toHaveBeenCalledWith('attending');

    fireEvent.click(screen.getByRole('button', { name: /Export CSV/i }));
    expect(onExportCsv).toHaveBeenCalledTimes(1);
  });
});
