import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { InviteSplash } from './index';

describe('InviteSplash molecule', () => {
  it('renders personalized greeting and triggers onOpen on button click', () => {
    const onOpen = vi.fn();
    render(
      <InviteSplash
        partner1Name="Aarav Singhania"
        partner2Name="Meera Kapoor"
        formattedDate="Sunday, 14 February 2027"
        guestName="Rahul Sharma"
        hasMusic
        onOpen={onOpen}
      />
    );

    expect(screen.getByText('Warmly inviting Rahul Sharma')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Open Invitation' }));
    expect(onOpen).toHaveBeenCalledTimes(1);
  });
});
