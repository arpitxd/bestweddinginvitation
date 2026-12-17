import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { SaveTheDateCalendar } from './index';

describe('SaveTheDateCalendar primitive', () => {
  it('renders month label, weekday headers, and marks the wedding date selected', () => {
    render(
      <SaveTheDateCalendar
        primaryDateIso="2026-11-22T18:00:00.000Z"
        frameStyle="arch-shehnai"
        subtitle="Auspicious Muhurtham"
      />
    );

    expect(screen.getByText('Auspicious Muhurtham')).toBeInTheDocument();
    expect(screen.getByText('November 2026')).toBeInTheDocument();
    expect(
      screen.getByRole('gridcell', { name: 'Wedding date 22 November 2026' })
    ).toHaveAttribute('aria-selected', 'true');
  });
});
