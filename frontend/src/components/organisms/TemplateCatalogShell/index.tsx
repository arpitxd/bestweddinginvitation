'use client';

import Link from 'next/link';
import {
  ArrowLeft,
  Briefcase,
  Search,
  SlidersHorizontal,
  User,
  X,
} from 'lucide-react';
import { AlertBanner } from '@/components/atoms/AlertBanner';
import { BrandLogo } from '@/components/atoms/BrandLogo';
import { Button } from '@/components/atoms/Button';
import { Input } from '@/components/atoms/Input';
import { TemplateCatalogCard } from '@/components/molecules/TemplateCatalogCard';
import { TemplateFilterSidebar } from '@/components/molecules/TemplateFilterSidebar';
import {
  CATEGORY_OPTIONS,
  getCategoryLabel,
  getColorFamilyLabel,
  getFeatureLabel,
  getPriceRangeLabel,
  SORT_OPTIONS,
  type TemplateSortOption,
} from '@/lib/templates/catalogFilter';
import type { TemplateCatalogShellProps } from './types';

export function TemplateCatalogShell({
  isAuthenticated,
  workspaces,
  activeWorkspace,
  totalCount,
  filteredTemplates,
  categoryCounts,
  activeFilterCount,
  filterState,
  mobileFiltersOpen,
  creatingTemplateId,
  actionError,
  onSelectWorkspaceId,
  onOpenMobileFilters,
  onCloseMobileFilters,
  onSearchChange,
  onSelectCategory,
  onSelectTone,
  onSelectColorFamily,
  onSelectPriceRange,
  onToggleFeature,
  onSelectSort,
  onClearAllFilters,
  onUseTemplate,
}: TemplateCatalogShellProps) {
  return (
    <div className="ui-catalog-shell">
      <header className="ui-catalog-shell__header">
        <div className="ui-catalog-shell__header-inner">
          <Link href="/" className="no-underline">
            <BrandLogo variant="dark" size="md" />
          </Link>

          <div className="flex flex-wrap items-center gap-2.5">
            {isAuthenticated ? (
              <Link
                href="/dashboard"
                className="inline-flex h-9 items-center gap-1.5 rounded-xl border border-[#dfd6cb] bg-white px-3.5 text-sm font-semibold text-[#26141d] hover:bg-[#faf6f0]"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                <span>Back to Dashboard</span>
              </Link>
            ) : (
              <>
                <Link
                  href="/login"
                  className="inline-flex h-9 items-center rounded-xl border border-[#dfd6cb] bg-white px-4 text-sm font-semibold text-[#26141d] hover:bg-[#faf6f0]"
                >
                  Sign In
                </Link>
                <Link
                  href="/dashboard"
                  className="inline-flex h-9 items-center rounded-xl bg-[#2f1422] px-4 text-sm font-semibold text-[#fbf7f0] hover:bg-[#411d30]"
                >
                  Dashboard
                </Link>
              </>
            )}
          </div>
        </div>
      </header>

      <main className="ui-catalog-shell__main">
        <div className="ui-catalog-shell__hero-bar">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-[#7d5320]">
              Wedding Invitation Catalog
            </p>
            <h1
              className="mt-1 text-2xl font-bold text-[#26141d] sm:text-3xl"
              style={{ fontFamily: 'Georgia, serif' }}
            >
              Choose Your Wedding Website Template
            </h1>
          </div>

          <div className="w-full md:w-80">
            <Input
              id="catalog-search"
              label="Search templates"
              placeholder="Search palace, ivory, temple..."
              value={filterState.search}
              leftIcon={<Search className="h-4 w-4" />}
              onChange={(e) => onSearchChange(e.target.value)}
            />
          </div>
        </div>

        {activeWorkspace && (
          <div className="ui-catalog-shell__workspace-bar" role="status">
            <div className="flex items-center gap-2">
              {activeWorkspace.type === 'agency' ? (
                <Briefcase className="h-4 w-4 shrink-0" aria-hidden="true" />
              ) : (
                <User className="h-4 w-4 shrink-0" aria-hidden="true" />
              )}
              <span>
                Creating invite in: <strong>{activeWorkspace.name}</strong> (
                {activeWorkspace.type === 'agency' ? 'Agency' : 'Personal'} ·{' '}
                {activeWorkspace.credits_balance} Credits)
              </span>
            </div>

            {workspaces.length > 1 && (
              <label className="flex items-center gap-2 text-xs font-semibold">
                <span>Switch workspace:</span>
                <select
                  aria-label="Active workspace"
                  value={activeWorkspace.id}
                  onChange={(e) => onSelectWorkspaceId(e.target.value)}
                  className="rounded-lg border border-[#dfd6cb] bg-white px-2.5 py-1 text-xs font-semibold text-[#26141d]"
                >
                  {workspaces.map((ws) => (
                    <option key={ws.id} value={ws.id}>
                      {ws.name} ({ws.type})
                    </option>
                  ))}
                </select>
              </label>
            )}
          </div>
        )}

        {actionError && <AlertBanner tone="error" message={actionError} />}

        <div className="ui-catalog-shell__mobile-bar">
          <div className="ui-catalog-shell__quick-pills">
            {CATEGORY_OPTIONS.map((opt) => {
              const active = filterState.category === opt.value;
              return (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => onSelectCategory(opt.value)}
                  className={`ui-catalog-shell__quick-pill ${
                    active ? 'ui-catalog-shell__quick-pill--active' : ''
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>

          <Button
            variant="outline"
            size="sm"
            leftIcon={<SlidersHorizontal className="h-3.5 w-3.5" />}
            onClick={onOpenMobileFilters}
          >
            Filters{activeFilterCount > 0 ? ` (${activeFilterCount})` : ''}
          </Button>
        </div>

        <div className="ui-catalog-shell__body">
          <aside className="ui-catalog-shell__sidebar-desktop" aria-label="Template filters">
            <TemplateFilterSidebar
              filterState={filterState}
              categoryCounts={categoryCounts}
              activeFilterCount={activeFilterCount}
              onSelectCategory={onSelectCategory}
              onSelectTone={onSelectTone}
              onSelectColorFamily={onSelectColorFamily}
              onSelectPriceRange={onSelectPriceRange}
              onToggleFeature={onToggleFeature}
              onClearAll={onClearAllFilters}
            />
          </aside>

          <section className="ui-catalog-shell__content" aria-label="Template results">
            <div className="ui-catalog-shell__toolbar">
              <p className="text-sm font-semibold text-[#524048]">
                Showing {filteredTemplates.length} of {totalCount} templates
              </p>

              <label className="flex items-center gap-2 text-sm font-medium text-[#524048]">
                <span>Sort:</span>
                <select
                  aria-label="Sort templates"
                  value={filterState.sort}
                  onChange={(e) =>
                    onSelectSort(e.target.value as TemplateSortOption)
                  }
                  className="rounded-xl border border-[#dfd6cb] bg-white px-3 py-1.5 text-sm font-semibold text-[#26141d]"
                >
                  {SORT_OPTIONS.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </label>
            </div>

            {activeFilterCount > 0 && (
              <div className="ui-catalog-shell__chips">
                {filterState.search.trim() && (
                  <button
                    type="button"
                    onClick={() => onSearchChange('')}
                    className="ui-catalog-shell__chip"
                  >
                    <span>Search: &ldquo;{filterState.search}&rdquo;</span>
                    <X className="h-3 w-3" aria-hidden="true" />
                  </button>
                )}

                {filterState.category !== 'all' && (
                  <button
                    type="button"
                    onClick={() => onSelectCategory('all')}
                    className="ui-catalog-shell__chip"
                  >
                    <span>{getCategoryLabel(filterState.category)}</span>
                    <X className="h-3 w-3" aria-hidden="true" />
                  </button>
                )}

                {filterState.tone !== 'all' && (
                  <button
                    type="button"
                    onClick={() => onSelectTone('all')}
                    className="ui-catalog-shell__chip"
                  >
                    <span>
                      Tone: {filterState.tone === 'dark' ? 'Dark' : 'Light'}
                    </span>
                    <X className="h-3 w-3" aria-hidden="true" />
                  </button>
                )}

                {filterState.colorFamily !== 'all' && (
                  <button
                    type="button"
                    onClick={() => onSelectColorFamily('all')}
                    className="ui-catalog-shell__chip"
                  >
                    <span>{getColorFamilyLabel(filterState.colorFamily)}</span>
                    <X className="h-3 w-3" aria-hidden="true" />
                  </button>
                )}

                {filterState.priceRange !== 'all' && (
                  <button
                    type="button"
                    onClick={() => onSelectPriceRange('all')}
                    className="ui-catalog-shell__chip"
                  >
                    <span>{getPriceRangeLabel(filterState.priceRange)}</span>
                    <X className="h-3 w-3" aria-hidden="true" />
                  </button>
                )}

                {filterState.features.map((feat) => (
                  <button
                    key={feat}
                    type="button"
                    onClick={() => onToggleFeature(feat)}
                    className="ui-catalog-shell__chip"
                  >
                    <span>{getFeatureLabel(feat)}</span>
                    <X className="h-3 w-3" aria-hidden="true" />
                  </button>
                ))}
              </div>
            )}

            {filteredTemplates.length === 0 ? (
              <div className="ui-catalog-shell__empty">
                <p className="text-base font-bold text-[#26141d]">
                  No templates match those filters
                </p>
                <p className="text-sm text-[#6b5a62]">
                  Try clearing a filter or searching a broader style keyword.
                </p>
                <Button variant="outline" onClick={onClearAllFilters}>
                  Reset Filters
                </Button>
              </div>
            ) : (
              <div className="ui-catalog-shell__grid">
                {filteredTemplates.map((template) => (
                  <TemplateCatalogCard
                    key={template.id}
                    template={template}
                    workspaceCreditsBalance={
                      activeWorkspace?.credits_balance ?? 0
                    }
                    isCreating={creatingTemplateId === template.id}
                    isDisabled={creatingTemplateId !== null}
                    onUseTemplate={onUseTemplate}
                  />
                ))}
              </div>
            )}
          </section>
        </div>
      </main>

      {mobileFiltersOpen && (
        <div
          className="ui-catalog-shell__drawer-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile template filters"
        >
          <div className="ui-catalog-shell__drawer">
            <div className="flex items-center justify-between">
              <span className="text-base font-bold text-[#26141d]">
                Filter Templates
              </span>
              <button
                type="button"
                aria-label="Close filters"
                onClick={onCloseMobileFilters}
                className="rounded-full border border-[#dfd6cb] bg-white p-1.5"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <TemplateFilterSidebar
              filterState={filterState}
              categoryCounts={categoryCounts}
              activeFilterCount={activeFilterCount}
              onSelectCategory={onSelectCategory}
              onSelectTone={onSelectTone}
              onSelectColorFamily={onSelectColorFamily}
              onSelectPriceRange={onSelectPriceRange}
              onToggleFeature={onToggleFeature}
              onClearAll={onClearAllFilters}
            />

            <Button fullWidth onClick={onCloseMobileFilters}>
              Show {filteredTemplates.length} Templates
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
