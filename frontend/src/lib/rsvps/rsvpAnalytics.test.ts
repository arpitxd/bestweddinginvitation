import { describe, expect, it } from 'vitest';
import { getDemoInvitationBundle } from '@/lib/invite/demoInvitations';
import {
  buildGuestInviteLink,
  buildGuestWhatsAppUrl,
  buildRsvpsCsv,
  computeRsvpSummary,
  escapeCsvCell,
  filterRsvps,
} from '@/lib/rsvps/rsvpAnalytics';
import type { RsvpRecord } from '@/types/invitation';

describe('rsvpAnalytics utilities', () => {
  const { invitation, events } = getDemoInvitationBundle('royal-heritage');
  const sampleRsvps: RsvpRecord[] = [
    {
      id: 'r1',
      invitation_id: invitation.id,
      guest_name: 'Sharma, Rahul',
      status: 'attending',
      adults_count: 2,
      children_count: 1,
      attending_event_ids: [events[0].id, events[2].id],
      message: 'Said "See you soon!"\nWarm wishes',
      created_at: '2026-12-16T10:00:00Z',
    },
    {
      id: 'r2',
      invitation_id: invitation.id,
      guest_name: '=CMD() Priya',
      status: 'declined',
      adults_count: 0,
      children_count: 0,
      attending_event_ids: [],
      message: null,
      created_at: '2026-12-16T11:00:00Z',
    },
  ];

  it('computes summary stats and event-by-event headcount', () => {
    const summary = computeRsvpSummary(sampleRsvps, events);

    expect(summary.totalResponses).toBe(2);
    expect(summary.attendingResponses).toBe(1);
    expect(summary.declinedResponses).toBe(1);
    expect(summary.confirmedAdults).toBe(2);
    expect(summary.confirmedChildren).toBe(1);
    expect(summary.totalConfirmedHeadcount).toBe(3);

    expect(summary.eventBreakdown[0].guestCount).toBe(3);
    expect(summary.eventBreakdown[1].guestCount).toBe(0);
    expect(summary.eventBreakdown[2].guestCount).toBe(3);

    expect(filterRsvps(sampleRsvps, 'attending')).toHaveLength(1);
    expect(filterRsvps(sampleRsvps, 'declined')).toHaveLength(1);
  });

  it('escapes commas, quotes, newlines, and formula prefixes in CSV export', () => {
    expect(escapeCsvCell('Sharma, Rahul')).toBe('"Sharma, Rahul"');
    expect(escapeCsvCell('Said "Hi"')).toBe('"Said ""Hi"""');
    expect(escapeCsvCell('=SUM(A1:A2)')).toBe("'=SUM(A1:A2)");

    const csv = buildRsvpsCsv(sampleRsvps, events);
    expect(csv).toContain('"Sharma, Rahul"');
    expect(csv).toContain('"Said ""See you soon!""\nWarm wishes"');
    expect(csv).toContain("'=CMD() Priya");
  });

  it('generates personalized ?to= links for published vs draft invites and WhatsApp URLs', () => {
    const liveLink = buildGuestInviteLink(
      'https://bestweddinginvitation.com/',
      { ...invitation, status: 'published' },
      'Rahul Sharma'
    );
    expect(liveLink).toBe(
      `https://bestweddinginvitation.com/i/${invitation.slug}?to=Rahul%20Sharma`
    );

    const draftLink = buildGuestInviteLink(
      'https://bestweddinginvitation.com',
      { ...invitation, status: 'draft' },
      'Rahul Sharma'
    );
    expect(draftLink).toBe(
      `https://bestweddinginvitation.com/preview/${invitation.id}?to=Rahul%20Sharma`
    );

    const waUrl = buildGuestWhatsAppUrl(
      'Aarav & Meera',
      'Rahul Sharma',
      liveLink
    );
    expect(waUrl).toContain('https://wa.me/?text=');
    expect(waUrl).toContain(encodeURIComponent('Rahul Sharma'));
    expect(waUrl).toContain(encodeURIComponent(liveLink));
  });
});
