import { describe, expect, it } from 'vitest';
import {
  generateStarterSlug,
  isValidSlugFormat,
  sanitizeSlug,
} from '@/lib/builder/slug';

describe('slug utilities', () => {
  it('sanitizes arbitrary couple titles into clean URL slugs', () => {
    expect(sanitizeSlug("  Priya's & Arjun's Wedding!!  ")).toBe(
      'priyas-arjuns-wedding'
    );
    expect(sanitizeSlug('Aarav---Meera 2027')).toBe('aarav-meera-2027');
  });

  it('validates slug format length and characters', () => {
    expect(isValidSlugFormat('aarav-weds-meera')).toBe(true);
    expect(isValidSlugFormat('ab')).toBe(false);
    expect(isValidSlugFormat('-bad-slug')).toBe(false);
    expect(isValidSlugFormat('Bad_Slug')).toBe(false);
  });

  it('generates valid starter slugs with suffix', () => {
    const slug = generateStarterSlug('Aarav Meera');
    expect(slug.startsWith('aarav-meera-')).toBe(true);
    expect(isValidSlugFormat(slug)).toBe(true);
  });
});
