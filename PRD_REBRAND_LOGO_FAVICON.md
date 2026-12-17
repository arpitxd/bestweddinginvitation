# PRD: Brand Update (`BestWeddingInvitation`), Custom Logo & Favicon

> **Product:** `BestWeddingInvitation`  
> **Scope:** Full brand rename from placeholder `Utsav Studio` -> `BestWeddingInvitation`, centralized brand constants, bespoke SVG Logo component, Favicon / Apple Touch Icon / WhatsApp OG image, and full test verification.

---

## 1. Objective & Goals
1. **Unify Brand Identity:** Replace every instance of the placeholder name (`Utsav Studio` / `utsav`) across UI, metadata, Razorpay checkout, `.ics` calendar exports, and tests with **BestWeddingInvitation**.
2. **Prevent Future Hardcoding:** Introduce a single centralized brand configuration (`src/lib/brand.ts`) so brand name, tagline, domain, and footer credits live in one place.
3. **Establish Luxury Visual Identity:** Replace the generic `<Sparkles />` icon with a bespoke wedding-luxury SVG Logo mark and deploy crisp Next.js App Router favicons (`icon.svg`, `favicon.ico`, `apple-icon.png`) plus a WhatsApp-ready homepage OpenGraph preview.

---

## 2. Brand Identity Guidelines

- **Brand Name:** `BestWeddingInvitation`
- **Short Display / Tagline:** `BestWeddingInvitation — Interactive Digital Wedding Invitations`
- **Footer Viral Credit (Non-White-Label Invites):** `Crafted with BestWeddingInvitation`
- **Color Palette (Matching Existing Luxury Aesthetic):**
  - Primary Dark Plum: `#2f1422` (deep background `#1b0914`)
  - Antique Gold Accent: `#d4af37` / `#9a6b2f`
  - Warm Ivory Surface: `#faf6f0`
- **Typography Pairing:** Classic serif (`Georgia` / display serif) for ceremonial elegance + clean sans-serif for SaaS UI readability.

---

## 3. Functional Requirements

### FR-1: Centralized Brand Configuration (`src/lib/brand.ts`)
Create `src/lib/brand.ts` exporting a `BRAND` constant:
- `name`: `'BestWeddingInvitation'`
- `shortName`: `'BestWeddingInvitation'`
- `tagline`: `'Interactive Digital Wedding Websites & Real-Time RSVP'`
- `domain`: `'bestweddinginvitation.com'` (with `NEXT_PUBLIC_SITE_URL` override support)
- `footerCredit`: `'Crafted with BestWeddingInvitation'`
- `icsProdId`: `'-//BestWeddingInvitation//Digital Invite//EN'`
- `receiptPrefix`: `'bwi'`

### FR-2: Complete Codebase Rebrand
Update all existing occurrences of `Utsav Studio` / `utsav` to consume `BRAND` (or exact `BestWeddingInvitation` copy):
1. **Metadata & SEO:**
   - `src/app/layout.tsx` (`metadata.title` & `metadata.description`)
   - `src/app/page.tsx` (landing page `<title>` & OpenGraph metadata)
2. **Marketing & Landing Page:**
   - `src/components/molecules/LandingNavbar/index.tsx` (brand wordmark + new `BrandLogo`)
   - `src/components/molecules/LandingFaqFooter/index.tsx` (footer brand lockup)
   - `src/components/molecules/ComparisonPricingSection/index.tsx` (`Why BestWeddingInvitation` heading & comparison column header)
   - `src/lib/marketing/landingData.ts` (copy/type keys updated cleanly from `utsavStudio` or mapped cleanly)
3. **App Shell & Auth Views:**
   - `src/components/organisms/AuthCard/` & `src/app/login/LoginView.tsx`
   - `src/components/organisms/DashboardShell/` (show `BrandLogo` consistently in top navigation)
4. **Guest Invitation Experience:**
   - `src/components/organisms/InviteRenderer/index.tsx` (default non-white-label footer uses `BRAND.footerCredit`)
   - `src/lib/invite/formatters.ts` (`.ics` `PRODID` and `UID` domain)
5. **Payments & Receipts:**
   - `src/hooks/usePublishCheckout.ts` (Razorpay Checkout modal `name: BRAND.name`)
   - `src/lib/payments/checkoutHandlers.ts` (receipt prefix `bwi_...`)
6. **Documentation & Tests:**
   - Update all affected Vitest suites (`LandingNavbar/index.test.tsx`, `formatters.test.ts`, etc.) and `README.md`.

### FR-3: Custom SVG Logo (`src/components/atoms/BrandLogo/`)
Create a reusable Atomic Design component `BrandLogo` (`index.tsx`, `style.scss`, `types.ts`, `index.test.tsx`):
- **Mark Design:** A bespoke inline SVG emblem (`32×32` viewBox) depicting a refined **royal lotus / wedding arch crest** in antique gold (`#d4af37` / `#b48332`) framing intertwined rings inside a rounded plum badge (`#2f1422`), crisp even at `20px` and `24px`.
- **Props:**
  - `variant?: 'dark' | 'light'` (dark text `#26141d` on ivory headers, light text `#fbf7f0` on dark/footer surfaces)
  - `showWordmark?: boolean` (default `true`; `false` renders emblem only for tight mobile spaces)
  - `size?: 'sm' | 'md' | 'lg'`
- **Integration:** Use `BrandLogo` in `LandingNavbar`, `LandingFaqFooter`, `DashboardShell`, and `AuthCard` / `LoginView`.

### FR-4: Favicon, Apple Touch Icon & OpenGraph Social Card
Implement Next.js App Router standard icon files so the site looks polished in browser tabs, iOS/Android bookmarks, and WhatsApp link previews:
1. **`src/app/icon.svg`:** Crisp vector SVG matching the `BrandLogo` plum & gold crest (renders razor-sharp in Chrome, Safari, Edge, Firefox tabs).
2. **`src/app/favicon.ico`:** Replace the default Next.js `favicon.ico` with a valid multi-size `.ico` (or generated PNG-backed `.ico`) matching the new brand crest so legacy browsers/tools don't show the old Next.js triangle.
3. **`src/app/apple-icon.png` (or `src/app/apple-icon.tsx`):** `180×180` rounded plum & gold brand emblem for iOS "Add to Home Screen" & mobile Safari bookmarks.
4. **`src/app/opengraph-image.tsx` (Next.js `ImageResponse`):** `1200×630` branded WhatsApp/social preview card displaying the `BestWeddingInvitation` crest, headline (*"Interactive Digital Wedding Websites in 5 Minutes"*), and luxury plum/gold styling when anyone shares the homepage URL on WhatsApp.

---

## 4. Acceptance Criteria & QA Checklist
- [ ] Searching `src/` (case-insensitive) for `utsav` returns **0 matches**.
- [ ] `BestWeddingInvitation` renders with the custom SVG `BrandLogo` in Navbar, Footer, Login, and Dashboard.
- [ ] Browser tab displays the custom plum & gold favicon (NOT the default Vercel/Next.js icon).
- [ ] Non-white-label published/demo invitations display `"Crafted with BestWeddingInvitation"` in the footer.
- [ ] Razorpay checkout dialog displays `"BestWeddingInvitation"`.
- [ ] `.ics` calendar downloads include `BestWeddingInvitation` in `PRODID`.
- [ ] `npm run typecheck`, `npm run test`, `npm run lint`, and `npm run build` all pass with zero errors.

---

## 5. Copy-Pasteable Coding Agent Prompt

```text
Read PRD_REBRAND_LOGO_FAVICON.md in the workspace root and inspect all files mentioning `utsav` / `Utsav` plus `src/app/layout.tsx` and `src/app/favicon.ico`.

Execute the full PRD:
1. Create `src/lib/brand.ts` with the centralized `BRAND` config (`BestWeddingInvitation`).
2. Create the custom `BrandLogo` atom (`src/components/atoms/BrandLogo/`) with a bespoke plum & antique-gold wedding crest SVG + wordmark, supporting `dark`/`light` variants and `showWordmark` toggle, plus unit tests.
3. Replace every occurrence of `Utsav Studio` / `utsav` across `src/` (layout, landing page, navbar, footer, comparison table, landingData, InviteRenderer footer, `.ics` formatters, Razorpay checkout hook/handlers, and tests) with `BRAND` / `BestWeddingInvitation`.
4. Replace `src/app/favicon.ico` and add `src/app/icon.svg`, `src/app/apple-icon.tsx` (or `.png`), and `src/app/opengraph-image.tsx` matching the new brand crest and palette.
5. Verify zero remaining references to `utsav` in `src/`, and verify `npm run typecheck`, `npm run test`, `npm run lint`, and `npm run build` all pass cleanly.
```
