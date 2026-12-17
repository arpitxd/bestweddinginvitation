import type {
  TemplateCategory,
  TemplateColorFamily,
  TemplateFeatureTag,
  TemplateMeta,
} from '@/templates/shared/types';

export type TemplateThemeTone = 'all' | 'dark' | 'light';
export type TemplatePriceRange =
  | 'all'
  | 'under-1500'
  | '1500-2999'
  | '3000-plus';
export type TemplateSortOption = 'popular' | 'price-asc' | 'price-desc' | 'newest';

export interface TemplateCatalogFilterState {
  search: string;
  category: TemplateCategory | 'all';
  tone: TemplateThemeTone;
  colorFamily: TemplateColorFamily | 'all';
  priceRange: TemplatePriceRange;
  features: TemplateFeatureTag[];
  sort: TemplateSortOption;
}

export const DEFAULT_CATALOG_FILTER_STATE: TemplateCatalogFilterState = {
  search: '',
  category: 'all',
  tone: 'all',
  colorFamily: 'all',
  priceRange: 'all',
  features: [],
  sort: 'popular',
};

export const CATEGORY_OPTIONS: Array<{
  value: TemplateCategory | 'all';
  label: string;
}> = [
  { value: 'all', label: 'All Templates' },
  { value: 'royal-palace', label: 'Royal & Palace' },
  { value: 'pan-indian', label: 'Pan-Indian Traditional' },
  { value: 'south-indian', label: 'South Indian / Temple' },
  { value: 'modern-minimal', label: 'Modern & Minimalist' },
  { value: 'destination', label: 'Destination & Floral' },
  { value: 'christian', label: 'Christian / Church' },
  { value: 'sikh', label: 'Sikh / Anand Karaj' },
  { value: 'nikah', label: 'Muslim / Nikah' },
];

export const THEME_TONE_OPTIONS: Array<{
  value: TemplateThemeTone;
  label: string;
}> = [
  { value: 'all', label: 'All Tones' },
  { value: 'dark', label: 'Dark Luxury' },
  { value: 'light', label: 'Light & Ivory' },
];

export const COLOR_FAMILY_OPTIONS: Array<{
  value: TemplateColorFamily;
  label: string;
  swatchHex: string;
}> = [
  { value: 'plum-gold', label: 'Plum & Antique Gold', swatchHex: '#2f1422' },
  { value: 'ivory-sage', label: 'Ivory & Sage', swatchHex: '#e6dfd3' },
  { value: 'maroon-marigold', label: 'Maroon & Marigold', swatchHex: '#4b1019' },
  { value: 'pastel-rose', label: 'Pastel & Champagne', swatchHex: '#e8c4c4' },
  { value: 'emerald-gold', label: 'Emerald & Gold', swatchHex: '#154734' },
];

export const PRICE_RANGE_OPTIONS: Array<{
  value: TemplatePriceRange;
  label: string;
}> = [
  { value: 'all', label: 'Any Price' },
  { value: 'under-1500', label: 'Under ₹1,500' },
  { value: '1500-2999', label: '₹1,500 – ₹2,999' },
  { value: '3000-plus', label: '₹3,000+' },
];

export const FEATURE_OPTIONS: Array<{
  value: TemplateFeatureTag;
  label: string;
}> = [
  { value: 'music', label: 'Ambient Music Player' },
  { value: 'video', label: 'Video Story Embed' },
  { value: 'multi-event', label: 'Multi-Event Schedule' },
  { value: 'livestream', label: 'Live Stream Section' },
  { value: 'whitelabel', label: 'Planner White-Label Ready' },
];

export const SORT_OPTIONS: Array<{
  value: TemplateSortOption;
  label: string;
}> = [
  { value: 'popular', label: 'Featured / Popular' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
  { value: 'newest', label: 'Newest Added' },
];

export function getCategoryLabel(category: TemplateCategory | 'all'): string {
  return (
    CATEGORY_OPTIONS.find((opt) => opt.value === category)?.label ?? category
  );
}

export function getColorFamilyLabel(
  colorFamily: TemplateColorFamily | 'all'
): string {
  if (colorFamily === 'all') return 'All Colors';
  return (
    COLOR_FAMILY_OPTIONS.find((opt) => opt.value === colorFamily)?.label ??
    colorFamily
  );
}

export function getFeatureLabel(feature: TemplateFeatureTag): string {
  return FEATURE_OPTIONS.find((opt) => opt.value === feature)?.label ?? feature;
}

export function getPriceRangeLabel(priceRange: TemplatePriceRange): string {
  return (
    PRICE_RANGE_OPTIONS.find((opt) => opt.value === priceRange)?.label ??
    priceRange
  );
}

function matchesPriceRange(
  priceInr: number,
  priceRange: TemplatePriceRange
): boolean {
  if (priceRange === 'all') return true;
  if (priceRange === 'under-1500') return priceInr < 1500;
  if (priceRange === '1500-2999') return priceInr >= 1500 && priceInr <= 2999;
  if (priceRange === '3000-plus') return priceInr >= 3000;
  return true;
}

function matchesSearch(meta: TemplateMeta, query: string): boolean {
  const normalized = query.trim().toLowerCase();
  if (!normalized) return true;

  const haystack = [
    meta.label,
    meta.tagline,
    meta.tierLabel,
    getCategoryLabel(meta.category),
    getColorFamilyLabel(meta.colorFamily),
    ...meta.tags,
  ]
    .join(' ')
    .toLowerCase();

  return haystack.includes(normalized);
}

export function filterAndSortTemplates(
  templates: TemplateMeta[],
  filterState: TemplateCatalogFilterState
): TemplateMeta[] {
  const filtered = templates.filter((meta) => {
    if (!matchesSearch(meta, filterState.search)) return false;
    if (
      filterState.category !== 'all' &&
      meta.category !== filterState.category
    ) {
      return false;
    }
    if (filterState.tone === 'dark' && !meta.isDark) return false;
    if (filterState.tone === 'light' && meta.isDark) return false;
    if (
      filterState.colorFamily !== 'all' &&
      meta.colorFamily !== filterState.colorFamily
    ) {
      return false;
    }
    if (!matchesPriceRange(meta.priceInr, filterState.priceRange)) return false;
    if (
      filterState.features.length > 0 &&
      !filterState.features.every((feat) => meta.features.includes(feat))
    ) {
      return false;
    }
    return true;
  });

  return [...filtered].sort((a, b) => {
    if (filterState.sort === 'price-asc') {
      return a.priceInr - b.priceInr || a.sortOrder - b.sortOrder;
    }
    if (filterState.sort === 'price-desc') {
      return b.priceInr - a.priceInr || a.sortOrder - b.sortOrder;
    }
    if (filterState.sort === 'newest') {
      const newDelta = Number(Boolean(b.isNew)) - Number(Boolean(a.isNew));
      return newDelta || b.sortOrder - a.sortOrder;
    }
    return a.sortOrder - b.sortOrder;
  });
}

function readSingle(
  value: string | string[] | undefined
): string | undefined {
  return Array.isArray(value) ? value[0] : value;
}

export function parseFilterSearchParams(
  raw: Record<string, string | string[] | undefined>
): TemplateCatalogFilterState {
  const search = (readSingle(raw.q) ?? '').trim();

  const rawCat = readSingle(raw.category);
  const category = CATEGORY_OPTIONS.some((o) => o.value === rawCat)
    ? (rawCat as TemplateCategory | 'all')
    : 'all';

  const rawTone = readSingle(raw.tone);
  const tone = THEME_TONE_OPTIONS.some((o) => o.value === rawTone)
    ? (rawTone as TemplateThemeTone)
    : 'all';

  const rawColor = readSingle(raw.color);
  const colorFamily = COLOR_FAMILY_OPTIONS.some((o) => o.value === rawColor)
    ? (rawColor as TemplateColorFamily)
    : 'all';

  const rawPrice = readSingle(raw.price);
  const priceRange = PRICE_RANGE_OPTIONS.some((o) => o.value === rawPrice)
    ? (rawPrice as TemplatePriceRange)
    : 'all';

  const rawFeatures = readSingle(raw.features);
  const validFeatureSet = new Set(FEATURE_OPTIONS.map((o) => o.value));
  const features = rawFeatures
    ? rawFeatures
        .split(',')
        .map((f) => f.trim())
        .filter((f): f is TemplateFeatureTag =>
          validFeatureSet.has(f as TemplateFeatureTag)
        )
    : [];

  const rawSort = readSingle(raw.sort);
  const sort = SORT_OPTIONS.some((o) => o.value === rawSort)
    ? (rawSort as TemplateSortOption)
    : 'popular';

  return {
    search,
    category,
    tone,
    colorFamily,
    priceRange,
    features,
    sort,
  };
}

export function buildFilterSearchParams(
  filterState: TemplateCatalogFilterState,
  extras?: { workspaceId?: string | null }
): URLSearchParams {
  const params = new URLSearchParams();

  if (extras?.workspaceId) {
    params.set('workspaceId', extras.workspaceId);
  }
  if (filterState.search.trim()) {
    params.set('q', filterState.search.trim());
  }
  if (filterState.category !== 'all') {
    params.set('category', filterState.category);
  }
  if (filterState.tone !== 'all') {
    params.set('tone', filterState.tone);
  }
  if (filterState.colorFamily !== 'all') {
    params.set('color', filterState.colorFamily);
  }
  if (filterState.priceRange !== 'all') {
    params.set('price', filterState.priceRange);
  }
  if (filterState.features.length > 0) {
    params.set('features', filterState.features.join(','));
  }
  if (filterState.sort !== 'popular') {
    params.set('sort', filterState.sort);
  }

  return params;
}

export function countActiveFilters(
  filterState: TemplateCatalogFilterState
): number {
  let count = 0;
  if (filterState.search.trim()) count += 1;
  if (filterState.category !== 'all') count += 1;
  if (filterState.tone !== 'all') count += 1;
  if (filterState.colorFamily !== 'all') count += 1;
  if (filterState.priceRange !== 'all') count += 1;
  count += filterState.features.length;
  return count;
}

export function countTemplatesByCategory(
  templates: TemplateMeta[]
): Record<string, number> {
  const counts: Record<string, number> = { all: templates.length };
  for (const opt of CATEGORY_OPTIONS) {
    if (opt.value !== 'all') {
      counts[opt.value] = templates.filter((t) => t.category === opt.value).length;
    }
  }
  return counts;
}
