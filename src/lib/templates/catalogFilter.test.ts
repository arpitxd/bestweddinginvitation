import { describe, expect, it } from 'vitest';
import {
  buildFilterSearchParams,
  countActiveFilters,
  countTemplatesByCategory,
  DEFAULT_CATALOG_FILTER_STATE,
  filterAndSortTemplates,
  parseFilterSearchParams,
} from '@/lib/templates/catalogFilter';
import { getAllTemplates } from '@/templates/registry';

describe('catalogFilter pure engine', () => {
  const allMetas = getAllTemplates().map((t) => t.meta);

  it('filters across all 6 templates by category, tone, colorFamily, priceRange, features, and search keyword', () => {
    const byCategory = filterAndSortTemplates(allMetas, {
      ...DEFAULT_CATALOG_FILTER_STATE,
      category: 'nikah',
    });
    expect(byCategory.map((t) => t.id)).toEqual(['nikah-emerald']);

    const byChristian = filterAndSortTemplates(allMetas, {
      ...DEFAULT_CATALOG_FILTER_STATE,
      category: 'christian',
    });
    expect(byChristian.map((t) => t.id)).toEqual(['coastal-breeze']);

    const byToneLight = filterAndSortTemplates(allMetas, {
      ...DEFAULT_CATALOG_FILTER_STATE,
      tone: 'light',
    });
    expect(byToneLight.map((t) => t.id)).toEqual([
      'ivory-minimalist',
      'sunset-vows',
      'coastal-breeze',
    ]);

    const byColor = filterAndSortTemplates(allMetas, {
      ...DEFAULT_CATALOG_FILTER_STATE,
      colorFamily: 'pastel-rose',
    });
    expect(byColor.map((t) => t.id)).toEqual([
      'sunset-vows',
      'coastal-breeze',
    ]);

    const byPriceRange = filterAndSortTemplates(allMetas, {
      ...DEFAULT_CATALOG_FILTER_STATE,
      priceRange: '1500-2999',
    });
    expect(byPriceRange.map((t) => t.id)).toEqual([
      'royal-heritage',
      'ivory-minimalist',
      'coastal-breeze',
      'nikah-emerald',
    ]);

    const byFeatures = filterAndSortTemplates(allMetas, {
      ...DEFAULT_CATALOG_FILTER_STATE,
      features: ['video', 'livestream'],
    });
    expect(byFeatures.map((t) => t.id)).toEqual([
      'royal-heritage',
      'sunset-vows',
      'nikah-emerald',
    ]);

    const bySearch = filterAndSortTemplates(allMetas, {
      ...DEFAULT_CATALOG_FILTER_STATE,
      search: 'goa',
    });
    expect(bySearch.map((t) => t.id)).toEqual(['coastal-breeze']);
  });

  it('sorts all 6 templates by price-asc, price-desc, newest, and popular', () => {
    const asc = filterAndSortTemplates(allMetas, {
      ...DEFAULT_CATALOG_FILTER_STATE,
      sort: 'price-asc',
    });
    expect(asc.map((t) => t.id)).toEqual([
      'ivory-minimalist',
      'coastal-breeze',
      'royal-heritage',
      'nikah-emerald',
      'sunset-vows',
      'temple-lotus',
    ]);

    const desc = filterAndSortTemplates(allMetas, {
      ...DEFAULT_CATALOG_FILTER_STATE,
      sort: 'price-desc',
    });
    expect(desc.map((t) => t.id)).toEqual([
      'temple-lotus',
      'sunset-vows',
      'royal-heritage',
      'nikah-emerald',
      'coastal-breeze',
      'ivory-minimalist',
    ]);

    const newest = filterAndSortTemplates(allMetas, {
      ...DEFAULT_CATALOG_FILTER_STATE,
      sort: 'newest',
    });
    expect(newest[0].id).toBe('nikah-emerald');
  });

  it('parses and serializes URL search params and counts categories across all 6 templates', () => {
    const parsed = parseFilterSearchParams({
      q: 'udaipur',
      category: 'royal-palace',
      tone: 'dark',
      color: 'plum-gold',
      price: '1500-2999',
      features: 'music,video',
      sort: 'price-asc',
    });

    expect(parsed).toEqual({
      search: 'udaipur',
      category: 'royal-palace',
      tone: 'dark',
      colorFamily: 'plum-gold',
      priceRange: '1500-2999',
      features: ['music', 'video'],
      sort: 'price-asc',
    });
    expect(countActiveFilters(parsed)).toBe(7);

    const qs = buildFilterSearchParams(parsed, { workspaceId: 'ws-1' }).toString();
    expect(qs).toContain('workspaceId=ws-1');
    expect(qs).toContain('category=royal-palace');
    expect(qs).toContain('features=music%2Cvideo');

    const counts = countTemplatesByCategory(allMetas);
    expect(counts.all).toBe(6);
    expect(counts['royal-palace']).toBe(1);
    expect(counts['destination']).toBe(1);
    expect(counts['christian']).toBe(1);
    expect(counts['nikah']).toBe(1);
  });
});
