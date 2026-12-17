# PRD: Amantrika-Grade Luxury Template Design System & 6 Template Blueprints

> **Product:** `BestWeddingInvitation`  
> **Authors:** Product Head & UX Head  
> **Objective:** Upgrade our templates from "color-swapped theme skins" into genuinely distinct, high-craft interactive experiences (matching and surpassing `amantrika.com/themes`) using reusable code-first visual primitives, custom SVG motifs, typography pairings, 3D/motion entrances, and cultural niche coverage.

---

## 1. UX Diagnosis: Why Top Templates Feel Magical (vs. Basic Clones)

Based on competitive UX research of `amantrika.com/themes`, guests judge a wedding invitation in the first **5 seconds** across 5 dimensions:

1. **The Entrance Metaphor (Splash Gate):** Different weddings call for different reveals—*swinging brass palace doors*, *scalloped wax-seal envelopes*, or *parting floral curtains*—not one generic fade screen.
2. **Typography & Surface Texture:** Pairing expressive display serifs (`Playfair Display`, `Cormorant Garamond`) + romantic script (`Great Vibes`, `Alex Brush`) over subtle paper/jali/linen CSS textures feels like physical luxury stationery.
3. **Bespoke Photo Framing:** Replacing plain rectangles with **Mughal cusped arches**, **botanical wreaths**, **organic SVG pebble blobs**, **marigold garlands**, and **pinned Polaroids**.
4. **Varied Section Geometries:** Switching between **2-column palace cards**, **color-coded ritual cards**, **centered vertical timelines**, and **deckled handmade-paper cards** makes every template feel hand-crafted.
5. **Emotional Pacing & Micro-Delights:** A dynamic **Save-the-Date Calendar** highlighting the wedding day, an interactive mid-page **"You're Invited" rising envelope**, gentle drifting particles (`petals`, `hearts`, `sparkles`), and a celebratory **RSVP confetti/finale**.

### Where We Beat Amantrika Out of the Box
- **True Multi-Event RSVP:** Guests check off individual ceremonies (*Haldi, Sangeet, Wedding, Reception*) instead of one blanket Yes/No.
- **Working `?to=GuestName` Personalization + 10-Photo Lightbox + `.ics` Calendar Export.**
- **Full Category Filters on `/templates`** and cultural templates Amantrika lacks (e.g., *Emerald Nikah*, *Temple Lotus*).

---

## 2. Shared Luxury UX Primitives (`src/templates/shared/primitives/`)

Build these **pure, reusable React + Framer Motion + SVG components** inside `src/templates/shared/primitives/` so any coder can assemble radically different templates cleanly while keeping RSVP, Audio, Countdown, and `?to=` logic untouched:

| Primitive | Purpose | Configurable Variants / Props |
| :--- | :--- | :--- |
| **`DoorRevealSplash`** | 3D CSS `perspective` double doors that swing open on tap (`OPEN INVITE` circular seal) + triggers music. | `doorStyle`: `'royal-wood' \| 'teal-marigold' \| 'terracotta-gold'`, `blessingText`, `crestIcon` (`'ganesha' \| 'lotus' \| 'crescent' \| 'monogram'`), `guestName` |
| **`EnvelopeSealSplash`** | Scalloped lace/parchment envelope flap with embossed pattern, corner botanicals, and hanging-tassel wax seal. | `envelopeTone`: `'champagne-lace' \| 'sage-botanical' \| 'blush-rose'`, `sealText`, `guestName` |
| **`CurtainFloralSplash`** | Soft parting drapery curtains with hanging flower garland reveal. | `curtainColor`, `accentColor`, `garlandType` |
| **`AmbientParticles`** | Subtle `pointer-events-none` drifting particles across viewport (disabled automatically if `prefers-reduced-motion`). | `kind`: `'rose-petals' \| 'marigold-petals' \| 'soft-hearts' \| 'gold-sparkles' \| 'butterflies'`, `density`: `'low' \| 'medium'` |
| **`PhotoFrame`** | Renders any couple/hero image inside a decorative SVG/CSS mask & border without cropping awkwardly. | `shape`: `'mughal-arch' \| 'floral-wreath' \| 'organic-blob' \| 'marigold-arch' \| 'polaroid' \| 'oval-pearl'` |
| **`SaveTheDateCalendar`** | Auto-renders the actual wedding month calendar from `invitation.content_json.primaryDateIso` with a sculpted heart/ring around the wedding day! | `frameStyle`: `'arch-shehnai' \| 'oval-pearl' \| 'deckle-floral' \| 'minimal-grid'` |
| **`InviteEnvelopeCard`** | Mid-page interactive section: tap or scroll to slide the lace/gold invitation card up out of an open envelope alongside an optional pinned Polaroid of `heroPhotoUrl`. | `tone`: `'maroon-gold' \| 'sage-linen' \| 'taupe-champagne' \| 'emerald-gold'` |
| **`RsvpConfettiBurst`** | Celebratory gold/blush particle burst when guest submits `Attending`. | `palette`: `string[]` |

---

## 3. Typography & CSS Texture System

Load Google Fonts cleanly in `src/app/layout.tsx` via `next/font/google` and expose CSS variables (`--font-serif-display`, `--font-script`, `--font-editorial`, `--font-sans-ui`):
- **Royal / Heritage:** `Playfair Display` + `Great Vibes` + `Plus Jakarta Sans`
- **Modern / Minimalist:** `Cormorant Garamond` + `Alex Brush` + `Inter`
- **Festive / Nikah:** `Cinzel Decorative` / `Playfair Display` + `Satisfy` + `Plus Jakarta Sans`

Add lightweight **pure-CSS / inline-SVG data-URI surface textures** in `src/templates/shared/textures.scss`:
- `.tex-mughal-jali` (subtle low-opacity geometric lattice pattern)
- `.tex-handmade-paper` (warm deckled paper grain)
- `.tex-linen-botanical` (soft woven ivory texture)
- `.tex-night-stars` (deep navy gradient + twinkling SVG stars for finale sections)

---

## 4. Six Distinct Template Blueprints (3 Upgrades + 3 New High-Demand Templates)

### Blueprint 1: `royal-heritage` — **₹2,999** *(Upgrade Existing)*
- **Target Niche:** North Indian / Rajasthani Palace / Grand Hindu Weddings (`royal-palace`, `dark`, `plum-gold`)
- **Entrance:** `DoorRevealSplash` (`royal-wood`, brass studs, Ganesh motif + `"|| Shree Ganeshay Namah ||"`, flying bird SVG accent).
- **Hero:** Deep plum-to-crimson palace dusk backdrop with layered SVG **Rajasthani chhatri & dome skyline**, serif uppercase title, script couple names, and `gold-sparkles` + `rose-petals` particles.
- **Couple:** `PhotoFrame` (`floral-wreath` / pearl-gold circular crest) side-by-side cards with parent details & clickable phone/story.
- **Save the Date:** `SaveTheDateCalendar` (`oval-pearl`) highlighting the muhurat date.
- **Events:** Double gold-ruled Mughal arch cards over `.tex-mughal-jali` surface.
- **Mid-Page Delight:** `InviteEnvelopeCard` (`maroon-gold` with pearl bow & rising scalloped card).
- **Finale:** Dramatic **Day-to-Night transition** (`#0d1329` starry sky + animated SVG fireworks bursting behind illuminated palace silhouettes!).

### Blueprint 2: `ivory-minimalist` — **₹1,999** *(Upgrade Existing — Signature Photo-Led Tier)*
- **Target Niche:** Urban Modern Couples, Intimate Weddings, Civil/Fusion (`modern-minimal`, `light`, `ivory-sage`)
- **Entrance:** `EnvelopeSealSplash` (`sage-botanical` scalloped eyelet-lace envelope + wax seal with tassel).
- **Hero:** Full-bleed couple hero photo topped by an overlapping **double-bordered white Save-the-Date card** accented with SVG watercolor eucalyptus leaves, flowing `Alex Brush` couple names, and an integrated **live 4-unit Countdown Timer**.
- **Ambient Motion:** Gentle drifting `soft-hearts` in blush pink.
- **Couple:** `PhotoFrame` (`organic-blob`) masked photos with fine botanical line-art overlays (`"Meet the Bride"` / `"Meet the Groom"`).
- **Events:** **Centered Vertical Timeline** connected by a thin sage line, heart milestone nodes, and clean line-art ritual icons (completely different from card grids!).
- **Mid-Page Delight:** `InviteEnvelopeCard` (`sage-linen`) + pinned Polaroid + `RsvpConfettiBurst` on submit.

### Blueprint 3: `temple-lotus` — **₹3,999** *(Upgrade Existing — Festive Traditional)*
- **Target Niche:** Traditional Hindu, Marwari, Gujarati & South/North Festive Weddings (`south-indian` & `pan-indian`, `dark`, `maroon-marigold`)
- **Entrance:** `DoorRevealSplash` (`teal-marigold` painted doors draped with hanging marigold & jasmine garlands + glowing marigold `OPEN INVITE` seal).
- **Hero:** Vibrant festive mandap arch SVG header with hanging temple bells, dholak accents, Sanskrit blessing, and `marigold-petals` + `butterflies` particles.
- **Couple:** `PhotoFrame` (`marigold-arch` rainbow/marigold halo frame) under a hanging *bandanwar* mango-leaf toran SVG.
- **Save the Date:** `SaveTheDateCalendar` (`arch-shehnai` crested with shehnai horns).
- **Events:** **Color-Coded Ceremony Cards** (distinct warm marigold border for *Haldi*, emerald for *Mehendi*, rani-pink for *Sangeet*, crimson-gold for *Wedding*)—matching how Indian functions feel!
- **Interactive Micro-Delight:** Small clickable `"Tap for Shubh Dholak Beat"` button (plays celebratory percussion rhythm via Web Audio / audio clip!) + festive musicians finale banner.

### Blueprint 4: `sunset-vows` — **₹3,499** *(New Template)*
- **Target Niche:** Lakefront / Udaipur Sunset / Romantic Destination (`destination`, `light`, `pastel-rose`)
- **Entrance:** `DoorRevealSplash` (`terracotta-gold` carved palace doors with gold leaf accents).
- **Hero:** Warm amber-peach lakefront sunset gradient backdrop with carved stone pavilion silhouette, bougainvillea floral SVG, floating lotuses, and serif+script couple lockup.
- **Couple:** Framed inside one large shared **Mughal cusped arch** over `.tex-mughal-jali` cream paper (`Two Hearts, One Horizon`).
- **Save the Date:** `SaveTheDateCalendar` (`oval-pearl`) accented with twin swan SVG crest.
- **Events + Envelope:** Rounded cream-and-wine cards + `InviteEnvelopeCard` (`taupe-champagne` with pinned Polaroid) + illustrated couple-walking-under-floral-arch finale.

### Blueprint 5: `coastal-breeze` — **₹2,499** *(New Template)*
- **Target Niche:** Beach Destination, Goa/Kerala & Christian/Garden Weddings (`christian` & `destination`, `light`, `pastel-rose`)
- **Entrance:** `EnvelopeSealSplash` (`champagne-lace` with gold botanical sprigs & tassel seal).
- **Hero:** Soft coastal champagne & ocean-mist palette with a **wooden floral wedding arch SVG** framing `heroPhotoUrl`, trailing blush roses, and clean editorial typography.
- **Couple:** Framed with **sheer draped curtain SVG overlays** & delicate botanical corners.
- **Save the Date & Events:** `.tex-handmade-paper` **deckle-edged cards** in a clean 3-column desktop / stacked mobile grid + enhanced **Travel & Airport/Resort Guide** emphasis.

### Blueprint 6: `nikah-emerald` — **₹2,999** *(New Template — High-Demand Cultural Gap)*
- **Target Niche:** Muslim Nikah & Walima Ceremonies (`nikah`, `dark`, `emerald-gold`)
- **Entrance:** `CurtainFloralSplash` or `DoorRevealSplash` in deep royal emerald (`#0b2b22`) & burnished gold (`#d8b35a`) with geometric 8-point Islamic star crest (`Bismillah` / `"With the Blessings of Allah"`).
- **Hero:** Intricate gold geometric *arabesque* arch frame, crescent & lantern glow (`gold-sparkles` particles), and `Cinzel Decorative` + `Great Vibes` typography.
- **Events:** Tall arched ivory-on-emerald cards for *Mehndi / Rasm-e-Heena*, *Nikah*, and *Walima* with geometric dividers.
- **Mid-Page Delight:** `InviteEnvelopeCard` (`emerald-gold`) + warm lantern-lit courtyard finale.

---

## 5. Catalog Card Upgrade (`/templates` & Landing Showcase)

To match Amantrika's visual appeal on `/templates`:
- Upgrade `TemplateCatalogCard` to optionally display a **sleek mobile phone frame preview** (with color palette dots, tier pill, and `"Live Demo"` hover overlay) instead of a plain flat box.
- Keep `priceInr` bold and clear (`₹1,999`, `₹2,499`, `₹2,999`, `₹3,499`, `₹3,999`) plus `"or 1 Planner Credit"`.

---

## 6. Execution Plan (2 Clean Coding Agent Prompts)

Do this in **2 focused steps** so your coding agent builds ultra-high-craft UI without rushing:

### Step A Prompt (Luxury Primitives, Fonts & Upgrade Existing 3 Templates)
```text
Read PRD_LUXURY_TEMPLATE_SYSTEM.md in the workspace root and inspect `src/templates/`, `src/app/layout.tsx`, and `src/components/molecules/TemplateCatalogCard/`.

Execute Part 1 (Shared Luxury Primitives + Upgrade Existing 3 Templates):
1. Configure Google Fonts (`Playfair Display`, `Cormorant Garamond`, `Great Vibes`, `Alex Brush`, `Plus Jakarta Sans`) in `src/app/layout.tsx` and create `src/templates/shared/textures.scss` (pure CSS/SVG data-URI textures: Mughal jali, handmade paper, linen, night sky stars).
2. Build the reusable luxury primitives under `src/templates/shared/primitives/`:
   - `DoorRevealSplash` (3D CSS perspective swinging double doors + seal)
   - `EnvelopeSealSplash` (scalloped lace envelope + wax seal + tassel)
   - `AmbientParticles` (Framer Motion drifting petals/hearts/sparkles/butterflies, respecting prefers-reduced-motion)
   - `PhotoFrame` (SVG/CSS masks: mughal-arch, floral-wreath, organic-blob, marigold-arch, polaroid, oval-pearl)
   - `SaveTheDateCalendar` (dynamically renders the wedding month from `primaryDateIso` with highlighted wedding date)
   - `InviteEnvelopeCard` (mid-page rising card from envelope + pinned hero Polaroid)
   - `RsvpConfettiBurst` (subtle burst on attending RSVP submit)
3. Rebuild `royal-heritage`, `ivory-minimalist`, and `temple-lotus` inside `src/templates/` using these primitives so each has its own genuinely distinct entrance, hero, photo framing, event geometry (arch cards vs vertical timeline vs color-coded ritual cards), envelope reveal, and finale—while keeping all existing RSVP, `?to=` personalization, audio, lightbox, and share functionality working 100%.
4. Upgrade `TemplateCatalogCard` preview frame to look like an editorial mobile device / luxury card mockup.
5. Add unit tests for `SaveTheDateCalendar` date calculation and template rendering, and verify `npm run typecheck`, `npm run test`, `npm run lint`, and `npm run build` pass.
```

### Step B Prompt (Add 3 New Cultural & Destination Templates)
```text
Read PRD_LUXURY_TEMPLATE_SYSTEM.md (Section 4: Blueprints 4, 5, and 6) and inspect `src/templates/registry.ts` and `src/templates/shared/primitives/`.

Build and register the 3 new distinct templates:
1. `src/templates/sunset-vows/` (`₹3,499`, `destination`, `light`, `pastel-rose`) — terracotta palace doors, lakefront sunset hero with bougainvillea SVG, shared Mughal arch couple section, twin-swan SaveTheDateCalendar, and illustrated couple finale.
2. `src/templates/coastal-breeze/` (`₹2,499`, `christian` / `destination`, `light`, `pastel-rose`) — champagne lace envelope splash, floral wooden arch hero, sheer curtain couple framing, deckle-edged handmade paper event cards, and travel-first layout.
3. `src/templates/nikah-emerald/` (`₹2,999`, `nikah`, `dark`, `emerald-gold`) — deep emerald & burnished gold geometric arabesque arch, lantern/sparkle particles, Bismillah/crescent crest, tall arched ceremony cards (Mehndi / Nikah / Walima), and emerald-gold envelope reveal.
4. Register all 3 in `src/templates/registry.ts`, ensure their seeded demo data works on `/demo/[template]` and `/templates` filters, and verify `npm run typecheck`, `npm run test`, `npm run lint`, and `npm run build` pass cleanly.
```
