import type {
  TemplateCatalogFilterState,
  TemplatePriceRange,
  TemplateThemeTone,
} from '@/lib/templates/catalogFilter';
import type {
  TemplateCategory,
  TemplateColorFamily,
  TemplateFeatureTag,
} from '@/templates/shared/types';

export interface TemplateFilterSidebarProps {
  filterState: TemplateCatalogFilterState;
  categoryCounts: Record<string, number>;
  activeFilterCount: number;
  onSelectCategory: (category: TemplateCategory | 'all') => void;
  onSelectTone: (tone: TemplateThemeTone) => void;
  onSelectColorFamily: (colorFamily: TemplateColorFamily | 'all') => void;
  onSelectPriceRange: (priceRange: TemplatePriceRange) => void;
  onToggleFeature: (feature: TemplateFeatureTag) => void;
  onClearAll: () => void;
}
