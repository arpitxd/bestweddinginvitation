import { NextRequest } from 'next/server';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { POST } from './route';

const mockIsConfigured = vi.fn(() => true);
const mockGetInvitation = vi.fn();
const mockInsertRsvp = vi.fn();

vi.mock('@/lib/env', () => ({
  isSupabaseConfigured: () => mockIsConfigured(),
}));

vi.mock('@/lib/supabase/server', () => ({
  createServiceSupabaseClient: () => null,
  createServerSupabaseClient: async () => ({
    from: (table: string) => {
      if (table === 'invitations') {
        return {
          select: () => ({
            eq: () => ({
              maybeSingle: mockGetInvitation,
            }),
          }),
        };
      }
      return {
        insert: () => ({
          select: () => ({
            single: mockInsertRsvp,
          }),
        }),
      };
    },
  }),
}));

describe('POST /api/rsvp route', () => {
  beforeEach(() => {
    mockIsConfigured.mockReturnValue(true);
    mockGetInvitation.mockReset();
    mockInsertRsvp.mockReset();
  });

  it('returns 400 for invalid RSVP payload', async () => {
    const req = new NextRequest('http://localhost:3000/api/rsvp', {
      method: 'POST',
      body: JSON.stringify({ invitationId: '', guestName: '' }),
    });

    const res = await POST(req);
    expect(res.status).toBe(400);
  });

  it('returns 403 when target invitation is not published', async () => {
    mockGetInvitation.mockResolvedValue({
      data: { id: 'inv-draft', status: 'draft' },
      error: null,
    });

    const req = new NextRequest('http://localhost:3000/api/rsvp', {
      method: 'POST',
      body: JSON.stringify({
        invitationId: 'inv-draft',
        guestName: 'Rahul Sharma',
        status: 'attending',
        adultsCount: 1,
        childrenCount: 0,
        attendingEventIds: [],
      }),
    });

    const res = await POST(req);
    expect(res.status).toBe(403);
    expect(mockInsertRsvp).not.toHaveBeenCalled();
  });

  it('returns 201 when target invitation is published', async () => {
    mockGetInvitation.mockResolvedValue({
      data: { id: 'inv-pub', status: 'published' },
      error: null,
    });
    mockInsertRsvp.mockResolvedValue({
      data: {
        id: 'rsvp-1',
        invitation_id: 'inv-pub',
        guest_name: 'Rahul Sharma',
        status: 'attending',
        adults_count: 2,
        children_count: 0,
        attending_event_ids: ['evt-1'],
        message: null,
        created_at: '2026-12-16T00:00:00.000Z',
      },
      error: null,
    });

    const req = new NextRequest('http://localhost:3000/api/rsvp', {
      method: 'POST',
      body: JSON.stringify({
        invitationId: 'inv-pub',
        guestName: 'Rahul Sharma',
        status: 'attending',
        adultsCount: 2,
        childrenCount: 0,
        attendingEventIds: ['evt-1'],
      }),
    });

    const res = await POST(req);
    expect(res.status).toBe(201);
  });
});
