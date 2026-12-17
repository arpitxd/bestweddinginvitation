import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { DEFAULT_CATALOG_FILTER_STATE } from '@/lib/templates/catalogFilter';
import { getAllTemplates } from '@/templates/registry';
import { TemplateCatalogShell } from './index';

describe('TemplateCatalogShell organism', () => {
  const allMetas = getAllTemplates().map((t) => t.meta);

  it('renders workspace context, search, sort, cards, and empty state reset', () => {
    const onClearAll = vi.fn();
    const onUseTemplate = vi.fn();

    const { rerender } = render(
      <TemplateCatalogShell
        isAuthenticated
        workspaces={[
          {
            id: 'ws-1',
            owner_id: 'u-1',
            type: 'agency',
            name: 'Studio Elegance',
            agency_brand_name: 'Studio Elegance',
            credits_balance: 5,
            created_at: '2026-12-01T00:00:00Z',
          },
        ]}
        activeWorkspace={{
          id: 'ws-1',
          owner_id: 'u-1',
          type: 'agency',
          name: 'Studio Elegance',
          agency_brand_name: 'Studio Elegance',
          credits_balance: 5,
          created_at: '2026-12-01T00:00:00Z',
        }}
        totalCount={allMetas.length}
        filteredTemplates={allMetas}
        categoryCounts={{ all: allMetas.length, 'royal-palace': 1 }}
        activeFilterCount={0}
        filterState={DEFAULT_CATALOG_FILTER_STATE}
        mobileFiltersOpen={false}
        creatingTemplateId={null}
        actionError={null}
        onSelectWorkspaceId={vi.fn()}
        onOpenMobileFilters={vi.fn()}
        onCloseMobileFilters={vi.fn()}
        onSearchChange={vi.fn()}
        onSelectCategory={vi.fn()}
        onSelectTone={vi.fn()}
        onSelectColorFamily={vi.fn()}
        onSelectPriceRange={vi.fn()}
        onToggleFeature={vi.fn()}
        onSelectSort={vi.fn()}
        onClearAllFilters={onClearAll}
        onUseTemplate={onUseTemplate}
      />
    );

    expect(
      screen.getByText(`Showing ${allMetas.length} of ${allMetas.length} templates`)
    ).toBeInTheDocument();
    expect(screen.getByText(/Studio Elegance/)).toBeInTheDocument();

    rerender(
      <TemplateCatalogShell
        isAuthenticated={false}
        workspaces={[]}
        activeWorkspace={null}
        totalCount={allMetas.length}
        filteredTemplates={[]}
        categoryCounts={{ all: allMetas.length }}
        activeFilterCount={1}
        filterState={{
          ...DEFAULT_CATALOG_FILTER_STATE,
          category: 'nikah',
        }}
        mobileFiltersOpen={false}
        creatingTemplateId={null}
        actionError={null}
        onSelectWorkspaceId={vi.fn()}
        onOpenMobileFilters={vi.fn()}
        onCloseMobileFilters={vi.fn()}
        onSearchChange={vi.fn()}
        onSelectCategory={vi.fn()}
        onSelectTone={vi.fn()}
        onSelectColorFamily={vi.fn()}
        onSelectPriceRange={vi.fn()}
        onToggleFeature={vi.fn()}
        onSelectSort={vi.fn()}
        onClearAllFilters={onClearAll}
        onUseTemplate={onUseTemplate}
      />
    );

    expect(
      screen.getByText('No templates match those filters')
    ).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Reset Filters' }));
    expect(onClearAll).toHaveBeenCalledTimes(1);
  });
});
