import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { InviteHero } from './index';

describe('InviteHero molecule', () => {
  it('displays couple names, date, venue, hashtag, and personalized greeting', () => {
    render(
      <InviteHero
        partner1Name="Aarav Singhania"
        partner2Name="Meera Kapoor"
        formattedDate="Sunday, 14 February 2027"
        venueName="Jagmandir Courtyard"
        hashtag="#AaravKiMeera"
        guestName="Rahul Sharma"
      />
    );

    expect(screen.getByText('Warmly inviting Rahul Sharma')).toBeInTheDocument();
    expect(screen.getByText('Aarav Singhania & Meera Kapoor')).toBeInTheDocument();
    expect(screen.getByText('Sunday, 14 February 2027')).toBeInTheDocument();
    expect(screen.getByText('#AaravKiMeera')).toBeInTheDocument();
  });
});
