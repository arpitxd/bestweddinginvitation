import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { DEFAULT_CATALOG_FILTER_STATE } from '@/lib/templates/catalogFilter';
import { TemplateFilterSidebar } from './index';

describe('TemplateFilterSidebar molecule', () => {
  it('invokes category, tone, color, price, feature, and clear callbacks', () => {
    const onSelectCategory = vi.fn();
    const onSelectTone = vi.fn();
    const onSelectColorFamily = vi.fn();
    const onSelectPriceRange = vi.fn();
    const onToggleFeature = vi.fn();
    const onClearAll = vi.fn();

    render(
      <TemplateFilterSidebar
        filterState={{
          ...DEFAULT_CATALOG_FILTER_STATE,
          tone: 'dark',
        }}
        categoryCounts={{ all: 3, 'royal-palace': 1 }}
        activeFilterCount={1}
        onSelectCategory={onSelectCategory}
        onSelectTone={onSelectTone}
        onSelectColorFamily={onSelectColorFamily}
        onSelectPriceRange={onSelectPriceRange}
        onToggleFeature={onToggleFeature}
        onClearAll={onClearAll}
      />
    );

    fireEvent.click(screen.getByRole('button', { name: /Royal & Palace/i }));
    expect(onSelectCategory).toHaveBeenCalledWith('royal-palace');

    fireEvent.click(screen.getByRole('button', { name: 'Light & Ivory' }));
    expect(onSelectTone).toHaveBeenCalledWith('light');

    fireEvent.click(screen.getByRole('button', { name: 'Plum & Antique Gold' }));
    expect(onSelectColorFamily).toHaveBeenCalledWith('plum-gold');

    fireEvent.click(screen.getByRole('button', { name: '₹3,000+' }));
    expect(onSelectPriceRange).toHaveBeenCalledWith('3000-plus');

    fireEvent.click(screen.getByLabelText('Video Story Embed'));
    expect(onToggleFeature).toHaveBeenCalledWith('video');

    fireEvent.click(screen.getByRole('button', { name: /Clear All \(1\)/i }));
    expect(onClearAll).toHaveBeenCalledTimes(1);
  });
});
