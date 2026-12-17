import type {
  TemplateCatalogFilterState,
  TemplatePriceRange,
  TemplateSortOption,
  TemplateThemeTone,
} from '@/lib/templates/catalogFilter';
import type {
  TemplateCategory,
  TemplateColorFamily,
  TemplateFeatureTag,
  TemplateMeta,
} from '@/templates/shared/types';
import type { TemplateId, Workspace } from '@/types/invitation';

export interface TemplateCatalogShellProps {
  isAuthenticated: boolean;
  workspaces: Workspace[];
  activeWorkspace: Workspace | null;
  totalCount: number;
  filteredTemplates: TemplateMeta[];
  categoryCounts: Record<string, number>;
  activeFilterCount: number;
  filterState: TemplateCatalogFilterState;
  mobileFiltersOpen: boolean;
  creatingTemplateId: TemplateId | null;
  actionError: string | null;
  onSelectWorkspaceId: (workspaceId: string) => void;
  onOpenMobileFilters: () => void;
  onCloseMobileFilters: () => void;
  onSearchChange: (value: string) => void;
  onSelectCategory: (category: TemplateCategory | 'all') => void;
  onSelectTone: (tone: TemplateThemeTone) => void;
  onSelectColorFamily: (colorFamily: TemplateColorFamily | 'all') => void;
  onSelectPriceRange: (priceRange: TemplatePriceRange) => void;
  onToggleFeature: (feature: TemplateFeatureTag) => void;
  onSelectSort: (sort: TemplateSortOption) => void;
  onClearAllFilters: () => void;
  onUseTemplate: (templateId: TemplateId) => void;
}
