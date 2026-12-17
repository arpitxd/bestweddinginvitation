'use client';

import {
  CATEGORY_OPTIONS,
  COLOR_FAMILY_OPTIONS,
  FEATURE_OPTIONS,
  PRICE_RANGE_OPTIONS,
  THEME_TONE_OPTIONS,
} from '@/lib/templates/catalogFilter';
import type { TemplateFilterSidebarProps } from './types';

export function TemplateFilterSidebar({
  filterState,
  categoryCounts,
  activeFilterCount,
  onSelectCategory,
  onSelectTone,
  onSelectColorFamily,
  onSelectPriceRange,
  onToggleFeature,
  onClearAll,
}: TemplateFilterSidebarProps) {
  return (
    <div className="ui-filter-sidebar">
      <div className="ui-filter-sidebar__header">
        <span className="text-sm font-bold text-[#26141d]">Filters</span>
        {activeFilterCount > 0 && (
          <button
            type="button"
            onClick={onClearAll}
            className="text-xs font-semibold text-[#7d5320] hover:underline"
          >
            Clear All ({activeFilterCount})
          </button>
        )}
      </div>

      <div className="ui-filter-sidebar__group" role="group" aria-label="Category filter">
        <span className="ui-filter-sidebar__group-title">Category</span>
        {CATEGORY_OPTIONS.map((opt) => {
          const count = categoryCounts[opt.value] ?? 0;
          const isActive = filterState.category === opt.value;
          return (
            <button
              key={opt.value}
              type="button"
              aria-pressed={isActive}
              onClick={() => onSelectCategory(opt.value)}
              className={`ui-filter-sidebar__option ${
                isActive ? 'ui-filter-sidebar__option--active' : ''
              }`}
            >
              <span>{opt.label}</span>
              <span className="text-xs text-[#7c6c73]">{count}</span>
            </button>
          );
        })}
      </div>

      <div className="ui-filter-sidebar__group" role="group" aria-label="Theme tone filter">
        <span className="ui-filter-sidebar__group-title">Theme Tone</span>
        {THEME_TONE_OPTIONS.map((opt) => {
          const isActive = filterState.tone === opt.value;
          return (
            <button
              key={opt.value}
              type="button"
              aria-pressed={isActive}
              onClick={() => onSelectTone(opt.value)}
              className={`ui-filter-sidebar__option ${
                isActive ? 'ui-filter-sidebar__option--active' : ''
              }`}
            >
              <span>{opt.label}</span>
            </button>
          );
        })}
      </div>

      <div className="ui-filter-sidebar__group" role="group" aria-label="Color palette filter">
        <span className="ui-filter-sidebar__group-title">Color Palette</span>
        <div className="ui-filter-sidebar__swatches">
          {COLOR_FAMILY_OPTIONS.map((opt) => {
            const isActive = filterState.colorFamily === opt.value;
            return (
              <button
                key={opt.value}
                type="button"
                title={opt.label}
                aria-label={opt.label}
                aria-pressed={isActive}
                onClick={() =>
                  onSelectColorFamily(isActive ? 'all' : opt.value)
                }
                className={`ui-filter-sidebar__swatch ${
                  isActive ? 'ui-filter-sidebar__swatch--active' : ''
                }`}
                style={{ backgroundColor: opt.swatchHex }}
              />
            );
          })}
        </div>
      </div>

      <div className="ui-filter-sidebar__group" role="group" aria-label="Price range filter">
        <span className="ui-filter-sidebar__group-title">Price Range</span>
        {PRICE_RANGE_OPTIONS.map((opt) => {
          const isActive = filterState.priceRange === opt.value;
          return (
            <button
              key={opt.value}
              type="button"
              aria-pressed={isActive}
              onClick={() => onSelectPriceRange(opt.value)}
              className={`ui-filter-sidebar__option ${
                isActive ? 'ui-filter-sidebar__option--active' : ''
              }`}
            >
              <span>{opt.label}</span>
            </button>
          );
        })}
      </div>

      <div className="ui-filter-sidebar__group" role="group" aria-label="Included features filter">
        <span className="ui-filter-sidebar__group-title">Features</span>
        {FEATURE_OPTIONS.map((opt) => (
          <label key={opt.value} className="ui-filter-sidebar__checkbox-row">
            <input
              type="checkbox"
              checked={filterState.features.includes(opt.value)}
              onChange={() => onToggleFeature(opt.value)}
            />
            <span>{opt.label}</span>
          </label>
        ))}
      </div>
    </div>
  );
}
