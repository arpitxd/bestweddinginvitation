import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { StoryVenueSection } from './index';

describe('StoryVenueSection molecule', () => {
  it('renders video embed, venue notes, and optional livestream card', () => {
    render(
      <StoryVenueSection
        embedVideoUrl="https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ?rel=0"
        venueGuide={{
          mainVenueName: 'Jagmandir Courtyard',
          address: 'Lake Pichola, Udaipur',
          mapsUrl: 'https://maps.google.com/?q=Jagmandir',
          travelNotes: ['Shuttle boats every 20 minutes.'],
        }}
        livestream={{
          enabled: true,
          url: 'https://youtube.com/live/test',
          note: 'Starts at 6:15 PM IST',
        }}
      />
    );

    expect(screen.getByTitle('Couple story video')).toBeInTheDocument();
    expect(screen.getByText('Jagmandir Courtyard')).toBeInTheDocument();
    expect(screen.getByText('Shuttle boats every 20 minutes.')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Join Livestream/i })).toHaveAttribute(
      'href',
      'https://youtube.com/live/test'
    );
  });
});
