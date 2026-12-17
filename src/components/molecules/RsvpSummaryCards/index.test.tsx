import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { RsvpSummaryCards } from './index';

describe('RsvpSummaryCards molecule', () => {
  it('displays response totals, adult/children breakdown, and event headcounts', () => {
    render(
      <RsvpSummaryCards
        summary={{
          totalResponses: 4,
          attendingResponses: 3,
          declinedResponses: 1,
          confirmedAdults: 5,
          confirmedChildren: 2,
          totalConfirmedHeadcount: 7,
          eventBreakdown: [
            {
              eventId: 'e1',
              title: 'Sangeet Night',
              responseCount: 2,
              guestCount: 5,
            },
          ],
        }}
      />
    );

    expect(screen.getByText('7')).toBeInTheDocument();
    expect(screen.getByText('5 adults · 2 children')).toBeInTheDocument();
    expect(screen.getByText('Sangeet Night')).toBeInTheDocument();
    expect(screen.getByText('5 guests')).toBeInTheDocument();
  });
});
