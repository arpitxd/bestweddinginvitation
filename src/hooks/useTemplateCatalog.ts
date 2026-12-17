import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { createBrowserSupabaseClient } from '@/lib/supabase/client';
import {
  buildFilterSearchParams,
  countActiveFilters,
  countTemplatesByCategory,
  DEFAULT_CATALOG_FILTER_STATE,
  filterAndSortTemplates,
  type TemplateCatalogFilterState,
  type TemplatePriceRange,
  type TemplateSortOption,
  type TemplateThemeTone,
} from '@/lib/templates/catalogFilter';
import { createDraftInvitation } from '@/lib/workspace/workspaceService';
import { getAllTemplates, isRegisteredTemplate } from '@/templates/registry';
import type {
  TemplateCategory,
  TemplateColorFamily,
  TemplateFeatureTag,
} from '@/templates/shared/types';
import type { TemplateId, Workspace } from '@/types/invitation';

export interface UseTemplateCatalogOptions {
  isAuthenticated: boolean;
  workspaces: Workspace[];
  initialWorkspaceId: string | null;
  initialFilterState: TemplateCatalogFilterState;
  initialSelectedTemplateId?: string | null;
}

export function useTemplateCatalog({
  isAuthenticated,
  workspaces,
  initialWorkspaceId,
  initialFilterState,
  initialSelectedTemplateId,
}: UseTemplateCatalogOptions) {
  const router = useRouter();
  const [filterState, setFilterState] =
    useState<TemplateCatalogFilterState>(initialFilterState);
  const [activeWorkspaceId, setActiveWorkspaceId] = useState<string | null>(
    initialWorkspaceId ?? workspaces[0]?.id ?? null
  );
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [creatingTemplateId, setCreatingTemplateId] =
    useState<TemplateId | null>(null);
  const [actionError, setActionError] = useState<string | null>(null);

  const autoSelectHandledRef = useRef(false);

  const allTemplates = useMemo(
    () => getAllTemplates().map((entry) => entry.meta),
    []
  );

  const filteredTemplates = useMemo(
    () => filterAndSortTemplates(allTemplates, filterState),
    [allTemplates, filterState]
  );

  const categoryCounts = useMemo(
    () => countTemplatesByCategory(allTemplates),
    [allTemplates]
  );

  const activeFilterCount = useMemo(
    () => countActiveFilters(filterState),
    [filterState]
  );

  const activeWorkspace = useMemo(
    () =>
      workspaces.find((ws) => ws.id === activeWorkspaceId) ??
      workspaces[0] ??
      null,
    [activeWorkspaceId, workspaces]
  );

  // Sync filter changes cleanly to URL query params without triggering full SSR reloads
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const params = buildFilterSearchParams(filterState, {
      workspaceId: activeWorkspace?.id ?? null,
    });
    const nextSearch = params.toString();
    const nextUrl = nextSearch ? `/templates?${nextSearch}` : '/templates';
    window.history.replaceState(null, '', nextUrl);
  }, [activeWorkspace?.id, filterState]);

  const handleUseTemplate = useCallback(
    async (templateId: TemplateId) => {
      setActionError(null);

      if (!isAuthenticated || !activeWorkspace) {
        const returnPath = `/templates?select=${encodeURIComponent(templateId)}`;
        router.push(`/login?next=${encodeURIComponent(returnPath)}`);
        return;
      }

      setCreatingTemplateId(templateId);
      try {
        const supabase = createBrowserSupabaseClient();
        const { invitation } = await createDraftInvitation(supabase, {
          workspaceId: activeWorkspace.id,
          templateId,
          isWhitelabel: activeWorkspace.type === 'agency',
        });

        router.push(`/builder/${invitation.id}`);
      } catch (error) {
        setActionError(
          error instanceof Error
            ? error.message
            : 'Unable to create draft invitation right now.'
        );
        setCreatingTemplateId(null);
      }
    },
    [activeWorkspace, isAuthenticated, router]
  );

  // Post-login `?select=<templateId>` handoff
  useEffect(() => {
    if (
      autoSelectHandledRef.current ||
      !initialSelectedTemplateId ||
      !isAuthenticated ||
      !activeWorkspace ||
      !isRegisteredTemplate(initialSelectedTemplateId)
    ) {
      return;
    }

    autoSelectHandledRef.current = true;
    void handleUseTemplate(initialSelectedTemplateId);
  }, [
    activeWorkspace,
    handleUseTemplate,
    initialSelectedTemplateId,
    isAuthenticated,
  ]);

  const setSearch = useCallback((search: string) => {
    setFilterState((prev) => ({ ...prev, search }));
  }, []);

  const setCategory = useCallback((category: TemplateCategory | 'all') => {
    setFilterState((prev) => ({ ...prev, category }));
  }, []);

  const setTone = useCallback((tone: TemplateThemeTone) => {
    setFilterState((prev) => ({ ...prev, tone }));
  }, []);

  const setColorFamily = useCallback(
    (colorFamily: TemplateColorFamily | 'all') => {
      setFilterState((prev) => ({ ...prev, colorFamily }));
    },
    []
  );

  const setPriceRange = useCallback((priceRange: TemplatePriceRange) => {
    setFilterState((prev) => ({ ...prev, priceRange }));
  }, []);

  const toggleFeature = useCallback((feature: TemplateFeatureTag) => {
    setFilterState((prev) => ({
      ...prev,
      features: prev.features.includes(feature)
        ? prev.features.filter((f) => f !== feature)
        : [...prev.features, feature],
    }));
  }, []);

  const setSort = useCallback((sort: TemplateSortOption) => {
    setFilterState((prev) => ({ ...prev, sort }));
  }, []);

  const clearAllFilters = useCallback(() => {
    setFilterState((prev) => ({
      ...DEFAULT_CATALOG_FILTER_STATE,
      sort: prev.sort,
    }));
  }, []);

  return {
    allTemplates,
    filteredTemplates,
    categoryCounts,
    activeFilterCount,
    filterState,
    activeWorkspace,
    workspaces,
    mobileFiltersOpen,
    creatingTemplateId,
    actionError,
    setMobileFiltersOpen,
    setActiveWorkspaceId,
    setSearch,
    setCategory,
    setTone,
    setColorFamily,
    setPriceRange,
    toggleFeature,
    setSort,
    clearAllFilters,
    handleUseTemplate,
  };
}
