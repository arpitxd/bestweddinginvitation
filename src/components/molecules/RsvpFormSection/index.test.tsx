import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { RsvpFormSection } from './index';
import type { WeddingEventRecord } from '@/types/invitation';

const sampleEvents: WeddingEventRecord[] = [
  {
    id: 'evt-1',
    invitation_id: 'inv-1',
    title: 'Sangeet Night',
    subtitle: null,
    description: null,
    start_time: '2027-02-13T20:00:00+05:30',
    venue_name: 'Darbar Hall',
    venue_address: null,
    maps_url: null,
    sort_order: 1,
  },
];

describe('RsvpFormSection molecule', () => {
  it('prefills guest name and hides event/count inputs when declined', () => {
    const onStatusChange = vi.fn();

    const { rerender } = render(
      <RsvpFormSection
        events={sampleEvents}
        mode="live"
        guestName="Rahul Sharma"
        status="attending"
        adultsCount={2}
        childrenCount={0}
        attendingEventIds={['evt-1']}
        message=""
        fieldErrors={{}}
        submitError={null}
        isSubmitting={false}
        isSubmitted={false}
        onGuestNameChange={vi.fn()}
        onStatusChange={onStatusChange}
        onAdultsCountChange={vi.fn()}
        onChildrenCountChange={vi.fn()}
        onToggleEvent={vi.fn()}
        onMessageChange={vi.fn()}
        onSubmit={vi.fn()}
        onReset={vi.fn()}
      />
    );

    expect(screen.getByLabelText('Your Name')).toHaveValue('Rahul Sharma');
    expect(screen.getByLabelText('Adults')).toBeInTheDocument();
    expect(screen.getByText('Sangeet Night')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Regretfully Declines' }));
    expect(onStatusChange).toHaveBeenCalledWith('declined');

    rerender(
      <RsvpFormSection
        events={sampleEvents}
        mode="live"
        guestName="Rahul Sharma"
        status="declined"
        adultsCount={0}
        childrenCount={0}
        attendingEventIds={[]}
        message=""
        fieldErrors={{}}
        submitError={null}
        isSubmitting={false}
        isSubmitted={false}
        onGuestNameChange={vi.fn()}
        onStatusChange={onStatusChange}
        onAdultsCountChange={vi.fn()}
        onChildrenCountChange={vi.fn()}
        onToggleEvent={vi.fn()}
        onMessageChange={vi.fn()}
        onSubmit={vi.fn()}
        onReset={vi.fn()}
      />
    );

    expect(screen.queryByLabelText('Adults')).not.toBeInTheDocument();
    expect(screen.queryByText('Sangeet Night')).not.toBeInTheDocument();
  });
});
