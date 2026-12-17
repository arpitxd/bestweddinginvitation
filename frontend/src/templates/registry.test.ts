import { describe, expect, it } from 'vitest';
import {
  DEFAULT_TEMPLATE_ID,
  getAllTemplates,
  getTemplateEntry,
  isRegisteredTemplate,
} from './registry';

describe('template registry', () => {
  it('lists all 6 registered templates with distinct metadata and pricing', () => {
    const all = getAllTemplates();
    expect(all.map((t) => t.meta.id)).toEqual([
      'royal-heritage',
      'ivory-minimalist',
      'temple-lotus',
      'sunset-vows',
      'coastal-breeze',
      'nikah-emerald',
    ]);

    expect(getTemplateEntry('royal-heritage').meta).toMatchObject({
      priceInr: 2999,
      tierLabel: 'Premium',
      creditsRequired: 1,
    });
    expect(getTemplateEntry('ivory-minimalist').meta).toMatchObject({
      priceInr: 1999,
      tierLabel: 'Signature',
      creditsRequired: 1,
    });
    expect(getTemplateEntry('temple-lotus').meta).toMatchObject({
      priceInr: 3999,
      tierLabel: 'Royal',
      creditsRequired: 1,
    });
    expect(getTemplateEntry('sunset-vows').meta).toMatchObject({
      priceInr: 3499,
      tierLabel: 'Royal',
      creditsRequired: 1,
      category: 'destination',
      colorFamily: 'pastel-rose',
    });
    expect(getTemplateEntry('coastal-breeze').meta).toMatchObject({
      priceInr: 2499,
      tierLabel: 'Premium',
      creditsRequired: 1,
      category: 'christian',
      colorFamily: 'pastel-rose',
    });
    expect(getTemplateEntry('nikah-emerald').meta).toMatchObject({
      priceInr: 2999,
      tierLabel: 'Premium',
      creditsRequired: 1,
      category: 'nikah',
      colorFamily: 'emerald-gold',
    });
  });

  it('validates known IDs and falls back gracefully on unknown IDs', () => {
    expect(isRegisteredTemplate('temple-lotus')).toBe(true);
    expect(isRegisteredTemplate('sunset-vows')).toBe(true);
    expect(isRegisteredTemplate('coastal-breeze')).toBe(true);
    expect(isRegisteredTemplate('nikah-emerald')).toBe(true);
    expect(isRegisteredTemplate('custom-unknown')).toBe(false);

    const fallback = getTemplateEntry('custom-unknown');
    expect(fallback.meta.id).toBe(DEFAULT_TEMPLATE_ID);
  });
});
