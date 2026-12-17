import { describe, expect, it, vi } from 'vitest';
import { processRsvpSubmission, type RsvpStore } from '@/lib/invite/rsvpHandler';
import { validateRsvpPayload } from '@/lib/invite/rsvpValidation';
import type { RsvpRecord } from '@/types/invitation';

describe('RSVP validation and handler', () => {
  it('forces counts and events to empty when status is declined', () => {
    const result = validateRsvpPayload({
      invitationId: 'inv-1',
      guestName: '  Rahul Sharma ',
      status: 'declined',
      adultsCount: 3,
      childrenCount: 2,
      attendingEventIds: ['evt-1'],
      message: 'Best wishes!',
    });

    expect(result.ok).toBe(true);
    if (result.ok) {
      expect(result.data).toEqual({
        invitationId: 'inv-1',
        guestName: 'Rahul Sharma',
        status: 'declined',
        adultsCount: 0,
        childrenCount: 0,
        attendingEventIds: [],
        message: 'Best wishes!',
      });
    }
  });

  it('rejects missing guest name or invalid status', () => {
    const result = validateRsvpPayload({
      invitationId: 'inv-1',
      guestName: '   ',
      status: 'maybe',
    });

    expect(result.ok).toBe(false);
    if (!result.ok) {
      expect(result.fieldErrors.guestName).toBeDefined();
      expect(result.fieldErrors.status).toBeDefined();
    }
  });

  it('rejects RSVP on draft/non-published invitations with 403', async () => {
    const insertRsvp = vi.fn();
    const store: RsvpStore = {
      getInvitationStatus: async () => ({ id: 'inv-draft', status: 'draft' }),
      insertRsvp,
    };

    const res = await processRsvpSubmission(
      {
        invitationId: 'inv-draft',
        guestName: 'Rahul Sharma',
        status: 'attending',
        adultsCount: 2,
        childrenCount: 0,
        attendingEventIds: ['evt-1'],
      },
      store
    );

    expect(res.status).toBe(403);
    expect(insertRsvp).not.toHaveBeenCalled();
  });

  it('persists valid RSVP for published invitations', async () => {
    const saved: RsvpRecord = {
      id: 'rsvp-1',
      invitation_id: 'inv-pub',
      guest_name: 'Rahul Sharma',
      status: 'attending',
      adults_count: 2,
      children_count: 1,
      attending_event_ids: ['evt-1'],
      message: 'See you there!',
      created_at: '2026-12-16T00:00:00.000Z',
    };

    const store: RsvpStore = {
      getInvitationStatus: async () => ({ id: 'inv-pub', status: 'published' }),
      insertRsvp: async () => saved,
    };

    const res = await processRsvpSubmission(
      {
        invitationId: 'inv-pub',
        guestName: 'Rahul Sharma',
        status: 'attending',
        adultsCount: 2,
        childrenCount: 1,
        attendingEventIds: ['evt-1'],
        message: 'See you there!',
      },
      store
    );

    expect(res.status).toBe(201);
    expect(res.body).toEqual({ ok: true, rsvp: saved });
  });
});
