# PRD: Dedicated Template Catalog & Filter Page (`/templates`)

> **Product:** `BestWeddingInvitation`  
> **Change Summary:** Replace the cramped 3-card `CreateInvitationModal` popup on `/dashboard` with a scalable, full-page **Template Catalog & Filter Experience (`/templates`)** that supports dozens of coded templates, rich filters (category, theme, price, features, search, sort), public discovery, and seamless 1-click draft creation for both Couples and Wedding Planners.

---

## 1. Problem & Goal
- **Current Limitation:** Clicking *"Create New Invitation"* on `/dashboard` opens `CreateInvitationModal`, which only fits ~3 small cards and has no search, category, theme, or price filtering. As more custom-coded templates are added under `src/templates/`, a modal becomes unusable.
- **Target Experience:**
  1. **From `/dashboard` (Authenticated Couple / Planner):** Clicking *"Create New Invitation"* navigates to `/templates?workspaceId=<activeWorkspaceId>` (showing the active workspace context banner + credit balance if agency). Clicking **"Use Template"** creates a draft in that workspace and opens `/builder/[id]`.
  2. **From `/` Landing Page (Public Discovery):** Clicking *"Browse All Templates"* / *"Templates"* opens `/templates` with zero login wall. Visitors can filter, preview **"Live Demo"** (`/demo/[id]?to=Guest`), or click **"Use Template"** (which routes to `/login?next=/templates?select=<templateId>` and auto-creates/opens the builder right after sign-in).

---

## 2. Complete Filter & Sort List

### A. Keyword Search
- Free-text search matching `label`, `tagline`, `category` label, `colorFamily`, `tags`, and `tierLabel`.

### B. Filter Dimensions
1. **Category / Wedding Style (`category` — Single or Multi-select):**
   - `all` — All Templates
   - `royal-palace` — Royal & Palace
   - `pan-indian` — Pan-Indian Traditional
   - `south-indian` — South Indian / Temple
   - `modern-minimal` — Modern & Minimalist
   - `destination` — Destination & Floral
   - `christian` — Christian / Church
   - `sikh` — Sikh / Anand Karaj
   - `nikah` — Muslim / Nikah
   *(Note: Show counts per category or hide empty categories behind a subtle disabled/0-count state or show all supported tags cleanly—prefer showing all active categories + upcoming/registered counts cleanly.)*
2. **Theme Tone (`isDark` / `themeTone`):**
   - `all` — All Tones
   - `dark` — Dark Luxury (Evening / Royal)
   - `light` — Light & Ivory (Daytime / Minimal)
3. **Color Palette (`colorFamily`):**
   - `plum-gold` — Plum & Antique Gold
   - `ivory-sage` — Ivory & Sage
   - `maroon-marigold` — Maroon & Marigold
   - `pastel-rose` — Pastel & Champagne
   - `emerald-gold` — Emerald & Gold
4. **Price Range & Tier (`priceRange` / `tierLabel`):**
   - `all` — Any Price
   - `under-1500` — Under ₹1,500 (Budget)
   - `1500-2999` — ₹1,500 – ₹2,999 (Signature & Premium)
   - `3000-plus` — ₹3,000+ (Royal Collection)
5. **Included Features (`features` — Multi-select checkboxes/pills):**
   - `music` — Ambient Music Player
   - `video` — Video Story Embed
   - `multi-event` — Multi-Event Schedule
   - `livestream` — Live Stream Section
   - `whitelabel` — Planner White-Label Ready

### C. Sort Options (`sort`)
- `popular` — Featured / Popular (Default)
- `price-asc` — Price: Low to High
- `price-desc` — Price: High to Low
- `newest` — Newest Added

### D. URL Query Sync & UX Controls
- Sync active filters into URL query params (e.g., `/templates?category=royal-palace&tone=dark&price=1500-2999&sort=price-asc`) so views can be shared or bookmarked.
- Display active filter chips above the grid with 1-click removal and **"Clear All Filters"**.
- Show live count (`Showing X of Y templates`) and a friendly Empty State (*"No templates match those filters"* + **"Reset Filters"** button).

---

## 3. Data Model Updates (`TemplateMeta`)

Extend `TemplateMeta` in `src/templates/shared/types.ts` so every template's `meta.ts` powers the catalog automatically:

```ts
export type TemplateCategory =
  | 'royal-palace'
  | 'pan-indian'
  | 'south-indian'
  | 'modern-minimal'
  | 'destination'
  | 'christian'
  | 'sikh'
  | 'nikah';

export type TemplateColorFamily =
  | 'plum-gold'
  | 'ivory-sage'
  | 'maroon-marigold'
  | 'pastel-rose'
  | 'emerald-gold';

export type TemplateFeatureTag =
  | 'music'
  | 'video'
  | 'multi-event'
  | 'livestream'
  | 'whitelabel';

// Add to TemplateMeta:
category: TemplateCategory;
colorFamily: TemplateColorFamily;
features: TemplateFeatureTag[];
tags: string[]; // searchable keywords, e.g. ['udaipur', 'gold', 'mandala']
sortOrder: number; // controls 'Featured / Popular' order
isNew?: boolean;
```

Update the 3 existing `meta.ts` files (`royal-heritage`, `ivory-minimalist`, `temple-lotus`) with accurate categories, color families, feature tags, preview image URLs, and `sortOrder`.

---

## 4. UI / UX Layout Requirements

### Desktop (`>= 1024px`)
- **Top Page Header:** `BrandLogo` + Back to Dashboard (if logged in) or Sign In / Dashboard CTA (if logged out), Active Workspace indicator banner (e.g., *"Creating invite in: Studio Elegance (Agency · 5 Credits)"* with workspace switcher link if multiple workspaces exist), and Keyword Search input.
- **2-Column Catalog Body:**
  - **Left Sticky Filter Sidebar (`260px`):** Category, Theme Tone, Color Palette swatches, Price Range, and Features checkboxes + Clear button.
  - **Right Catalog Grid (`3 columns` on xl, `2 columns` on md):**
    - Top bar: Result count + Active filter chips + Sort dropdown.
    - **Template Catalog Card:**
      - Rich visual preview frame (showing hero image/color gradient + highlight badge + Dark/Light pill + Template tier).
      - Title, Category label, concise 2-line tagline, and **Price badge (`₹2,999`)** (plus `"or 1 Credit"` subtitle when active workspace has credits).
      - Dual CTAs: **"Live Demo"** (opens `/demo/[id]?to=Guest` in new tab or current tab) and **"Use Template"** (primary CTA with loading state while creating draft).

### Mobile (`375px` – `767px`)
- Horizontal scrollable Category quick-pills at top + a **"Filters (count)"** button that opens a clean mobile slide-over/modal filter drawer.
- 1-column card grid with zero horizontal overflow.

---

## 5. Technical Architecture & File Changes

1. **Extend `src/templates/shared/types.ts` & existing `meta.ts` files:** Add `category`, `colorFamily`, `features`, `tags`, `sortOrder`, `previewImageUrl`.
2. **Create Pure Filter & Sort Engine (`src/lib/templates/catalogFilter.ts` + `catalogFilter.test.ts`):**
   - Functions: `filterAndSortTemplates(templates, filterState)`, `parseFilterSearchParams(searchParams)`, `buildFilterSearchParams(filterState)`, `countActiveFilters(filterState)`.
   - Export clean option constants (`CATEGORY_OPTIONS`, `THEME_TONE_OPTIONS`, `COLOR_FAMILY_OPTIONS`, `PRICE_RANGE_OPTIONS`, `FEATURE_OPTIONS`, `SORT_OPTIONS`).
3. **Create `/templates` Route (`src/app/templates/page.tsx` & `TemplatesCatalogView.tsx`):**
   - Server component reads optional authenticated user + user's `workspaces` (if logged in) and `searchParams` (`workspaceId`, `select`, plus initial filters).
   - If `?select=<templateId>` is present and user is authenticated, either auto-create or highlight and trigger draft creation smoothly.
   - Build Atomic Design components:
     - `src/components/molecules/TemplateCatalogCard/`
     - `src/components/molecules/TemplateFilterSidebar/`
     - `src/components/organisms/TemplateCatalogShell/`
4. **Retire `CreateInvitationModal` from `/dashboard`:**
   - Update `DashboardShell` (`src/components/organisms/DashboardShell/index.tsx`): clicking **"Create New Invitation"** navigates to `/templates?workspaceId=${activeWorkspace.id}` (using `Link` or `router.push`) instead of opening `CreateInvitationModal`.
   - Clean up unused `CreateInvitationModal` state in `useWorkspaceDashboard` / `DashboardView` (and remove `CreateInvitationModal` component & tests cleanly if no longer referenced anywhere).
5. **Update Navigation Links on Landing Page:**
   - Update `LandingNavbar`, `LandingHero`, and `TemplateShowcaseSection` so `"Explore All Templates"` / `"Templates"` links cleanly to `/templates`.

---

## 6. Acceptance Criteria
- [ ] Clicking **"Create New Invitation"** on `/dashboard` navigates to `/templates?workspaceId=...` (no modal opens).
- [ ] Visiting `/templates` while logged out works cleanly and allows filtering, sorting, and launching `/demo/[id]`.
- [ ] Filtering by Category, Theme Tone, Color Family, Price Range, Features, Search, and Sort updates the displayed cards accurately and syncs to URL query params.
- [ ] Clicking **"Use Template"** while logged in creates a draft in the active workspace and redirects to `/builder/[id]`.
- [ ] Clicking **"Use Template"** while logged out redirects to `/login` and returns to `/templates?select=[id]` after auth.
- [ ] Mobile viewport (`375px`) has no horizontal overflow and filter drawer works cleanly.
- [ ] `npm run typecheck`, `npm run test`, `npm run lint`, and `npm run build` all pass.

---

## 7. Copy-Pasteable Coding Agent Prompt

```text
Read PRD_TEMPLATE_CATALOG_PAGE.md in the workspace root and inspect `src/templates/registry.ts`, `src/templates/shared/types.ts`, `src/components/organisms/DashboardShell/`, `src/hooks/useWorkspaceDashboard.ts`, and `src/components/molecules/CreateInvitationModal/`.

Implement the complete Template Catalog & Filter Page (`/templates`) per PRD_TEMPLATE_CATALOG_PAGE.md:
1. Extend `TemplateMeta` in `src/templates/shared/types.ts` and update `royal-heritage`, `ivory-minimalist`, and `temple-lotus` `meta.ts` files with `category`, `colorFamily`, `features`, `tags`, `sortOrder`, and `previewImageUrl`.
2. Create `src/lib/templates/catalogFilter.ts` (filter/sort pure helpers, URL query parsing/serialization, and filter option constants) with comprehensive Vitest tests.
3. Build Atomic Design catalog UI (`TemplateCatalogCard`, `TemplateFilterSidebar` with desktop sticky sidebar + mobile filter drawer, `TemplateCatalogShell`) and wire `src/app/templates/page.tsx` + `TemplatesCatalogView.tsx`.
   - Support public browsing (logged out -> "Use Template" routes via `/login` with return redirect) and authenticated workspace draft creation (`workspaceId` param -> creates draft via `createDraftInvitation` -> navigates to `/builder/[id]`).
   - Support `?select=<templateId>` post-login handoff.
4. Update `DashboardShell`, `DashboardView`, and `useWorkspaceDashboard` so "Create New Invitation" navigates to `/templates?workspaceId=${activeWorkspace.id}` instead of opening `CreateInvitationModal` (remove unused `CreateInvitationModal` references/files).
5. Add a "Browse All Templates" link/CTA in `TemplateShowcaseSection` and ensure `LandingNavbar` / `LandingHero` point smoothly to `/templates`.
6. Update/add Vitest tests and verify `npm run typecheck`, `npm run test`, `npm run lint`, and `npm run build` all pass cleanly.
```
