# PRD: "Our Families" Editorial Section — Always-On Defaults, Builder Control & Luxury Styling

> **Product:** `BestWeddingInvitation`  
> **Author:** Product Head & Co-founder  
> **Objective:** Ensure the culturally essential **"Our Families"** section (*Best Compliments From*, *Warm Regards*, *Inviting With Great Pleasure*) is never silently missing across existing drafts or templates, upgrade its visual presentation to match the editorial luxury reference, and give hosts an intuitive Builder experience.

---

## 1. Product Diagnosis (Why the Section Appears Missing / Underwhelming)

1. **Silent Disappearance on Existing Drafts & Blank Inputs:**
   - In 5 templates (`royal-heritage`, `ivory-minimalist`, `temple-lotus`, `coastal-breeze`, `nikah-emerald`), `OurFamiliesSection` returns `null` whenever `content.families` is `undefined` or all arrays are empty.
   - Any saved draft created before `families` existed in `content_json`—or any draft where the host hasn't filled out the optional textareas yet—renders **no "Our Families" section at all**.
   - Even in `sunset-vows`, if `content.families` exists as an empty object (`{}` or empty arrays after editing in the builder), `hasCustomFamilies` evaluates `true` and hides the section completely.
2. **Boxed Card Styling Breaks Editorial Flow (vs. Reference):**
   - The reference design (`Our Families` with delicate hairline heart divider `— ♥ —` over the textured jali/paper background) feels like printed luxury stationery because it flows **directly on the textured canvas** without a heavy rectangular card border.
   - Currently, `OurFamiliesSection` wraps everything inside a bordered rounded box (`.prim-families__inner`), and `sunset-vows` lacks the delicate horizontal hairline divider (`— ♥ —`).
3. **Weak Builder Defaults & Accidental Hiding:**
   - In `BuilderWorkspace` (`1. Couple & Photos`), the section is labeled `(Optional) ... Leave blank to hide` with empty placeholder fields on older drafts instead of an explicit **Show "Our Families" Section** toggle and smart fallback/pre-fill.
4. **Thin Single-Line Demo Data:**
   - Most templates in `demoInvitations.ts` only show 1 generic summary line under `Warm Regards` / `Inviting With Great Pleasure`, rather than the realistic multi-couple family listing guests expect in Indian wedding invitations.

---

## 2. Target Product Behavior & User Flow

### 1. Never Missing by Default (Smart Family Fallback)
- Introduce a single shared pure resolver (e.g., `resolveFamiliesContent(content: InvitationContent)`) used by **both** `OurFamiliesSection` and `sunset-vows`:
  - **Explicit Opt-Out (`enabled === false`):** If the host explicitly toggles **"Show Our Families Section"** OFF (`content.families?.enabled === false`), hide the section (`return null`).
  - **Custom Lines Present:** If `bestComplimentsFrom`, `warmRegards`, or `invitingWithPleasure` contain non-empty lines, render those exact lines.
  - **Missing or Empty Lines (`enabled !== false`):** Automatically fall back to smart, dignified defaults derived from the couple's `partner1Parents`, `partner2Parents`, and family surnames (extracted cleanly from `partner1Name` / `partner2Name`), so **every invitation—new or legacy draft—shows "Our Families" by default** unless explicitly turned off.

### 2. Editorial Luxury Styling (Matching Reference Screenshot)
- **Header Motif:**
  - Kicker: `With Love & Blessings` (subtle tracked uppercase)
  - Heading: `Our Families` (editorial serif)
  - Divider: Delicate horizontal hairline rule with centered heart (`— ♥ —`) in template accent color (gold/sage/maroon/coastal bronze/emerald gold).
- **Borderless Canvas Integration:**
  - Remove the heavy boxed card border/fill from `OurFamiliesSection` (or keep background seamlessly blended into the template's textured canvas), matching the airy stationery feel of the reference screenshot.
  - Add the same `— ♥ —` hairline heart divider to `sunset-vows` `.sv-families`.
- **Typography & Pacing:**
  - Group titles (`BEST COMPLIMENTS FROM`, `WARM REGARDS`, `INVITING WITH GREAT PLEASURE`) in crisp tracked uppercase (`0.72rem`, `letter-spacing: 0.22em`).
  - Family member lines in editorial serif (`1.02rem–1.05rem`, `line-height: 1.75`) so multi-couple lists read gracefully on mobile (`375px`) and desktop.

### 3. Builder Experience (`BuilderWorkspace` + `useInvitationBuilder`)
- Extend `FamiliesConfig` in `frontend/src/types/invitation.ts`:
  ```ts
  export interface FamiliesConfig {
    enabled?: boolean; // defaults to true when undefined
    bestComplimentsFrom?: string[];
    warmRegards?: string[];
    invitingWithPleasure?: string[];
  }
  ```
- In `BuilderWorkspace` (`1. Couple & Photos`):
  - Rename panel title from `"Our Families Section (Optional)"` to **"Our Families & Blessings"**.
  - Add a clear checkbox/toggle: **"Show Our Families Section on Invitation"** (checked by default when `content.families?.enabled !== false`).
  - When toggled ON and all 3 textareas are empty (e.g., on an older draft), show a subtle helper note: *"Currently showing default family blessings from parent details. Add custom names below to personalize—or click 'Pre-fill Sample Names'."* plus a 1-click **"Pre-fill Sample Names"** action.

### 4. Richer Multi-Line Cultural Demo Data (`demoInvitations.ts`)
- Enrich `families` in `frontend/src/lib/invite/demoInvitations.ts` across all 6 templates (`royal-heritage`, `ivory-minimalist`, `temple-lotus`, `sunset-vows`, `coastal-breeze`, `nikah-emerald`) with realistic multi-line family names (3–4 lines per group, culturally authentic to each template—e.g., Pan-Indian, South Indian, Goan Christian, Muslim Nikah, Rajasthani/Udaipur) so demos and newly created drafts showcase the section at its best out of the box.

---

## 3. Files Expected to Change

- `frontend/src/types/invitation.ts` (`FamiliesConfig.enabled?: boolean`)
- **New / Shared Helper:** `frontend/src/lib/invite/families.ts` + `families.test.ts` (`resolveFamiliesContent`, default sample generator)
- `frontend/src/templates/shared/primitives/OurFamiliesSection/index.tsx` and `style.scss` (plus `types.ts` if passing `couple` for fallback resolution)
- `frontend/src/templates/sunset-vows/index.tsx` and `style.scss` (use `resolveFamiliesContent` + add `— ♥ —` hairline heart divider)
- `frontend/src/templates/{royal-heritage,ivory-minimalist,temple-lotus,coastal-breeze,nikah-emerald}/index.tsx` (pass `couple` or resolved `families` to `OurFamiliesSection`)
- `frontend/src/lib/invite/demoInvitations.ts` (richer multi-line cultural family defaults across all 6 templates)
- `frontend/src/components/organisms/BuilderWorkspace/index.tsx` & `index.test.tsx` (toggle + pre-fill helper)
- `frontend/src/hooks/useInvitationBuilder.ts` (toggle `families.enabled` cleanly)
- `frontend/src/templates/shared/primitives/primitives.test.tsx`

---

## 4. Acceptance Criteria

- [ ] Opening an existing draft where `content_json.families` is `undefined` or empty still renders the **"Our Families"** section in **all 6 templates** (using smart parent/family defaults) unless explicitly toggled OFF.
- [ ] In `OurFamiliesSection` and `sunset-vows`, the section renders with the editorial `Our Families` serif heading, `— ♥ —` hairline divider, borderless luxury canvas styling, and balanced `Best Compliments From`, `Warm Regards`, and `Inviting With Great Pleasure` groups.
- [ ] In the Builder (`1. Couple & Photos`), hosts can toggle **"Show Our Families Section"** ON/OFF, see live preview updates immediately, and pre-fill or customize lines per group.
- [ ] All 6 live template demos (`/demo/[template]`) display rich, multi-line culturally authentic family credits.
- [ ] `npm run typecheck`, `npm run test`, `npm run lint`, and `npm run build` pass cleanly.

---

## 5. Copy-Pasteable Coding Agent Prompt

```text
Read PRD_OUR_FAMILIES_SECTION.md in the workspace root and inspect:
- frontend/src/types/invitation.ts
- frontend/src/templates/shared/primitives/OurFamiliesSection/
- frontend/src/templates/sunset-vows/index.tsx and style.scss
- frontend/src/templates/{royal-heritage,ivory-minimalist,temple-lotus,coastal-breeze,nikah-emerald}/index.tsx
- frontend/src/lib/invite/demoInvitations.ts
- frontend/src/components/organisms/BuilderWorkspace/index.tsx and frontend/src/hooks/useInvitationBuilder.ts

Implement PRD_OUR_FAMILIES_SECTION.md:
1. Add `enabled?: boolean` to `FamiliesConfig` in `frontend/src/types/invitation.ts`.
2. Create `frontend/src/lib/invite/families.ts` (`resolveFamiliesContent`) with Vitest coverage so any invitation without custom family lines automatically renders dignified defaults from `couple` unless `families.enabled === false`.
3. Update `OurFamiliesSection` (borderless editorial styling on canvas + `— ♥ —` hairline heart divider + `resolveFamiliesContent`) and wire `couple` across the 5 templates using it, plus update `sunset-vows` to use `resolveFamiliesContent` and the `— ♥ —` divider.
4. Enrich `families` in `demoInvitations.ts` across all 6 templates with realistic multi-line cultural family credits.
5. Update `BuilderWorkspace` and `useInvitationBuilder` with the "Show Our Families Section" toggle and "Pre-fill Sample Names" helper.
6. Update/add Vitest tests and run `npm run typecheck`, `npm run test`, `npm run lint`, and `npm run build`.
```
