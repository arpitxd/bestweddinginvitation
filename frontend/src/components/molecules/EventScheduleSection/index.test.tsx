import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { EventScheduleSection } from './index';

describe('EventScheduleSection molecule', () => {
  it('renders events in sort_order with Google Maps links', () => {
    render(
      <EventScheduleSection
        events={[
          {
            id: 'e2',
            invitation_id: 'inv-1',
            title: 'Wedding Ceremony',
            subtitle: 'Sunset Phere',
            description: 'Main ceremony',
            start_time: '2027-02-14T18:30:00+05:30',
            venue_name: 'Jagmandir Courtyard',
            venue_address: 'Udaipur',
            maps_url: 'https://maps.google.com/?q=Jagmandir',
            sort_order: 2,
          },
          {
            id: 'e1',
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
        ]}
      />
    );

    const headings = screen.getAllByRole('heading', { level: 3 });
    expect(headings.map((h) => h.textContent)).toEqual([
      'Mehendi',
      'Wedding Ceremony',
    ]);
    expect(screen.getByRole('link', { name: /Get Directions/i })).toHaveAttribute(
      'href',
      'https://maps.google.com/?q=Jagmandir'
    );
  });
});
