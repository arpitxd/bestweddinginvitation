import { describe, expect, it } from 'vitest';
import type { CoupleInfo } from '@/types/invitation';
import {
  buildSampleFamiliesLines,
  extractFamilySurname,
  resolveFamiliesContent,
} from './families';

const COUPLE: CoupleInfo = {
  partner1Name: 'Aarav Singhania',
  partner1Parents: 'Son of Vikram & Sunita Singhania',
  partner2Name: 'Meera Kapoor',
  partner2Parents: 'Daughter of Rajesh & Kavita Kapoor',
};

describe('families resolver', () => {
  it('falls back to dignified parent/surname defaults when families is undefined', () => {
    const resolved = resolveFamiliesContent({ couple: COUPLE });

    expect(resolved).not.toBeNull();
    expect(resolved?.isUsingDefaults).toBe(true);
    expect(resolved?.bestComplimentsFrom).toEqual([
      'Rajesh & Kavita Kapoor',
      'Vikram & Sunita Singhania',
    ]);
    expect(resolved?.warmRegards[0]).toContain('Kapoor & Singhania Families');
    expect(resolved?.invitingWithPleasure.length).toBeGreaterThan(0);
  });

  it('falls back to defaults when all custom lines are blank or whitespace', () => {
    const resolved = resolveFamiliesContent({
      couple: COUPLE,
      families: {
        bestComplimentsFrom: ['', '   '],
        warmRegards: [],
        invitingWithPleasure: [''],
      },
    });

    expect(resolved?.isUsingDefaults).toBe(true);
    expect(resolved?.bestComplimentsFrom.length).toBe(2);
  });

  it('returns trimmed custom lines when provided', () => {
    const resolved = resolveFamiliesContent({
      couple: COUPLE,
      families: {
        bestComplimentsFrom: ['  Mr. Dharma Dugal - Mrs. Sunita Dugal  ', ''],
        warmRegards: [],
        invitingWithPleasure: [],
      },
    });

    expect(resolved).toEqual({
      bestComplimentsFrom: ['Mr. Dharma Dugal - Mrs. Sunita Dugal'],
      warmRegards: [],
      invitingWithPleasure: [],
      isUsingDefaults: false,
    });
  });

  it('returns null only when explicitly disabled', () => {
    expect(
      resolveFamiliesContent({
        couple: COUPLE,
        families: {
          enabled: false,
          bestComplimentsFrom: ['Mr. A - Mrs. A'],
        },
      })
    ).toBeNull();
  });

  it('extracts surnames and builds multi-line sample names', () => {
    expect(extractFamilySurname('Tara Oberoi', 'X')).toBe('Oberoi');
    expect(extractFamilySurname('', 'Sharma')).toBe('Sharma');

    const sample = buildSampleFamiliesLines(COUPLE);
    expect(sample.bestComplimentsFrom.length).toBeGreaterThanOrEqual(3);
    expect(sample.bestComplimentsFrom.join(' ')).toContain('Kapoor');
    expect(sample.bestComplimentsFrom.join(' ')).toContain('Singhania');
    expect(sample.warmRegards.length).toBeGreaterThanOrEqual(3);
    expect(sample.invitingWithPleasure.length).toBeGreaterThanOrEqual(3);
  });
});
