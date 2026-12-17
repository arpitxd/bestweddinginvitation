# PRD: Clean Luxury Navigation Header (`LandingNavbar`)

> **Product:** `BestWeddingInvitation`  
> **Author:** Product Head & Co-founder  
> **Objective:** Eliminate horizontal congestion in the homepage top navigation bar—especially when signed in—so the header feels airy, intentional, and luxury-grade across desktop, laptop, tablet, and mobile viewports.

---

## 1. Product Diagnosis (Why the Header Feels Congested Today)

Looking at the live authenticated header:
`[Logo] BestWeddingInvitation   Templates  How It Works  For Planners  Pricing   [👤 arpit1993vijay@gmai...]  [Sign Out]  [My Dashboard]`

1. **Too Many Competing Top-Bar Elements (8 items on one row):**
   - When signed in, the right side stacks **three wide pills/buttons** (`email pill` + `Sign Out` + `My Dashboard`) right up against the 4 center nav links.
2. **Truncated Raw Email (`arpit1993vijay@gmai...`):**
   - Showing a truncated email address inside the main navbar adds ~180px of visual noise, looks technical rather than luxury-editorial, and cuts off mid-word.
3. **Aggressive `768px` (`md`) Desktop Breakpoint:**
   - Desktop links and all 3 action buttons appear starting at `768px` inside a `72rem` container, causing tight spacing and near-collision on tablets and 1280px/1366px laptops.
4. **Unclear Visual Hierarchy:**
   - `Sign Out` sits side-by-side with `My Dashboard` as a prominent bordered button, pulling visual weight away from the primary action (`My Dashboard`).

---

## 2. Target Header Architecture & User Flow

### Desktop (`>= 1024px` / `lg`)
Keep the top bar strictly to **3 balanced zones** with generous whitespace:

```text
[ BrandLogo ]        Templates   How It Works   For Planners   Pricing        [ My Dashboard ]  [ Avatar/Initial ▾ ]
```

#### Zone 1 — Left: Brand Identity
- `BrandLogo` (`BestWeddingInvitation`), `shrink-0`, never squished or wrapped.

#### Zone 2 — Center: 4 Navigation Links
- `Templates`, `How It Works`, `For Planners`, `Pricing`
- All links use `whitespace-nowrap` and generous horizontal spacing (`gap-7` / `xl:gap-8`) so links never wrap onto two lines or collide with the right action cluster.

#### Zone 3 — Right: Action Cluster (Max 2 Items)
- **When Authenticated:**
  1. **Primary CTA:** **`My Dashboard`** (solid `#2f1422` button, `whitespace-nowrap`).
  2. **Compact Account Menu Trigger:** A clean circular **Initials / User Avatar button** (e.g., `36px × 36px` warm cream circle showing the user's first initial like `A` or `<User />` icon + subtle chevron, with `aria-label="Account menu"` and `aria-expanded`).
     - Clicking opens a crisp, accessible **Account Dropdown** (`role="menu"`) containing:
       - Header label: **Signed in as** + full `userDisplayName` / email (untruncated, clean wrapping/ellipsis inside the card).
       - Link: **My Dashboard** (`/dashboard`)
       - Link: **Browse Templates** (`/templates`)
       - Divider + Action: **Sign Out** (calls `onSignOut`, closes menu, shows `Signing Out...` while pending).
     - Closes on outside click or `Escape` key.
- **When Unauthenticated:**
  1. **Secondary Link/Button:** **`Sign In`** (clean subtle text link or lightweight ghost button, `whitespace-nowrap`).
  2. **Primary CTA:** **`Start Building Free`** (solid `#2f1422` button, `whitespace-nowrap`).

### Tablet & Mobile (`< 1024px` — below `lg`)
- Switch the desktop nav + action bar breakpoint from `md` (`768px`) to `lg` (`1024px`), so `768px–1023px` tablets use the clean hamburger drawer instead of cramming 7+ items into one bar.
- **Mobile Top Bar:** `[ BrandLogo ]` on the left, and `[ My Dashboard ]` (or `[ Start Free ]`) + `[ Menu Hamburger ]` on the right—or clean `[ BrandLogo ]` + `[ Menu Hamburger ]` with full account info (`userDisplayName`), nav links, `My Dashboard`, and `Sign Out` inside the mobile drawer.

---

## 3. Visual & Spacing Guardrails

- **Max container width:** `76rem` (`1216px`) or `72rem` with `px-5 sm:px-6` and `gap-6` between the 3 zones (`justify-between`).
- **Minimum breathing room:** Ensure visible whitespace between the rightmost nav link (`Pricing`) and the right action group at `1024px`, `1280px`, and `1440px`.
- **Single-line guarantee:** Every nav link and button uses `whitespace-nowrap`—zero two-line button wrapping.
- **No truncated email pills in the top bar:** Full email lives cleanly inside the Account Menu dropdown (desktop) and Mobile Drawer (mobile/tablet).

---

## 4. Files Expected to Change

- `frontend/src/components/molecules/LandingNavbar/index.tsx`
- `frontend/src/components/molecules/LandingNavbar/style.scss`
- `frontend/src/components/molecules/LandingNavbar/index.test.tsx`
- *(Keep `LandingNavbarProps` compatible or extend cleanly in `frontend/src/components/molecules/LandingNavbar/types.ts` without breaking `LandingPageShell`)*

---

## 5. Acceptance Criteria

- [ ] At `1280px` and `1440px` desktop widths (authenticated), the header shows only `BrandLogo`, the 4 nav links, `My Dashboard`, and the compact Account Avatar trigger—with generous horizontal breathing room and **no truncated email pill** or standalone `Sign Out` button cluttering the bar.
- [ ] Clicking the Account Avatar trigger opens a dropdown displaying the full user email/display name and a working `Sign Out` action; pressing `Escape` or clicking outside closes it cleanly.
- [ ] At `768px`–`1023px` (tablet), the navbar uses the clean mobile/tablet drawer instead of squeezing desktop links and buttons onto one row.
- [ ] On `375px` mobile, the drawer shows the 4 nav links, signed-in user info, `My Dashboard`, and `Sign Out` (or `Sign In` + `Start Building Free` when logged out) with zero horizontal overflow.
- [ ] `npm run typecheck`, `npm run test`, `npm run lint`, and `npm run build` pass cleanly.

---

## 6. Copy-Pasteable Coding Agent Prompt

```text
Read PRD_CLEAN_LUXURY_HEADER.md in the workspace root and inspect `frontend/src/components/molecules/LandingNavbar/`.

Declutter and upgrade the LandingNavbar per PRD_CLEAN_LUXURY_HEADER.md:
1. Move the desktop breakpoint for `.ui-landing-nav__links`, `.ui-landing-nav__actions`, and `.ui-landing-nav__menu-btn` from `768px` to `1024px` (`lg`), and widen the container slightly (`76rem`) with generous gaps and `whitespace-nowrap` on links/buttons.
2. When `isAuthenticated` is true on desktop, replace the truncated email pill and standalone `Sign Out` button in the top bar with a compact Account Avatar / Initials menu trigger next to `My Dashboard`. Clicking it opens an accessible dropdown showing the full `userDisplayName`, `My Dashboard`, `Browse Templates`, and `Sign Out` (closing on outside click or Escape).
3. Keep the mobile/tablet drawer clean with `userDisplayName`, nav links, `My Dashboard`, and `Sign Out` (or `Sign In` + `Start Building Free` when logged out).
4. Update `frontend/src/components/molecules/LandingNavbar/index.test.tsx` to cover the compact account menu dropdown, Escape/outside-click close, and Sign Out flow, then verify `npm run typecheck`, `npm run test`, `npm run lint`, and `npm run build` all pass.
```
