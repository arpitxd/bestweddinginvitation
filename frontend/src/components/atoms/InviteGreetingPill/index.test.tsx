import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { InviteGreetingPill } from './index';

describe('InviteGreetingPill atom', () => {
  it('renders personalized greeting when guestName is provided', () => {
    render(<InviteGreetingPill guestName="Rahul Sharma" />);
    expect(screen.getByTestId('personalized-greeting')).toHaveTextContent(
      'Warmly inviting Rahul Sharma'
    );
  });

  it('renders nothing when guestName is empty', () => {
    const { container } = render(<InviteGreetingPill guestName={null} />);
    expect(container).toBeEmptyDOMElement();
  });
});
