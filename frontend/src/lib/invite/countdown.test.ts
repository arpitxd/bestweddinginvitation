import { describe, expect, it } from 'vitest';
import { computeCountdownParts, padCountdownUnit } from '@/lib/invite/countdown';

describe('countdown utilities', () => {
  it('computes days, hours, minutes, seconds accurately', () => {
    const now = Date.parse('2027-02-10T12:00:00Z');
    const target = '2027-02-12T15:05:09Z';

    expect(computeCountdownParts(target, now)).toEqual({
      days: 2,
      hours: 3,
      minutes: 5,
      seconds: 9,
      isComplete: false,
    });
  });

  it('marks countdown complete when date is in the past or invalid', () => {
    const now = Date.parse('2027-02-15T12:00:00Z');
    expect(computeCountdownParts('2027-02-14T12:00:00Z', now).isComplete).toBe(true);
    expect(computeCountdownParts('invalid-date', now).isComplete).toBe(true);
    expect(padCountdownUnit(4)).toBe('04');
  });
});
