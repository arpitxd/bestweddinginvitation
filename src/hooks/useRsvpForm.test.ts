import { act, renderHook } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { useRsvpForm } from './useRsvpForm';
import type { WeddingEventRecord } from '@/types/invitation';

const events: WeddingEventRecord[] = [
  {
    id: 'evt-1',
    invitation_id: 'inv-1',
    title: 'Mehendi',
    subtitle: null,
    description: null,
    start_time: '2027-02-13T13:00:00+05:30',
    venue_name: 'Zenana Mahal',
    venue_address: null,
    maps_url: null,
    sort_order: 1,
  },
];

describe('useRsvpForm hook', () => {
  beforeEach(() => {
    vi.restoreAllMocks();
  });

  it('prefills guestName from ?to= and submits declined RSVP cleanly', async () => {
    const fetchSpy = vi.spyOn(globalThis, 'fetch').mockResolvedValue(
      new Response(JSON.stringify({ ok: true }), { status: 201 })
    );

    const { result } = renderHook(() =>
      useRsvpForm({
        invitationId: 'inv-1',
        defaultGuestName: 'Rahul Sharma',
        events,
        mode: 'live',
      })
    );

    expect(result.current.guestName).toBe('Rahul Sharma');

    act(() => {
      result.current.setStatus('declined');
    });

    await act(async () => {
      await result.current.handleSubmit();
    });

    expect(fetchSpy).toHaveBeenCalledTimes(1);
    const [, init] = fetchSpy.mock.calls[0];
    const parsedBody = JSON.parse(String(init?.body));
    expect(parsedBody).toMatchObject({
      invitationId: 'inv-1',
      guestName: 'Rahul Sharma',
      status: 'declined',
      adultsCount: 0,
      childrenCount: 0,
      attendingEventIds: [],
    });
    expect(result.current.isSubmitted).toBe(true);
  });
});
