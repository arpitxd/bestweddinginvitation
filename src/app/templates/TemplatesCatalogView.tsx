'use client';

import { TemplateCatalogShell } from '@/components/organisms/TemplateCatalogShell';
import { useTemplateCatalog } from '@/hooks/useTemplateCatalog';
import type { TemplateCatalogFilterState } from '@/lib/templates/catalogFilter';
import type { Workspace } from '@/types/invitation';

interface TemplatesCatalogViewProps {
  isAuthenticated: boolean;
  workspaces: Workspace[];
  initialWorkspaceId: string | null;
  initialFilterState: TemplateCatalogFilterState;
  initialSelectedTemplateId: string | null;
}

export function TemplatesCatalogView({
  isAuthenticated,
  workspaces,
  initialWorkspaceId,
  initialFilterState,
  initialSelectedTemplateId,
}: TemplatesCatalogViewProps) {
  const catalog = useTemplateCatalog({
    isAuthenticated,
    workspaces,
    initialWorkspaceId,
    initialFilterState,
    initialSelectedTemplateId,
  });

  return (
    <TemplateCatalogShell
      isAuthenticated={isAuthenticated}
      workspaces={catalog.workspaces}
      activeWorkspace={catalog.activeWorkspace}
      totalCount={catalog.allTemplates.length}
      filteredTemplates={catalog.filteredTemplates}
      categoryCounts={catalog.categoryCounts}
      activeFilterCount={catalog.activeFilterCount}
      filterState={catalog.filterState}
      mobileFiltersOpen={catalog.mobileFiltersOpen}
      creatingTemplateId={catalog.creatingTemplateId}
      actionError={catalog.actionError}
      onSelectWorkspaceId={catalog.setActiveWorkspaceId}
      onOpenMobileFilters={() => catalog.setMobileFiltersOpen(true)}
      onCloseMobileFilters={() => catalog.setMobileFiltersOpen(false)}
      onSearchChange={catalog.setSearch}
      onSelectCategory={catalog.setCategory}
      onSelectTone={catalog.setTone}
      onSelectColorFamily={catalog.setColorFamily}
      onSelectPriceRange={catalog.setPriceRange}
      onToggleFeature={catalog.toggleFeature}
      onSelectSort={catalog.setSort}
      onClearAllFilters={catalog.clearAllFilters}
      onUseTemplate={(id) => void catalog.handleUseTemplate(id)}
    />
  );
}
