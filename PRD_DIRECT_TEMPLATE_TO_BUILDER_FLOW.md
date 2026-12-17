# PRD: Direct Template-to-Builder Flow & Streamlined Builder Onboarding

> **Product:** `BestWeddingInvitation`  
> **Author:** Product Head & Co-founder  
> **Objective:** Eliminate two high-friction conversion leaks in the core creation funnel:
> 1. Clicking **"Use Template"** on any homepage card (`/`) currently lands users on `/templates` (stranding logged-out users on the catalog page and flashing the catalog for logged-in users) instead of taking them straight toward building that template.
> 2. Entering `/builder/[id]` immediately forces **Step 1: "1. Template & URL Slug"** with all 6 templates displayed again—even though the user *just* selected their template.

---

## 1. Product Diagnosis (Why This Hurts Conversion)

1. **Broken Intent Continuity (`/` → `/templates`):**
   - When a visitor sees *Coastal Breeze* on the homepage and clicks **"Use Template"**, their template decision is **already made**.
   - Currently, `TemplateShowcaseSection` links to `/templates?select=<templateId>`.
     - **Logged-out visitors** land on `/templates`, where `useTemplateCatalog` skips auto-creation because `isAuthenticated` is `false` (and `window.history.replaceState` strips `?select=` from the URL). The user is stranded back on a template catalog page and has to click **"Use Template"** a second time.
     - **Logged-in users** see `/templates` flash while client hydration triggers draft creation.
2. **Redundant Choice & Premature Slug Lock in Builder (`/builder/[id]`):**
   - The moment a user enters the builder, **Step 1 (`1. Template & URL Slug`)** asks them to choose from all 6 templates again and blocks progression behind an intimidating permanent URL slug lock dialog—before they have even typed the bride and groom's names.
   - Leading with **Couple & Photos** gives immediate emotional payoff (the live preview updates with their names and date within 5 seconds), while moving **URL Slug** to the final pre-publish step and tucking **Switch Template** behind a subtle header pill preserves flexibility without killing momentum.

---

## 2. Target User Flows

```mermaid
flowchart LR
  H["Homepage (/) Card: Use Template"] --> S["GET /start?template=id"]
  C["Catalog (/templates) Card: Use Template"] -->|Logged in| D["Create Draft -> /builder/id"]
  C -->|Logged out| L["/login?next=/start?template=id"]
  S -->|Logged out| L
  L -->|Auth Callback / Magic Link| S
  S -->|Logged in| D
  D --> B["Builder (/builder/id) Opens on Step 1: Couple & Photos"]
```

### Flow 1: Homepage Card "Use Template" → Direct Builder
- **Unauthenticated User:**
  1. Clicks **"Use Template"** on any template card in `TemplateShowcaseSection` on `/`.
  2. Navigates to `/start?template=<templateId>` (must NOT be prefetched by Next.js `<Link>`).
  3. `/start` detects no active session and immediately redirects (`307`) to `/login?next=%2Fstart%3Ftemplate%3D<templateId>`.
  4. User signs in via Google OAuth or Email Magic Link.
  5. Auth redirects back to `/start?template=<templateId>`.
  6. `/start` ensures the user's workspace exists, creates a draft invitation for `<templateId>`, and redirects (`307`) directly to `/builder/<newInvitationId>`.
  7. **Result:** The user never sees `/templates` at all.
- **Authenticated User:**
  1. Clicks **"Use Template"** on any template card on `/`.
  2. `/start?template=<templateId>` creates the draft invitation server-side in their default workspace and redirects (`307`) directly to `/builder/<newInvitationId>`.
  3. **Result:** Single click → straight into `/builder/<newInvitationId>`.
- **Direct URL Fallback (`/templates?select=<templateId>`):**
  - If someone visits `/templates?select=<templateId>` while **unauthenticated** (with a valid registered template ID), the `/templates` server page must immediately redirect to `/login?next=%2Fstart%3Ftemplate%3D<templateId>` instead of rendering the catalog and dropping the selection.
  - Note: **"Browse Templates"** / **"Browse All Templates"** buttons still route to `/templates` as intended for browsing.

### Flow 2: Template Catalog (`/templates`) "Use Template"
- **Authenticated User:** Continues creating the draft in the selected `activeWorkspace` (`personal` or `agency`) and navigating straight to `/builder/<newInvitationId>`.
- **Unauthenticated User:** Redirects to `/login?next=%2Fstart%3Ftemplate%3D<templateId>` so post-login lands directly in the builder without bouncing back through the catalog UI.

### Flow 3: Streamlined Builder (`/builder/[id]`) Without Re-Asking Template
1. **Builder Opens Directly on Step 1: `1. Couple & Photos`**
   - User immediately sees **Primary Wedding Date**, **Couple Names & Parents**, **Our Families**, and **Couple/Hero Photos**—with their chosen template live-rendering on the right.
2. **Reorder the 5 Builder Steps:**
   - **Step 1:** `1. Couple & Photos`
   - **Step 2:** `2. Events`
   - **Step 3:** `3. Story & Gallery`
   - **Step 4:** `4. Venue & Audio` *(Venue & Travel Guide, Livestream, Ambient Music)*
   - **Step 5:** `5. Link & Branding` *(Custom `/i/[slug]` URL Slug + Slug Lock confirmation, and Agency White-Label footer settings)*
3. **Compact Selected Template Bar + Optional Switcher Modal:**
   - Replace the upfront 6-card grid with a clean, single-line **Active Template badge** in the builder topbar or top of the editor (e.g., `Theme: Coastal Breeze · ₹2,499` with a subtle **`Change`** button).
   - Clicking **`Change`** opens a lightweight **"Switch Template" Modal** containing the registered templates so users *can* still switch templates if they change their mind later—without ever being asked upfront.
4. **URL Slug Confirmation Timing:**
   - Moving the URL Slug input to **Step 5 (`5. Link & Branding`)** ensures users are never interrupted by the *"Confirm Your Invitation URL Slug"* lock modal before they have entered couple names and events.
   - On Step 5, the user can edit `/i/[slug]`, see real-time availability, and explicitly click **"Confirm & Lock URL Slug"** (or confirm when clicking **Publish Invitation** if not yet locked).

---

## 3. Functional Requirements & Edge Cases

### FR-1: Server Route `/start` (`frontend/src/app/start/route.ts`)
- Accepts query params:
  - `template` (required): validated with `isRegisteredTemplate(template)`. If missing or invalid, redirect to `/templates`.
  - `workspaceId` (optional): if provided and user is authenticated, verify that the workspace belongs to `user.id` (from `fetchUserWorkspaces`). If not owned or omitted, fall back to the user's personal/first workspace (`ensurePersonalWorkspace`).
- Auth check:
  - If `!isSupabaseConfigured()`, redirect to `/login`.
  - If `!user`, redirect to `/login?next=${encodeURIComponent(startPath)}` (preserving `template` and optional valid `workspaceId`).
- Draft creation:
  - Call `createDraftInvitation(supabase, { workspaceId, templateId, isWhitelabel: targetWorkspace.type === 'agency' })`.
  - Redirect (`307`) to `/builder/${invitation.id}`.
- **Prefetch Safety (Critical):**
  - Any button/link pointing to `/start?template=...` (such as `TemplateShowcaseSection` on `/`) MUST use a native `<a href="/start?template=...">` or `<Link prefetch={false}>` so Next.js viewport/hover prefetching **never** triggers premature draft creation in Supabase.

### FR-2: Homepage Card CTAs (`frontend/src/components/molecules/TemplateShowcaseSection/index.tsx`)
- Change each card's **"Use Template"** link from `/templates?select=${encodeURIComponent(item.id)}` to `/start?template=${encodeURIComponent(item.id)}` using `<a ...>` (no prefetch).
- Keep **"Live Demo"** (`/demo/${item.id}?to=...`) and **"Browse All Templates"** (`/templates`) unchanged.

### FR-3: Catalog Fallback & Handoff (`frontend/src/app/templates/page.tsx` & `frontend/src/hooks/useTemplateCatalog.ts`)
- In `frontend/src/app/templates/page.tsx`: if `selectedTemplateId && isRegisteredTemplate(selectedTemplateId)` and `!isAuthenticated`, immediately `redirect('/login?next=' + encodeURIComponent('/start?template=' + selectedTemplateId))`.
- In `useTemplateCatalog.ts`: when an unauthenticated user clicks **"Use Template"** on `/templates`, redirect to `/login?next=${encodeURIComponent('/start?template=' + templateId)}` (instead of routing back through `/templates?select=...`). Keep `?select=` handling if a user is already authenticated on `/templates?select=...`.

### FR-4: Builder Step Reordering & Template Switcher Modal
- Update `BuilderStep` flow in `BuilderStepNav` (`frontend/src/components/molecules/BuilderStepNav/index.tsx`) and `BuilderWorkspace` (`frontend/src/components/organisms/BuilderWorkspace/index.tsx`):
  - Step 1: `1. Couple & Photos`
  - Step 2: `2. Events`
  - Step 3: `3. Story & Gallery`
  - Step 4: `4. Venue & Audio`
  - Step 5: `5. Link & Branding`
- Remove the 6-card template selector grid from Step 1 completely.
- Add a compact **Active Template pill** in the builder editor header / topbar showing `{activeTemplate.label} · ₹{activeTemplate.priceInr.toLocaleString('en-IN')}` and a **"Change"** button.
- Clicking **"Change"** opens a clean accessible modal (`role="dialog"`) listing all registered templates; selecting one updates `templateId`, updates the live preview immediately, and closes the modal.
- Place the **Custom Invitation URL Slug** section (with availability check, lock badge, and **"Confirm & Lock URL Slug"** button/modal) inside **Step 5 (`5. Link & Branding`)** alongside **Agency White-Label Branding** (if `workspace.type === 'agency'`).
- Navigating between Steps 1 → 2 → 3 → 4 → 5 must work seamlessly with **"Save & Continue to ..."** without triggering any slug-lock modal mid-wizard. If the user clicks **Publish Invitation** while `!isSlugLocked`, confirm/lock the slug smoothly or prompt slug confirmation before checkout.

---

## 4. Files Expected to Change

- **New:** `frontend/src/app/start/route.ts` (plus unit tests for route logic/helpers)
- **Modify:** `frontend/src/components/molecules/TemplateShowcaseSection/index.tsx`
- **Modify:** `frontend/src/app/templates/page.tsx`
- **Modify:** `frontend/src/hooks/useTemplateCatalog.ts` and `frontend/src/hooks/useTemplateCatalog.test.ts`
- **Modify:** `frontend/src/components/molecules/BuilderStepNav/index.tsx`
- **Modify:** `frontend/src/components/organisms/BuilderWorkspace/index.tsx` and `frontend/src/components/organisms/BuilderWorkspace/index.test.tsx`
- *(Check & update any existing tests referencing Step 1 / BuilderStepNav labels)*

---

## 5. Acceptance Criteria

- [ ] Clicking **"Use Template"** on any card on `/` while **logged out** goes to `/login` (with redirect preserved) and immediately opens `/builder/[newId]` with that template pre-selected after sign-in—**never** landing on `/templates`.
- [ ] Clicking **"Use Template"** on any card on `/` while **logged in** creates a draft with that template and opens `/builder/[newId]` directly—**never** flashing `/templates`.
- [ ] Hovering or scrolling past template cards on `/` does **not** prefetch `/start` or create duplicate draft rows in Supabase.
- [ ] Visiting `/templates?select=coastal-breeze` while logged out redirects to `/login` (not left stranded on `/templates`).
- [ ] Entering `/builder/[id]` opens directly on **Step 1: `1. Couple & Photos`**—there is **no** 6-card template picker asking the user to choose a template again.
- [ ] The active template name/price is clearly shown in a compact bar/pill with a **"Change"** button that opens a **"Switch Template"** modal for users who want to switch later.
- [ ] **Custom Invitation URL Slug** (plus lock confirmation) lives cleanly in **Step 5: `5. Link & Branding`** alongside white-label settings, and Steps 1–4 progress smoothly without mid-wizard slug popups.
- [ ] `npm run typecheck`, `npm run test`, `npm run lint`, and `npm run build` pass across the monorepo.

---

## 6. Copy-Pasteable Coding Agent Prompt

```text
Read PRD_DIRECT_TEMPLATE_TO_BUILDER_FLOW.md in the workspace root and inspect the referenced files under frontend/src/.

Implement the streamlined Direct Template-to-Builder flow and Builder step UX per PRD_DIRECT_TEMPLATE_TO_BUILDER_FLOW.md:
1. Create `frontend/src/app/start/route.ts` to handle `GET /start?template=<templateId>&workspaceId=<optional>`:
   - Validate `template` with `isRegisteredTemplate`; redirect invalid/missing to `/templates`.
   - If unauthenticated, redirect to `/login?next=...` preserving `/start?template=...` (and valid `workspaceId`).
   - If authenticated, ensure/resolve the user's target workspace, create a draft via `createDraftInvitation`, and redirect (`307`) straight to `/builder/[id]`.
2. Update `frontend/src/components/molecules/TemplateShowcaseSection/index.tsx` so "Use Template" links directly to `/start?template=${encodeURIComponent(item.id)}` using a standard `<a href=...>` (no Next.js Link prefetching).
3. Update `frontend/src/app/templates/page.tsx` and `frontend/src/hooks/useTemplateCatalog.ts` so unauthenticated `?select=` or "Use Template" clicks route via `/login?next=/start?template=...` without leaving visitors stranded on `/templates`.
4. Streamline the Builder (`BuilderStepNav` & `BuilderWorkspace`):
   - Reorder steps to: `1. Couple & Photos`, `2. Events`, `3. Story & Gallery`, `4. Venue & Audio`, `5. Link & Branding`.
   - Default `step` to `1` (`1. Couple & Photos`), removing the 6-card template grid from the initial builder screen.
   - Display a compact Active Template badge (`<Label> · ₹<Price>`) with a "Change" button that opens a "Switch Template" modal when clicked.
   - Move Custom Invitation URL Slug + lock confirmation to Step 5 (`5. Link & Branding`) alongside white-label settings so Steps 1–4 never trigger a slug-lock popup.
5. Update/add Vitest tests (including `useTemplateCatalog.test.ts`, `BuilderWorkspace/index.test.tsx`, and `/start` route tests), then run `npm run typecheck`, `npm run test`, `npm run lint`, and `npm run build` and verify everything passes cleanly.
```
