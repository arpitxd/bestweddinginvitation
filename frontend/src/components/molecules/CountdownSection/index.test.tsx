import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { CountdownSection } from './index';

describe('CountdownSection molecule', () => {
  it('renders formatted countdown units', () => {
    render(
      <CountdownSection
        countdown={{
          days: 12,
          hours: 5,
          minutes: 30,
          seconds: 9,
          isComplete: false,
        }}
      />
    );

    expect(screen.getByText('12')).toBeInTheDocument();
    expect(screen.getByText('05')).toBeInTheDocument();
    expect(screen.getByText('30')).toBeInTheDocument();
    expect(screen.getByText('09')).toBeInTheDocument();
  });

  it('renders celebration message when countdown completes', () => {
    render(
      <CountdownSection
        countdown={{
          days: 0,
          hours: 0,
          minutes: 0,
          seconds: 0,
          isComplete: true,
        }}
      />
    );

    expect(
      screen.getByText(/The celebration is here/i)
    ).toBeInTheDocument();
  });
});
