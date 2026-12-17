import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { CoupleParentsSection } from './index';

describe('CoupleParentsSection molecule', () => {
  it('renders both partners, parent names, and couple story', () => {
    render(
      <CoupleParentsSection
        couple={{
          partner1Name: 'Kabir Malhotra',
          partner1Parents: 'Son of Rohan & Meenakshi Malhotra',
          partner2Name: 'Ananya Rao',
          partner2Parents: 'Daughter of Arvind & Nandini Rao',
        }}
        story={{
          headline: 'Quiet Mornings',
          message: 'Join us by the sea.',
        }}
      />
    );

    expect(screen.getByText('Kabir Malhotra')).toBeInTheDocument();
    expect(screen.getByText('Son of Rohan & Meenakshi Malhotra')).toBeInTheDocument();
    expect(screen.getByText('Ananya Rao')).toBeInTheDocument();
    expect(screen.getByText('Quiet Mornings')).toBeInTheDocument();
  });
});
