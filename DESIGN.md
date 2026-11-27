# Kōdo Coffee Roasters — Design Spec

> Site 02 of 5. Product-storytelling / e-commerce landing page. Single route (`/`), with a cart drawer as an overlay.
> Stack: Next.js App Router + TS strict + Tailwind v4 + GSAP (ScrollTrigger, SplitText, MotionPathPlugin, DrawSVGPlugin) + Framer Motion (`motion`) + Lenis.
> Everything below is final: copy, values and choices. Code agent builds it statically; animation agent builds section 5 on the hooks listed.

---

## 1. Concept, audience, tone

**Concept.** *Kōdo* (鼓動) means "heartbeat". The whole site beats: a warm ECG line pulses through the hero, the coffee bag thumps twice ("lub-dub") on every pulse, and the scroll story follows one bag as it spins between the three farms it came from while an orange route draws itself across a dot-matrix map. Deep espresso and cream do the heavy lifting; electric orange is the pulse, used only where something is alive (route, CTA, cart, active state).

**Mood.** Playful-premium: chunky, confident, slightly bouncy type and springs, but on a strict grid with lots of breathing room. Specialty-coffee craft meets a record-shop sticker sheet. Not rustic, not corporate.

**Audience.** 25–45 year-old home brewers who own a grinder and a pour-over cone, buy whole beans online every 2–4 weeks, care about traceability and freshness, and like brands with a personality.

**Tone of voice.** Warm, short, a little cheeky; never jargon-heavy. Sentences under 20 words. Concrete facts (altitude, day of roast, grams) instead of adjectives. Verb-first CTAs. Brand sign-off: "Roasted with a pulse."

---

## 2. Design tokens

### 2.1 Colour (60 / 30 / 10)

| Token | Hex | Role | Share |
|---|---|---|---|
| `--color-cream` | `#F4EBDC` | Main page background, text on dark | **60%** |
| `--color-cream-light` | `#FBF6EE` | Cards, drawer background, inputs | (part of 60) |
| `--color-espresso` | `#22130B` | Primary text, dark sections (hero, brew, footer), bag body shade | **30%** |
| `--color-espresso-soft` | `#3A2418` | Raised surfaces on dark, secondary text on crema | (part of 30) |
| `--color-orange` | `#FF5B1A` | The pulse: primary CTA fill, route line, active states, cart badge, marquee band | **10%** |
| `--color-ember` | `#A8380B` | Orange used *as text* on light backgrounds (links, eyebrows) | accent text |
| `--color-crema` | `#E6C79C` | Roast-scale section background, kraft paper base of the bag | support |
| `--color-roast` | `#6E4128` | Bag gusset shading, bean mid tone, illustrations | support |
| `--color-mute` | `#6B5646` | Secondary text on cream / cream-light only | support |
| `--color-mute-dark` | `#BFA88F` | Secondary text on espresso / espresso-soft | support |
| `--color-line` | `rgb(34 19 11 / 0.14)` | Hairlines and card borders on light | — |
| `--color-line-dark` | `rgb(244 235 220 / 0.14)` | Hairlines on dark | — |

**Product label colours** (only on bag labels and product media tints, never UI):

| Product | Label fill | Label text |
|---|---|---|
| Yirga Bloom | `#F4A949` apricot | espresso |
| Huila Sunday | `#B8323A` cherry | cream |
| Gayo Night Shift | `#4E6A38` moss | cream |
| Heartbeat Espresso | `#FF5B1A` orange | espresso |
| Slow Pulse Decaf | `#9DB8C9` dusk blue | espresso |
| Guji Wildfire | `#6C3A5C` berry | cream |

Section themes (each `<section>` gets `data-theme`): hero `dark`, marquee n/a, origins `light`, roast `crema`, products `light`, brew `dark`, subscribe `orange`, footer `dark`.

### 2.2 Typography

All via `next/font/google`, exposed as CSS variables.

| Role | Font (next/font export) | Settings | Variable |
|---|---|---|---|
| Display | **Bricolage Grotesque** (`Bricolage_Grotesque`) | variable, `axes: ['opsz','wdth']`, use weight **800** (headlines) and **600** (h3/prices); `font-variation-settings: "opsz" 96, "wdth" 100` for display, `"opsz" 24` for h3 | `--font-display` |
| Body/UI | **Instrument Sans** (`Instrument_Sans`) | variable; **400** body, **500** UI labels, **600** buttons | `--font-body` |
| Labels/data | **JetBrains Mono** (`JetBrains_Mono`) | weight **500**, uppercase, `letter-spacing: 0.08em` | `--font-mono` |
| Decorative kanji | **Zen Kaku Gothic New** (`Zen_Kaku_Gothic_New`) | weight **900**, `preload: false`, only for `鼓動` (aria-hidden) | `--font-jp` |

Fluid scale (390 → 1440 px viewport, linear):

| Token | Min → Max | CSS | Line-height | Tracking | Use |
|---|---|---|---|---|---|
| `--text-display-xl` | 64 → 208px | `clamp(4rem, 0.657rem + 13.714vw, 13rem)` | 0.86 | -0.045em | Hero H1 |
| `--text-display-l` | 48 → 128px | `clamp(3rem, 1.143rem + 7.619vw, 8rem)` | 0.9 | -0.04em | Section H2 |
| `--text-display-m` | 36 → 72px | `clamp(2.25rem, 1.414rem + 3.429vw, 4.5rem)` | 0.95 | -0.03em | Marquee, chapter titles, prices big |
| `--text-h3` | 24 → 40px | `clamp(1.5rem, 1.129rem + 1.524vw, 2.5rem)` | 1.05 | -0.02em | Card titles, sub-heads |
| `--text-lead` | 18 → 24px | `clamp(1.125rem, 0.986rem + 0.571vw, 1.5rem)` | 1.4 | -0.005em | Intro paragraphs |
| `--text-body` | 16 → 18px | `clamp(1rem, 0.954rem + 0.19vw, 1.125rem)` | 1.55 | 0 | Body |
| `--text-small` | 14px | `0.875rem` | 1.45 | 0 | Meta, legal |
| `--text-label` | 12 → 13px | `clamp(0.75rem, 0.727rem + 0.095vw, 0.8125rem)` | 1.2 | 0.08em | Mono eyebrows, chips, stats labels |
| `--text-giant` | 96 → 416px | `clamp(6rem, 28vw, 26rem)` | 0.8 | -0.06em | Footer wordmark |

Rules: max 3 weights on screen at once (800 display / 400 body / 500 mono). Body measure max `62ch`. Headlines are sentence case. Numerals in prices/stats use `font-variant-numeric: tabular-nums`.

### 2.3 Spacing (4px base)

`--space-1: 4px · 2: 8 · 3: 12 · 4: 16 · 5: 24 · 6: 32 · 7: 48 · 8: 64 · 9: 96 · 10: 128 · 11: 192`

- Section vertical padding: `--section-y: clamp(6rem, 3.5rem + 10vw, 12rem)` (96 → 192px).
- Heading → body gap: `--space-5` (24px). Body → CTA gap: `--space-6` (32px). Card internal padding: `--space-5` mobile, `--space-6` desktop.

### 2.4 Grid

| Breakpoint | Width | Columns | Gutter | Side margin | Content max |
|---|---|---|---|---|---|
| mobile (base) | 390 | 4 | 16px | 20px | 100% |
| `md` | ≥ 768 | 8 | 20px | 32px | 100% |
| `lg` | ≥ 1024 | 12 | 20px | 40px | 100% |
| `xl` | ≥ 1440 | 12 | 24px | 48px | **1344px** (container max 1440 incl. margins), centered |

Utility: `.container-k { max-width: 1440px; margin-inline: auto; padding-inline: var(--margin); }` and `.grid-k { display:grid; grid-template-columns: repeat(var(--cols), minmax(0,1fr)); column-gap: var(--gutter); }`.

### 2.5 Radii, borders, elevation

`--radius-xs: 6px · --radius-sm: 10px · --radius-md: 16px · --radius-lg: 28px · --radius-pill: 999px`

- Buttons, chips, segmented controls: pill. Product cards and drawer line items: `lg` / `md`. Inputs: pill.
- Elevation = border first, shadow second. Card: `1.5px solid var(--color-line)`. Hover/raised: `0 24px 48px -24px rgb(34 19 11 / 0.35)`. Drawer: `-24px 0 64px -16px rgb(34 19 11 / 0.4)`. No glass, no glow except the hero radial.

### 2.6 Motion tokens

| Token | CSS | GSAP | Use |
|---|---|---|---|
| `--ease-out-expo` | `cubic-bezier(0.16, 1, 0.3, 1)` | `expo.out` | Reveals, drawer, big moves |
| `--ease-out-quart` | `cubic-bezier(0.25, 1, 0.5, 1)` | `power4.out` | UI transitions |
| `--ease-in-out` | `cubic-bezier(0.65, 0, 0.35, 1)` | `power3.inOut` | Scrubbed/morphing transitions, snaps |
| `--ease-back` | `cubic-bezier(0.34, 1.56, 0.64, 1)` | `back.out(1.6)` | Pops (badges, pins) |
| — | linear | `none` | Marquee, badge spin, scrub mapping |

Durations: `--dur-instant: 120ms · --dur-fast: 200ms · --dur-base: 360ms · --dur-slow: 600ms · --dur-slower: 900ms · --dur-cinematic: 1400ms`.

Framer Motion springs (export from `src/animations/springs.ts`):
- `snappy = { type:'spring', stiffness: 520, damping: 30, mass: 0.8 }` — buttons, toggles, qty.
- `bouncy = { type:'spring', stiffness: 300, damping: 14, mass: 1 }` — cart badge bump, chip entry, "Added" check.
- `float = { type:'spring', stiffness: 120, damping: 12, mass: 1 }` — chip repel/return.
- `drawer = { type:'tween', duration: 0.6, ease: [0.16,1,0.3,1] }` — cart drawer.

Only `transform`, `opacity`, `clip-path`, `stroke-dashoffset` (and SVG `fill` on the roast bean) are ever animated.

### 2.7 Texture

Global grain: fixed full-viewport `GrainOverlay` (`pointer-events:none; z-index: 60; position: fixed; inset: 0`), background = inline SVG data URI: `<filter id="n"><feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="3" stitchTiles="stitch"/><feColorMatrix type="saturate" values="0"/></filter><rect width="100%" height="100%" filter="url(#n)"/>` at 160×160 tile. `opacity: 0.07; mix-blend-mode: multiply` on light; inside `[data-theme=dark]` sections a local copy uses `opacity: 0.09; mix-blend-mode: overlay`. Static (not animated).

---

## 3. Sitemap & sections

Single page `/`, anchors: `#origins`, `#roast`, `#shop`, `#brew`, `#subscribe`. Overlay: Cart drawer. Order:

0. Header (fixed) · 1. Hero · 2. Marquee bands · 3. Origins (pinned story) · 4. Roast scale · 5. Shop (products) · 6. Brew guide · 7. Subscription · 8. Footer · (Cart drawer)

`<html lang="en">`, `<title>Kōdo Coffee Roasters — Coffee with a pulse</title>`, meta description: "Small-batch single-origin coffee roasted every Tuesday, shipped every Wednesday, traceable to the farm."

### 0. Header

- **Purpose:** wayfinding + persistent cart.
- **Copy:** wordmark `Kōdo` (display 800, 28px) with tiny mono `鼓動` superscript (`--font-jp`, 11px, aria-hidden). Nav: `Origins` · `Roast` · `Shop` · `Brew` · `Subscribe`. Cart button: `Bag` + count badge (orange circle, espresso number). Skip link (first focusable): `Skip to content`.
- **Desktop 1440:** height 80px, container grid; wordmark col 1–2, nav centered cols 5–8 (gap 32px, body 500 16px), cart button right-aligned col 12 as pill (`Bag` + badge, 44px tall, 1.5px border currentColor). Header text colour follows current section theme (cream on dark, espresso on light/crema/orange) — `data-header-theme` set by observer.
- **Mobile 390:** height 64px; wordmark left, cart pill + menu button (`Menu` text + two-line icon, 44×44) right. Menu opens full-screen espresso overlay: nav links in display-m stacked, left-aligned, 24px gap; bottom: `Shop the roasts` primary button and footer address. Close button `Close`.
- **Components:** `Header`, `CartButton`, `MobileMenu`, `NavLink`.

### 1. Hero (`data-theme="dark"`, id `top`)

- **Purpose:** brand promise + the bag as the hero product; first CTA.
- **Copy:**
  - Eyebrow (mono, cream-mute): `SMALL-BATCH ROASTERY — PORTLAND, OR — EST. 2019`
  - H1 (2 lines): `Coffee with` / `a pulse.` — the period is orange.
  - Lead: `Kōdo means heartbeat. We roast single-origin beans every Tuesday, ship them every Wednesday, and trace every cup back to the hands that grew it.`
  - CTAs: primary `Shop the roasts` (→ `#shop`), secondary text-link `Follow the beans ↓` (→ `#origins`).
  - Rotating badge text (circular path): `FRESH ROAST • SHIPS IN 24H • FRESH ROAST • SHIPS IN 24H • ` around a small bean glyph.
  - Micro stats row (mono label above, display 600 value): `ROASTED` **Tuesday** · `FARMS WE BUY FROM` **14** · `DAYS FROM DRUM TO DOOR` **≤ 2**
  - Scroll cue (mono): `SCROLL TO ROAST` with a 1px × 48px line.
- **Desktop 1440 (min-height 100svh, padding-top 128px, bottom 48px):**
  - Background espresso + radial glow: `radial-gradient(48% 56% at 68% 52%, rgb(255 91 26 / 0.22) 0%, rgb(255 91 26 / 0.06) 45%, transparent 70%)`.
  - Eyebrow row cols 1–6. H1 cols 1–8, starts 64px below eyebrow, overlaps the bag column slightly (bag z-index above H1 line 2 tail for depth).
  - Bag: `CoffeeBag variant="heartbeat"` cols 8–11, height 560px, rotated -4°, centered vertically at 52%. Steam (3 paths) emerges above the bag's top seal, 180px tall. Rotating badge 132px diameter, overlapping bag's lower-left corner (col 8, offset -40px x).
  - ECG line: full-bleed SVG (1440×160 viewBox `0 0 1440 160`), positioned behind bag at its vertical center, stroke orange 2px. Flat at y=80 with two heartbeat complexes centered under the bag (x≈1010): `M0 80 H880 l14 -6 l10 6 h18 l10 -58 l14 116 l12 -78 l8 18 h40 l14 -6 l10 6 h18 l10 -58 l14 116 l12 -78 l8 18 H1440`.
  - Lead cols 1–5 below H1 (32px gap), CTAs below (32px gap), stats row bottom-left cols 1–7 (3 items, 48px gap), scroll cue bottom-right col 12.
- **Mobile 390 (min-height 100svh, padding-top 96px):** eyebrow (wraps to 2 lines), H1 (64px, 2 lines), bag 320px tall centered below H1 with steam, badge 96px overlapping bag bottom-left, ECG behind bag (viewBox cropped via `preserveAspectRatio="xMidYMid slice"`, height 120px), lead, primary CTA full width (52px tall), secondary link below, stats row as 3 equal columns (values 20px). No scroll cue.
- **Components:** `Hero`, `CoffeeBag`, `Steam`, `EcgLine`, `RotatingBadge`, `Button`, `StatInline`.

### 2. Marquee bands

- **Purpose:** rhythm break, brand promises.
- **Copy (band A, orange bg, espresso text):** `Roasted Tuesday ✺ Shipped Wednesday ✺ Brewed by you ✺ Traceable to the farm ✺ 100% specialty grade ✺` (✺ is an inline SVG bean separator, not a glyph).
- **Copy (band B, espresso-soft bg, cream outline text — `-webkit-text-stroke: 1.5px var(--color-cream); color: transparent`):** `Jasmine · Panela · Cedar · Blueberry · Toffee · Black pepper · Bergamot · Cocoa nib ·`
- **Layout:** section height 260px desktop / 160px mobile, `overflow: clip`, sits straddling the hero bottom (margin-top -80px desktop / -48px mobile, z-index 2). Band A rotated -3°, band B rotated +2° beneath it (crossing at center). Each band 96px tall desktop (display-m, 800, uppercase off — sentence case) / 60px mobile (28px text). Content duplicated ×2 for seamless loop; duplicate `aria-hidden`.
- **Components:** `MarqueeBands`, `Marquee` (props below), `BeanGlyph`.

### 3. Origins — pinned story (`data-theme="light"`, id `origins`)

- **Purpose:** traceability story; signature scroll moment.
- **Intro copy (above the pin, normal flow):**
  - Eyebrow (ember mono): `ORIGINS — 03 FARMS, 01 BAG`
  - H2: `One bag. Three hearts.`
  - Lead: `Every Kōdo coffee starts with a name, not a region. Scroll to follow the route from our roastery to the farms that set the rhythm.`
- **Chapters (exact copy):**

  **01 — Ethiopia**
  - Kicker (mono): `01 / ETHIOPIA — YIRGACHEFFE, GEDEO ZONE`
  - Title (display-m): `Where coffee first woke up.`
  - Body: `Tigist Alemu's washing station sits at 2,050 metres, where cherries ripen slowly in cool mountain air. Washed and dried on raised beds for 14 days, it tastes like a garden after rain.`
  - Stats: `ALTITUDE` 1,900–2,200 m · `PROCESS` Washed · `HARVEST` Nov–Jan · `FARM TO ROASTER` 41 days
  - Flavour chips: `Jasmine` `Bergamot` `White peach`
  - Bag shown: Yirga Bloom (apricot label). Blob tint `#F4A949`.

  **02 — Colombia**
  - Kicker: `02 / COLOMBIA — HUILA, SAN AGUSTÍN`
  - Title: `Sunday-best sweetness.`
  - Body: `The Muñoz family farms eight hectares of Caturra and Pink Bourbon on Finca La Ceiba. Three generations, one rule: only pick what's fully red.`
  - Stats: `ALTITUDE` 1,650–1,850 m · `PROCESS` Washed · `HARVEST` Apr–Jun · `FARM TO ROASTER` 33 days
  - Chips: `Red apple` `Panela` `Cocoa nib`
  - Bag: Huila Sunday (cherry label). Blob tint `#B8323A`.

  **03 — Sumatra**
  - Kicker: `03 / SUMATRA — ACEH, GAYO HIGHLANDS`
  - Title: `Earth, cedar and monsoon.`
  - Body: `Around Lake Lut Tawar, 300 smallholders wet-hull their harvest the traditional Gayo way. The result is heavy, syrupy and quietly spicy — our late-night favourite.`
  - Stats: `ALTITUDE` 1,400–1,600 m · `PROCESS` Wet-hulled · `HARVEST` Oct–Dec · `FARM TO ROASTER` 52 days
  - Chips: `Cedar` `Dark chocolate` `Black pepper`
  - Bag: Gayo Night Shift (moss label). Blob tint `#4E6A38`.

  - Outro line under the pin (body, centered): `Every bag carries its farm's name and harvest date. Look for it on the label.` + link `See all coffees →` (`#shop`).

- **Desktop 1440 — pinned viewport (100svh, pin length +300%):**
  - Top bar (padding-top 104px to clear header): left mono `ORIGINS` + chapter counter `01 / 03` (digits in an overflow-hidden roller); right a 3-segment progress bar (each 64×3px, 8px gap, line colour, active fill orange, scaleX 0→1).
  - Middle band (flex 1): **text column cols 1–5** (chapters stacked absolutely in the same box; only active visible) — kicker, title (max 12ch), body (max 44ch), chips row below body. **Bag cols 6–9**, height 50vh (max 480px), centered, with a soft tinted blob behind (circle 420px, chapter tint at 0.35 opacity, `filter: blur(80px)`). **Stats cols 10–12**, right-aligned, 4 stacked items, mono label 12px + display 600 32px value, 24px gaps, hairline between.
  - Map layer: `OriginMap` absolutely positioned at bottom, full container width (1344px), height 42vh, behind bag (z 0), `mask-image: linear-gradient(to bottom, transparent 0%, #000 30%)`. Bag overlaps the map's top edge.
- **Mobile 390 — no pin:**
  - Intro, then a **sticky map strip** (`position: sticky; top: 64px; z 5`, cream bg, height 140px, 1px bottom hairline) containing `OriginMap` (same crop, width 100%).
  - Three chapter blocks (padding 64px 0 each, separated by hairlines): kicker, bag (`CoffeeBag` 260px tall, centered, blob 240px behind), title, body, chips (wrap), stats as 2×2 grid (label + 22px value).
- **Components:** `Origins`, `OriginChapter`, `CoffeeBag` (dual-face mode), `OriginMap`, `ChapterCounter`, `ProgressSegments`, `FlavorChip`, `StatList`.

### 4. Roast scale (`data-theme="crema"`, id `roast`)

- **Purpose:** interactive education — how roast level changes flavour; funnels to matching products.
- **Copy:**
  - Eyebrow (espresso-soft mono): `THE ROAST SCALE`
  - H2: `Find your roast.`
  - Lead: `Drag the bean. Lighter roasts keep the fruit and flowers; darker roasts trade them for chocolate, caramel and smoke.`
  - Slider label (visible, mono): `ROAST LEVEL` ; end labels `LIGHT` / `DARK`.
  - Stops (value → name → descriptor → drop temp → development):
    1. `Light` — `Bright & floral` — `196°C` — `1:05`
    2. `Light-medium` — `Juicy & sweet` — `205°C` — `1:30`
    3. `Medium` — `Round & chocolatey` — `213°C` — `1:55`
    4. `Medium-dark` — `Rich & caramelised` — `222°C` — `2:20`
    5. `Dark` — `Bold & smoky` — `230°C` — `2:45`
  - Readout labels: `DROP TEMP` · `DEVELOPMENT`
  - Chips per stop:
    1. Jasmine, Bergamot, White peach, Lemongrass, Honey
    2. Blueberry, Rose, Red apple, Nectarine, Cane sugar
    3. Milk chocolate, Hazelnut, Caramel, Panela, Orange zest
    4. Dark chocolate, Toffee, Molasses, Cedar, Black cherry
    5. Smoke, Bittersweet cocoa, Black pepper, Tobacco, Burnt sugar
  - Match line: `Roasted at this level:` + product links — 1: Yirga Bloom · 2: Guji Wildfire · 3: Huila Sunday, Slow Pulse Decaf · 4: Heartbeat Espresso, Gayo Night Shift · 5: `Nothing yet — we think it hides the farm. Try Gayo Night Shift.`
- **Desktop 1440 (padding --section-y):** header block cols 1–6. Below (64px gap) a 12-col stage: **Bean** cols 1–5 (420px square SVG, centered) with stop name (display-m) + descriptor (h3, espresso-soft) under it; **Flavour jar** cols 7–12: a rounded `lg` container (height 420px, 1.5px espresso 14% border, cream-light 40% fill) where the 5 chips float; readout pair (drop temp / development) top-right inside jar as mono; match line under jar. **Slider** full width cols 1–12 below (48px gap): 8px track (espresso 14%), filled part gradient from `#C9A06A` to current bean colour, 5 tick marks with stop names under ticks (mono 500; inactive = espresso-soft, active = espresso with an 8px orange dot above the tick). Thumb: 44px circle, espresso fill, cream 2px ring, mini bean glyph inside.
- **Mobile 390:** header, bean 240px centered, stop name + descriptor centered, slider (ticks show numbers 1–5; stop names only for the active one, shown above the slider), readouts as 2 columns, flavour jar 300px tall full width, match line.
- **Components:** `RoastScale`, `RoastBean`, `RoastSlider` (native `<input type="range">` styled), `FlavorJar`, `FlavorChip`, `Readout`.

### 5. Shop — products (`data-theme="light"`, id `shop`)

- **Purpose:** conversion.
- **Copy:**
  - Eyebrow (ember): `THIS WEEK'S ROAST — DISPATCHED WEDNESDAY`
  - H2: `Pick your beans.`
  - Lead: `Six coffees, roasted to order in 12 kg batches. Whole bean only — grind it fresh, taste the difference.`
  - Filter pills: `All` · `Single origin` · `Blends` · `Decaf`
  - Card button: `Add to bag` → success state `Added` (with check). Size control: `250 g` / `1 kg`.
  - Roast meter label (sr-only text): `Roast level 1 of 5`.
- **Products (all USD, whole bean):**

| # | Name | Origin line | Process | Roast (1–5) | Notes | 250 g | 1 kg | Category | Badge |
|---|---|---|---|---|---|---|---|---|---|
| 1 | Yirga Bloom | Ethiopia · Yirgacheffe | Washed | 1 | Jasmine, bergamot, white peach | $22 | $72 | Single origin | — |
| 2 | Huila Sunday | Colombia · Huila | Washed | 3 | Red apple, panela, cocoa nib | $19 | $62 | Single origin | `Bestseller` |
| 3 | Gayo Night Shift | Sumatra · Aceh Gayo | Wet-hulled | 4 | Cedar, dark chocolate, black pepper | $20 | $66 | Single origin | — |
| 4 | Heartbeat Espresso | Ethiopia · Colombia · Brazil | Washed & natural | 4 | Milk chocolate, toffee, orange zest | $18 | $58 | Blends | `House blend` |
| 5 | Slow Pulse Decaf | Colombia · Tolima | Sugarcane decaf | 3 | Caramel, almond, cherry | $19 | $62 | Decaf | — |
| 6 | Guji Wildfire | Ethiopia · Guji | Natural | 2 | Blueberry, cacao, rose | $26 | $86 | Single origin | `Small lot` |

- **Card anatomy (top→bottom):** media well (aspect 4/5, radius `lg`, background = label colour at 16% over cream-light + 1.5px border; `CoffeeBag` at 72% height centered, rotated -3°; badge pill top-left orange/espresso text; roast meter top-right: 5 small beans, filled = espresso, empty = outline) → 16px → name (h3, display 600) + price right (display 600 h3, tabular) → origin line (mono label, mute) → notes (body small, mute) → 16px → row: `SegmentedControl` sizes (left) + `Add to bag` primary small button (right, 44px).
- **Desktop 1440:** header cols 1–6, filter pills right-aligned col 9–12 on the same baseline as the lead. Grid 3 columns (each 4 cols), 24px gutter, 48px row gap.
- **Tablet 768:** 2 columns. **Mobile 390:** filter pills horizontally scrollable row (no page overflow; row has `overflow-x:auto`, scroll-snap), 1 column, media aspect 1/1.
- **Components:** `ProductGrid`, `FilterPills`, `ProductCard`, `CoffeeBag`, `RoastMeter`, `SegmentedControl`, `AddToBagButton`, `Badge`.

### 6. Brew guide (`data-theme="dark"`, id `brew`)

- **Purpose:** post-purchase value; credibility.
- **Copy:**
  - Eyebrow (orange mono — orange on espresso passes 5.8:1): `BREW GUIDE`
  - H2: `Brew it like we do.`
  - Lead: `Four methods, dialled in on our own bar. Start here, then make it yours.`
  - Tabs: `Pour-over` · `AeroPress` · `French press` · `Espresso`
  - Spec labels: `DOSE` `WATER` `GRIND` `TIME`

  | Tab | Dose | Water | Grind | Time | Steps (4) |
  |---|---|---|---|---|---|
  | Pour-over | 15 g | 250 g at 94°C | Medium-fine, like sea salt | 3:00 | 1. `Rinse the filter, add coffee, level the bed.` 2. `Bloom with 45 g of water. Wait 45 seconds.` 3. `Pour in slow spirals to 150 g by 1:15.` 4. `Top up to 250 g by 1:45. Let it draw down by 3:00.` |
  | AeroPress | 17 g | 220 g at 88°C | Fine-medium, like table salt | 2:00 | 1. `Set up inverted, add coffee.` 2. `Pour all 220 g, stir three times.` 3. `Cap, steep until 1:30.` 4. `Flip and press gently for 30 seconds.` |
  | French press | 30 g | 500 g at 95°C | Coarse, like breadcrumbs | 4:00 | 1. `Add coffee, pour all the water.` 2. `Steep 4 minutes. Don't touch it.` 3. `Break the crust, skim the foam.` 4. `Press halfway, pour, enjoy.` |
  | Espresso | 18 g in | 38 g out at 93°C | Fine, like flour-meets-sand | 28 s | 1. `Dose 18 g, distribute, tamp level.` 2. `Lock in and start the shot.` 3. `Aim for first drops at 6–8 seconds.` 4. `Stop at 38 g, around 28 seconds.` |

  - Footer line: `Using Heartbeat Espresso? Go 1:2.1 and taste at 27 seconds.`
- **Desktop 1440:** header cols 1–6. Tab list (role tablist) cols 1–12 as 4 pill tabs (48px tall, cream 14% border; active = orange fill espresso text, animated pill indicator). Panel (64px below): **device illustration** cols 1–5 (square, 440px, cream line drawing on espresso-soft rounded `lg` panel, with a circular timer ring around it: 380px circle, 3px track cream 14%, orange progress arc, center shows time in display-m); **specs** cols 7–12: 4 spec cells in a 2×2 grid (mono label + h3 value, hairline borders), then ordered steps list (big orange mono numerals `01`–`04`, body text, 20px gaps).
- **Mobile 390:** tabs as horizontally scrollable pill row; device panel 100% width square (max 350px); specs 2×2; steps.
- **Components:** `BrewGuide`, `Tabs` (+ `TabList`, `Tab`, `TabPanel`), `BrewDevice` (method prop), `TimerRing`, `SpecGrid`, `StepList`.

### 7. Subscription CTA (`data-theme="orange"`, id `subscribe`)

- **Purpose:** recurring revenue; second conversion point.
- **Copy:**
  - Eyebrow (espresso mono): `KŌDO CLUB`
  - H2: `Never run dry.`
  - Lead: `Pick a roast, pick a rhythm. We ship the morning after it leaves the drum — pause, skip or swap any time.`
  - Control labels: `ROAST PROFILE` (`Fruity` / `Balanced` / `Chocolatey`) · `RHYTHM` (`Every 2 weeks` / `Every 4 weeks`) · `BAGS PER DELIVERY` (stepper 1–4, default 2).
  - Price block: `$16.15 / bag` (15% off $19) and total `$32.30 per delivery`; small `Save 15% vs one-off orders.`
  - Perks (each with a 24px espresso circle holding a cream tick): `Free shipping, always` · `Roasted within 48 hours of dispatch` · `Skip or cancel in two taps`
  - CTA (espresso fill, cream text): `Start my subscription`
  - Fine print: `First delivery ships next Wednesday. No commitment.`
- **Desktop 1440:** full-bleed orange section. Left cols 1–6: eyebrow, H2 (display-l), lead, perks list. Right cols 8–12: configurator card (cream-light, radius `lg`, padding 32px, espresso border 1.5px): three control groups, hairlines between, price block, full-width CTA (56px), fine print. Decorative: three `CoffeeBag` mini instances fanned behind the card's top-right corner (rotations -14°, 0°, 12°, heights 180px, overlap -60px), partially clipped by section edge.
- **Mobile 390:** stacked: copy, perks, card (full width), bags fan above card (height 140px).
- **Components:** `Subscription`, `SubscriptionConfigurator`, `SegmentedControl`, `QtyStepper`, `PerkList`, `Button`, `CoffeeBag`.

### 8. Footer (`data-theme="dark"`)

- **Copy:**
  - Newsletter heading (h3): `The Tuesday Drop`; text: `One short email when the roaster fires up. New lots, first dibs, no spam.` Label (visible): `Email address`; button: `Sign me up`; success: `You're in. See you Tuesday.`; error: `That email looks incomplete — check for a missing @ or dot.`
  - Columns: **Shop** — All coffee · Subscriptions · Gift cards · Brewing gear. **Kōdo** — Our sourcing · Wholesale · Tasting bar · Journal. **Help** — Shipping · Returns · Contact · FAQ. (All `href="#"` placeholders except Shop links → `#shop`, Subscriptions → `#subscribe`.)
  - Visit: `Kōdo Roastery & Tasting Bar` / `18 Foundry Lane, Portland, OR 97214` / `Wed–Sun, 8am–3pm`
  - Social (text links): `Instagram` · `TikTok` · `YouTube`
  - Giant wordmark: `Kōdo` with vertical `鼓動` (writing-mode: vertical-rl, 48px, orange) at its right edge.
  - Legal row: `© 2026 Kōdo Coffee Roasters. Roasted with a pulse.` · `Portfolio concept — design & build by Your Name.`
- **Desktop 1440:** padding-top 128px. Row 1: newsletter cols 1–5; link columns cols 7–8, 9–10, 11–12; Visit block under Kōdo column. Row 2 (96px gap): giant wordmark spanning full width, baseline-aligned to section bottom, cream; ECG line repeated thin (1px, cream 14%) behind it. Row 3: legal row, hairline above, small text mute-dark.
- **Mobile 390:** newsletter (input + button stacked full width), link columns as 2-col grid (Help wraps), visit, wordmark (28vw), legal stacked.
- **Components:** `Footer`, `NewsletterForm`, `FooterColumn`, `Wordmark`, `EcgLine` (variant `thin`).

### 9. Cart drawer (overlay)

- **Copy:** title `Your bag` + `(n)`; close `Close bag` (sr label, visible ✕ icon). Free-shipping meter: `$12.00 away from free shipping` / unlocked `Free shipping unlocked.` (threshold **$45**). Line item: name, `250 g · Whole bean`, qty stepper (`Decrease quantity` / `Increase quantity` labels), `Remove`. Footer: `Subtotal` value; `Shipping and taxes calculated at checkout.`; button `Check out — $41.00`; on click toast: `This is a portfolio demo — no beans were harmed.` Empty state: heading `Your bag is empty.` body `The roaster isn't. Pick something fresh.` button `Shop the roasts` (closes drawer, scrolls to `#shop`).
- **Layout:** right-side drawer, 440px wide desktop / 100vw mobile, full height, cream-light background, espresso 40% backdrop. Header 72px (h3 title + close), meter (mono label + 6px track, orange fill), scrollable item list (items: 72×88 mini bag thumb on tinted `md` tile, 16px gap, hairlines), sticky footer with subtotal + CTA (56px, orange fill espresso text).
- **Components:** `CartDrawer`, `CartLineItem`, `ShippingMeter`, `QtyStepper`, `Toast`.

---

## 4. Visual assets plan (all generated; zero remote images)

Every visual goes through a swappable slot: `Media` component (`src/components/visuals/Media.tsx`) with props `{ kind: 'svg' | 'image'; src?: string; alt: string; children?: ReactNode; className?: string }`. If `kind==='image'` it renders `next/image` with `src`; otherwise renders `children` (the generated SVG). Slots are configured in `src/content/media.ts` (e.g. `media.hero.bag = { kind: 'svg', alt: 'Kōdo Heartbeat Espresso coffee bag' }`) so a photo can replace any SVG by changing one entry.

### 4.1 CoffeeBag SVG (core asset) — `CoffeeBag.tsx`

Props: `{ product: ProductId; size?: number /*height px*/; face?: 'single' | 'dual'; frontProduct?; backProduct?; className?; title? }`. `viewBox="0 0 320 440"`, all ids namespaced with `useId()`.

Construction (back to front):
1. **Ground shadow:** ellipse cx160 cy430 rx120 ry10, fill espresso, opacity 0.25, `filter: blur(6px)` (feGaussianBlur stdDeviation 6).
2. **Body silhouette** (stand-up pouch, slight taper and rounded bottom): `M48 64 L272 64 L286 392 Q288 418 262 420 L58 420 Q32 418 34 392 Z`. Fill `url(#kraft)` = linearGradient x1 0 → x2 1: `#C9A576` 0%, `#E6C79C` 22%, `#EBD0A9` 50%, `#D9B686` 78%, `#B58D5E` 100%.
3. **Kraft texture:** same path filled with `filter: url(#paper)` where `#paper` = `feTurbulence type=fractalNoise baseFrequency=0.9 numOctaves=2 seed=7` → `feColorMatrix` to brownish alpha (`values="0 0 0 0 0.42  0 0 0 0 0.26  0 0 0 0 0.16  0 0 0 0.18 0"`) → `feComposite in2=SourceGraphic operator=in`. Opacity 1 (alpha baked at 0.18).
4. **Side gussets:** left strip path `M48 64 L70 64 L60 420 L58 420 Q32 418 34 392 Z` fill espresso opacity 0.18; right strip mirror `M250 64 L272 64 L286 392 Q288 418 262 420 L262 420 Z` opacity 0.22. Two vertical fold lines at x=70 and x=250 (stroke espresso 0.15, 1px).
5. **Top seal (crimped band):** rect x46 y40 w228 h30 rx3 fill `#D2AF80`; crimp = horizontal zigzag polyline along y 40–46 with 19 teeth (period 12px) fill same colour so the top edge is serrated; 10 thin vertical lines across the band (stroke espresso 0.12) for heat-seal ribs.
6. **Tin-tie fold:** rect x40 y66 w240 h10 rx5 filled with gradient `#7E7468` → `#B8AFA3` → `#7E7468` (metallic, muted to stay warm); small tabs extending 8px beyond body each side.
7. **Degassing valve:** circle cx160 cy112 r11 fill `#2E1A10`, inner circle r6 fill `#4A2D1C`, 3 dots r1.2 cream 0.5.
8. **Label panel:** rect x76 y148 w168 h200 rx14 fill = product label colour. Contents (all text as `<text>`, fonts inherit CSS vars; `textLength` not used):
   - Top: "K" logomark: circle cx160 cy180 r18 stroke label-text 2.5px no fill; inside, a bold `K` (display 800, 20px) centred.
   - Brand: `KŌDO` mono 500 11px letter-spacing 3, y=216, centred.
   - Product name: display 800 22px, y=250, centred, wraps into two `<tspan>` lines when > 12 chars (e.g. `Heartbeat` / `Espresso`, `Gayo` / `Night Shift`, `Yirga` / `Bloom`).
   - ECG mini line across label at y=290: `M90 290 H140 l6 -14 l8 26 l6 -18 l4 6 H230` stroke label-text 2px.
   - Origin line: mono 9px uppercase, y=316 (e.g. `ETHIOPIA · WASHED`).
   - Roast dots: 5 circles r4 at y=334, x=136..184 step 12; filled for level, else stroke only.
9. **Specular highlight:** rect over body, fill linearGradient horizontal: transparent 0% → `rgba(255,248,235,0.35)` 30% → transparent 42%, `mix-blend-mode: screen`, clipped to body path.
10. **Bottom gusset curve:** path `M58 404 Q160 396 262 404` stroke espresso 0.2 1.5px.

Dual-face mode (Origins): wrapper `div` with `perspective: 1400px`; inner `div.bag-rotor` (`transform-style: preserve-3d`) holds two absolutely stacked `<svg>`s: `.face-front` and `.face-back` (`transform: rotateY(180deg)`), both `backface-visibility: hidden`. Each face renders the full bag with its own label product. A thin "edge" (`div`, 18px wide, kraft gradient, `transform: rotateY(90deg) translateZ(0)`) prevents a see-through gap at 90°.

### 4.2 Steam — `Steam.tsx`
SVG `viewBox 0 0 120 180`, 3 paths, stroke cream, width 3, `stroke-linecap: round`, no fill, opacity 0.55, `filter: blur(1.5px)`:
- `M40 170 C20 140 60 120 40 90 C20 60 60 40 40 10`
- `M60 175 C40 145 80 125 60 95 C40 65 80 45 60 15`
- `M80 170 C60 140 100 120 80 90 C60 60 100 40 80 10`
Each path has a linear mask gradient (opaque at bottom → transparent at top).

### 4.3 EcgLine — `EcgLine.tsx`
Props `{ variant: 'hero' | 'thin' | 'label'; className? }`. Path given in Hero section; plus a 10px orange circle "pulse head" (`data-anim="ecg-dot"`) and an orange glow copy of the path (stroke 6px, opacity 0.25, blur 4px) under the main line for `hero`.

### 4.4 OriginMap — `OriginMap.tsx` + `src/lib/map-geo.ts`
Equirectangular world in `viewBox="0 80 1000 330"` (cropped from a 1000×560 projection: `x = (lon+180)/360*1000`, `y = (90−lat)/180*560`). Not geographically exact — a stylised dot-matrix.

- **Dot grid:** generate at module load (pure function, memoised): for x from 6 to 994 step 11, y from 86 to 404 step 11, keep the point if inside any polygon below (ray-casting point-in-polygon). Render as one `<path>` of tiny circles (or `<circle r=2.1>`), fill espresso at opacity 0.22 (desktop and mobile strip alike).
- **Polygons (projected coordinates, `points`):**
  ```
  northAmerica: "33,75 111,62 236,56 292,87 347,118 317,143 278,202 231,224 258,233 283,255 208,212 175,180 156,156 153,128 125,103 78,100 42,93"
  greenland:    "347,93 444,62 439,25 333,25 300,44"
  southAmerica: "283,255 333,249 361,280 403,299 389,348 367,367 339,398 319,451 300,436 303,373 289,324 275,296 283,274"
  europe:       "472,168 475,146 494,131 486,100 514,87 542,62 583,59 611,75 625,131 583,140 578,156 542,162 514,146 494,168"
  uk:           "483,124 506,121 494,100 483,103"
  africa:       "453,215 472,187 486,168 528,165 589,184 597,193 619,243 642,246 611,289 611,327 592,361 556,389 542,367 533,327 525,283 522,268 478,268 453,240"
  madagascar:   "622,320 639,327 631,358 619,348"
  asia:         "578,156 625,131 611,75 667,62 778,40 889,56 972,68 1000,75 944,100 889,118 861,149 839,187 806,218 792,249 778,240 772,255 756,212 722,255 700,218 667,202 639,187 658,212 625,240 597,193 597,168"
  japan:        "861,184 878,174 892,168 894,146 889,152"
  indonesia:    "764,264 794,299 833,308 892,308 892,286 828,261 786,274"
  australia:    "814,348 839,333 864,314 894,314 906,339 925,364 917,395 889,398 867,380 819,386"
  ```
- **Points of interest:** Roastery (Portland) `159,138` — espresso square 10×10 rotated 45° + mono label `KŌDO HQ`; Ethiopia `606,261`; Colombia `289,274`; Sumatra `769,266`. Each origin pin = orange circle r6 + cream ring r9 (stroke 2) + ripple circle r9 (orange stroke 1.5, animated) + mono label (11px, espresso) offset +14,+4.
- **Route (3 segments, each its own `<path>`, `data-route="1|2|3"`, stroke orange 2.5px, round caps, no fill)** plus a dashed "ghost" underlay of the full route (espresso 0.25, `stroke-dasharray: 2 6`):
  1. HQ → Ethiopia (arc north over the Atlantic): `M159 138 C300 40 480 70 606 261`
  2. Ethiopia → Colombia (arc south across the Atlantic): `M606 261 C540 360 380 360 289 274`
  3. Colombia → Sumatra (long sweep under Africa and across the Indian Ocean): `M289 274 C380 420 640 420 769 266`
- Traveller: an 8px espresso circle with orange 2px ring (`data-anim="route-head"`) that rides the current segment.
- `role="img"` with `aria-label="Map showing the route from the Kōdo roastery in Portland to farms in Ethiopia, Colombia and Sumatra."`

### 4.5 RoastBean — `RoastBean.tsx`
`viewBox 0 0 200 200`, props `{ level: number /*1–5 float*/ }`.
- Bean body: ellipse cx100 cy100 rx62 ry82 rotated -24° around center. Fill interpolated across 5 stops: `#C9A06A`, `#A87545`, `#7B4A2A`, `#55301B`, `#2E1A10` (lerp in RGB using `level`).
- Centre crease: path `M100 26 C80 70 122 128 100 174` (in the rotated group), stroke = body colour darkened 35%, width 7, round caps; a lighter inner line (stroke `rgba(255,240,220,0.18)`, width 2) offset +3px.
- Shading: radial gradient overlay (white 0.18 at 35%/30% → transparent 70%) + rim shadow (radial espresso 0.35 at edges).
- Oil sheen: ellipse cx78 cy64 rx16 ry28 fill white, opacity by level `[0, .05, .12, .25, .4]` (lerp).
- Drop shadow ellipse below: cx100 cy188 rx52 ry7 espresso 0.2.

### 4.6 BrewDevice — `BrewDevice.tsx`
Line illustrations, `viewBox 0 0 240 240`, stroke cream 2.5px, round joins, no fills except liquid (fill `#6E4128` with an orange 2px surface line).
- `pourover`: cone trapezoid `M60 70 L180 70 L140 150 L100 150 Z`, rim line `M50 70 H190`, ridges 3 diagonal lines inside cone, carafe below: `M80 160 H160 L172 214 Q172 222 164 222 H76 Q68 222 68 214 Z` with liquid fill clipped at y≥196; kettle spout arc top-right `M200 30 C180 34 170 46 162 62`.
- `aeropress`: chamber rect x86 y40 w68 h130 rx6, plunger rect x92 y20 w56 h40, cap rect x80 y170 w80 h10, mug below `M70 186 H170 V224 Q170 230 164 230 H76 Q70 230 70 224 Z`.
- `frenchpress`: beaker rect x70 y60 w100 h150 rx10, frame lines, plunger rod `M120 20 V120`, knob circle cy18 r8, mesh line `M74 120 H166`, handle `M170 90 C200 90 200 170 170 170`.
- `espresso`: portafilter `M60 70 H180 V90 H60 Z` + handle `M180 80 H226`, two spouts, cup `M90 160 H150 V196 Q150 210 136 210 H104 Q90 210 90 196 Z` with saucer `M70 214 H170`, stream lines from spouts (dashed 2 6).

### 4.7 Smaller assets
- **BeanGlyph:** 16px bean (ellipse rx5 ry7 rotated -24°, crease path), `currentColor`.
- **RotatingBadge:** SVG 200×200, `<textPath>` on circle path r=78 (mono 13px, letter-spacing 4, cream), center BeanGlyph 40px orange; outer ring stroke cream 0.2.
- **Favicon:** `src/app/icon.svg` — orange circle with espresso bold "K".
- **Hero glow:** CSS radial (see Hero). **Chapter blob:** CSS circle + blur.
- **OG image:** `src/app/opengraph-image.tsx` (ImageResponse) — espresso bg, cream "Coffee with a pulse." and orange ECG line.

---

## 5. Motion storyboard

Global rules: animation code lives in `src/animations/*` hooks, run inside `useGSAP()` (from `@gsap/react`) scoped to a section ref; register `ScrollTrigger, SplitText, MotionPathPlugin, DrawSVGPlugin` once in `src/animations/gsap.ts`. Use `gsap.matchMedia()` with conditions `{ desktop: '(min-width: 1024px) and (prefers-reduced-motion: no-preference)', mobile: '(max-width: 1023px) and (prefers-reduced-motion: no-preference)', reduce: '(prefers-reduced-motion: reduce)' }`. Initial hidden states are set by GSAP (`gsap.set`) — never in CSS — so content is visible if JS fails. Framer Motion components use `useReducedMotion()`; when true they swap springs for `{ duration: 0 }` or opacity-only fades.

### 5.0 Page-level smooth scroll (Lenis)
- `SmoothScroll` client provider in `layout.tsx`: `new Lenis({ duration: 1.15, easing: t => Math.min(1, 1.001 - Math.pow(2, -10 * t)), smoothWheel: true, syncTouch: false, wheelMultiplier: 1 })`.
- Drive with GSAP: `gsap.ticker.add(t => lenis.raf(t * 1000)); gsap.ticker.lagSmoothing(0); lenis.on('scroll', ScrollTrigger.update)`.
- Anchor links use `lenis.scrollTo(target, { offset: -80 (desktop) / -64 (mobile), duration: 1.4 })`.
- `lenis.stop()` while cart drawer or mobile menu is open; `lenis.start()` on close.
- Reduced motion: do not instantiate Lenis; native scroll with `scroll-behavior: auto`.

### 5.1 Header
- **Auto-hide:** after 200px scroll, scrolling down → `yPercent: -100` (0.4s, power3.out); up → `0`. ScrollTrigger `onUpdate` with `self.direction`. Never hides while the drawer or mobile menu is open; behaves normally during the Origins pin (it overlays the pinned viewport when revealed).
- **Theme swap:** each section has a ScrollTrigger (`start: 'top 40px', end: 'bottom 40px'`) that sets `data-header-theme` on header; colour transitions via CSS `transition: color 200ms var(--ease-out-quart), background-color 200ms`.
- **Nav link hover:** underline `scaleX 0→1` origin left, 360ms `--ease-out-expo`; leave origin right.
- **Cart badge bump:** see 5.10.
- **Mobile menu:** overlay `clip-path: inset(0 0 100% 0) → inset(0 0 0% 0)` 0.7s expo.out (Framer Motion `AnimatePresence`); links `y: 40→0, opacity 0→1`, stagger 0.06, delay 0.2. Exit reverse, 0.4s. Reduced: opacity 0→1 200ms.

### 5.2 Hero — load (GSAP timeline, trigger: `document.fonts.ready` or 600ms timeout, whichever first)
| t (s) | Target | From → To | Dur | Ease | Notes |
|---|---|---|---|---|---|
| 0.00 | Glow (`data-anim="hero-glow"`) | `scale .6, opacity 0` → `1, 1` | 1.4 | expo.out | |
| 0.05 | Eyebrow | `y 16, opacity 0` → `0, 1` | 0.6 | power3.out | |
| 0.10 | H1 (`data-anim="hero-title"`) SplitText `type: 'lines,chars', mask: 'lines'` | chars `yPercent 110, rotate 8` → `0, 0` | 1.0 | expo.out | stagger 0.025; orange period pops last: `scale 0→1` back.out(1.6) 0.5s |
| 0.30 | Bag (`data-anim="hero-bag"`) | `y 120, rotation -12, scale .85, opacity 0` → `0, -4, 1, 1` | 1.3 | expo.out | |
| 0.60 | ECG path (`data-anim="ecg-path"`) | `drawSVG 0%` → `100%` | 1.6 | power2.inOut | glow copy same |
| 0.80 | Steam paths | `opacity 0` → `0.55` | 0.8 | power2.out | then loop (below) |
| 0.90 | Lead + CTAs + stats | `y 24, opacity 0` → `0, 1` | 0.8 | power3.out | stagger 0.08 |
| 1.10 | Badge | `scale 0, rotation -90` → `1, 0` | 0.9 | back.out(1.6) | then spin |

Idle loops (start at timeline end):
- **Bag float:** `y: -10` & `rotation: -2` yoyo, 3.2s, sine.inOut, repeat -1.
- **Heartbeat:** master `repeat -1, repeatDelay 1.2`: ECG dot travels the path (`motionPath: { path: ecgPath, align: ecgPath, alignOrigin: [.5,.5] }`, 2.4s, none). When the dot reaches each complex (callbacks at progress ≈0.64 and 0.70), bag "lub-dub": `scale 1→1.03→1` (0.12s up power2.out, 0.2s down power2.in) twice 0.18s apart, and glow `opacity 1→1.25 brightness` via `scale 1→1.06→1`.
- **Steam:** each path `y: 0 → -24`, `opacity .55 → 0`, plus `drawSVG '0% 100%' → '40% 100%'`; 2.8s, sine.inOut, repeat -1, staggered start 0.9s; reset `y` on repeat.
- **Badge spin:** `rotation +360`, 18s, none, repeat -1. On hover of badge: `timeScale` tween to 4 (0.4s).

Scroll (scrub, trigger hero, `start: 'top top', end: 'bottom top', scrub: true`, desktop + mobile):
- H1 `y 0 → -120`, opacity `1 → 0.2`; bag `y 0 → 80, scale 1 → .92`; ECG `opacity 1 → 0`; glow `scale 1 → 1.3`.

Reduced motion: everything rendered in final state; no SplitText; bag static at -4°; ECG fully drawn, no dot; steam static opacity 0.4; badge static; no scroll parallax.

### 5.3 Marquee bands
- GSAP `horizontalLoop`-style: track contains content ×2; tween `xPercent: 0 → -50`, band A 38s, band B 46s in reverse direction (`-50 → 0`), ease none, repeat -1.
- Velocity coupling: ScrollTrigger on page `onUpdate: self => { const v = gsap.utils.clamp(-1, 1, self.getVelocity()/1500); gsap.to([tlA, tlB], { timeScale: (1 + Math.abs(v)*3) * (self.direction), duration: 0.4, overwrite: true }) }`, decays back to `±1` after 0.6s of no scroll (`gsap.delayedCall` reset). Direction flips with scroll direction for band A; band B always opposite of A.
- Entry: bands scale/rotate in when entering viewport: both bands `y 60 → 0, opacity 0 → 1`, 0.9s expo.out, triggered `top 85%`, once.
- Bean separators rotate 360°/6s linear.
- Reduced: no movement; static band showing the first sentence set; overflow clipped; duplicate hidden.

### 5.4 Origins — pinned story (desktop ≥1024)
- Intro block: SplitText H2 lines `yPercent 100 → 0`, 0.9s expo.out, stagger 0.1, trigger `top 75%`, once. Lead fades `y 24→0`.
- **Pre-pin route:** segment 1 draws as section approaches: `drawSVG 0% → 100%` on `[data-route="1"]`, scrub, `start: 'top 80%'`, `end: 'top top'`. Ethiopia pin pops at end.
- **Pin:** ScrollTrigger `{ trigger: pinWrap, start: 'top top', end: '+=300%', pin: true, scrub: 0.8, anticipatePin: 1, snap: { snapTo: 'labelsDirectional', duration: { min: 0.3, max: 0.8 }, delay: 0.05, ease: 'power3.inOut' } }`. Master timeline (duration units = 10), labels `ch1` at 0, `ch2` at 5, `ch3` at 10:
  - **Chapter text out (ch1→ch2, starts 1.5, dur 1.5):** current chapter kicker/title/body lines (pre-split with SplitText `lines`, mask) `yPercent 0 → -100`, `opacity 1 → 0`, stagger 0.08, power3.inOut. Chips: `scale 1 → .6, opacity → 0`.
  - **Chapter text in (starts 2.6, dur 1.6):** next chapter lines `yPercent 100 → 0, opacity 0 → 1`, stagger 0.08, expo.out. Chips `y 30 → 0, scale .6 → 1, opacity 0 → 1`, stagger 0.1, back.out(1.6).
  - **Bag rotor (1.5 → 4.0):** `rotationY 0 → 180`, power3.inOut; simultaneously a nested tween `scale 1 → .84 → 1` (yoyo halves) and `y 0 → -24 → 0` for an arc. ch2→ch3 (6.5 → 9.0): `rotationY 180 → 360`. Before ch3 rotation passes 270° the **front face** label swaps from Yirga Bloom to Gayo Night Shift: React state set by a `tl.call()` at 6.6 (face hidden from 90°–270°). Reverse scroll: matching call at the same point swaps back (use `onUpdate` progress check, idempotent).
  - **Blob tint:** `backgroundColor` tween on blob element apricot → cherry (1.5–4.0) → moss (6.5–9.0) — the one allowed non-transform tween (blurred element, cheap).
  - **Counter:** digit roller `yPercent 0 → -100 → -200` at 2.0 and 7.0, dur 1.2, expo.out.
  - **Progress segments:** seg1 full at start; seg2 `scaleX 0 → 1` from 1.5 → 4.0; seg3 from 6.5 → 9.0 (origin left).
  - **Stats:** values roll: outgoing `yPercent 0 → -100`, incoming `100 → 0`, stagger 0.06, at 2.4 / 7.4. Altitude numbers count from 0 via `textContent` snap on enter (1.0s, power2.out, `snap: { textContent: 50 }`).
  - **Route:** `[data-route="2"]` `drawSVG 0 → 100%` from 1.5 → 4.5 (power1.inOut); `[data-route="3"]` 6.5 → 9.5. Route head rides each segment with `motionPath` over the same span (`autoRotate: false`). Colombia pin pops at 4.5, Sumatra at 9.5: `scale 0 → 1, transformOrigin center`, 0.6 (timeline units), back.out(2). Ripple rings (outside the scrub, independent loop once pin is visible): `scale 1 → 3, opacity .6 → 0`, 1.8s, power1.out, repeat -1.
  - **Map parallax:** map layer `y 40 → -40` across the whole pin (ease none).
- **Mobile (<1024):** no pin. Sticky map strip; each chapter has its own ScrollTrigger (`start: 'top 70%', end: 'top 25%', scrub: 0.6`) drawing its route segment and moving the head; pin pops when segment completes. Bag per chapter: `rotationY -70 → 0, y 40 → 0, opacity 0 → 1`, 1.1s expo.out, trigger `top 80%`, once. Text lines fade-up `y 24 → 0`, stagger 0.08. Chips enter via Framer Motion `whileInView`.
- **Floating chips (both):** Framer Motion. Each chip idles with `animate={{ y: [0, -8, 0, 6, 0], rotate: [0, -2, 0, 2, 0] }}` `transition={{ duration: 5 + i*0.7, repeat: Infinity, ease: 'easeInOut' }}`.
- **Reduced:** no pin; chapters stacked as on mobile; routes fully drawn (static), pins visible, all text visible; bags static (each chapter shows its own bag, single-face); chips static.

### 5.5 Roast scale
- **Header reveal:** SplitText H2 lines (as 5.4), lead fade-up.
- **Slider ↔ bean (Framer Motion):** `level` is a `useMotionValue` (1–5, float) bound to the range input (`step="any"`; on `pointerup`/`change` it springs to nearest integer with `animate(level, Math.round(v), snappy)`; keyboard arrows step by 1). Derived:
  - Bean fill: `useTransform(level, [1,2,3,4,5], stopColors)` → `fill` on body; crease/sheen derived likewise.
  - Bean wobble: `rotate = useSpring(useTransform(useVelocity(level), [-20, 0, 20], [-18, 0, 18]), float)`; also bean `scale` 1 → 1.04 while dragging.
  - Track fill: `scaleX` of the filled part = `(level-1)/4` (origin left).
  - Readouts: drop temp interpolated and rounded `196 → 230`, development time interpolated (mm:ss), rendered via `useMotionValueEvent` into text with `tabular-nums`.
  - Stop name/descriptor: `AnimatePresence mode="popLayout"` keyed by rounded level: exit `y 0 → -24, opacity → 0` 0.25s; enter `y 24 → 0, opacity 0 → 1` 0.45s `--ease-out-expo`.
- **Flavour jar (Framer Motion physics):** 5 chips absolutely placed at seeded positions (deterministic per stop: a 3×2 slot grid with ±20px jitter from a seeded RNG — no hydration mismatch; render after mount). Each chip:
  - `drag`, `dragConstraints={jarRef}`, `dragElastic={0.6}`, `dragTransition={{ bounceStiffness: 300, bounceDamping: 14 }}`, `whileDrag={{ scale: 1.08, rotate: -4 }}`, `whileHover={{ scale: 1.05 }}`, cursor `grab`/`grabbing`.
  - Idle drift: `animate={{ x: [0, dx, 0], y: [0, dy, 0] }}` with dx/dy ∈ ±12px seeded, duration 4–7s, `repeat: Infinity`, `ease: 'easeInOut'`.
  - Repel: jar `onPointerMove` computes distance to each chip centre; within 120px, chip offset motion values (`useSpring`, `float` spring) push away by `(120 - d) * 0.4` px along the vector; returns to 0 when pointer leaves.
  - On stop change: `AnimatePresence` — exit `scale 1 → .6, opacity → 0, y → -20` (0.25s), enter from `y 60, scale .6, opacity 0` → `0, 1, 1` with `bouncy` spring, `delay: i * 0.05`.
- **Reduced:** chips static in a wrapped flex row (no drag, no drift); stop change cross-fades 150ms; bean colour changes instantly; no wobble.

### 5.6 Shop
- **Header:** SplitText lines; filter pills fade-up stagger 0.05.
- **Cards enter:** ScrollTrigger.batch on `[data-anim="product-card"]`, `start: 'top 85%'`: `y 80 → 0, opacity 0 → 1`, 1.0s expo.out, stagger 0.1, once. Inside each card the bag does `rotation -10 → -3, y 30 → 0` (1.2s expo.out, +0.1s).
- **Filter:** Framer Motion `LayoutGroup`; grid items `layout` + `AnimatePresence mode="popLayout"`: exit `opacity 0, scale .92` 0.25s; enter `opacity 0, scale .92 → 1, 1` with `snappy`; layout move `{ type:'spring', stiffness: 380, damping: 34 }`. Active pill indicator: shared `layoutId="filter-pill"` orange background.
- **Card hover (pointer: fine only):** card `y 0 → -6` + shadow (CSS 360ms expo); bag `rotate -3 → 2, scale 1 → 1.04, y → -8` (Framer `whileHover` on media, `snappy`); label shine: a 40%-wide white gradient bar in the media well `xPercent -150 → 250` 0.9s expo.out once per hover; media also tilts with pointer: `rotateX/rotateY` ±6° from pointer position (springs `float`), `perspective: 900px`.
- **Size toggle:** `SegmentedControl` thumb uses `layoutId` (per card unique) with `snappy`; price digits roll: old `y 0 → -100%`, new `100% → 0`, 0.35s expo.
- **Add to bag:** see 5.10.
- **Reduced:** cards visible; no tilt/shine; filter cross-fade 150ms; layout changes instant.

### 5.7 Brew guide
- **Tabs:** active pill indicator `layoutId="brew-tab"` (snappy). Panel switch `AnimatePresence mode="wait"`: out `opacity 1 → 0, y 0 → -16` 0.2s; in `opacity 0 → 1, y 16 → 0` 0.45s expo.out; spec cells stagger 0.05; steps stagger 0.07.
- **Device drawing:** on panel enter (and on first scroll into view, `top 70%`), device strokes `drawSVG 0 → 100%` 1.2s power2.inOut, stagger 0.08; liquid fill rises `scaleY 0 → 1` (origin bottom) 0.9s expo.out, delay 0.8.
- **Timer ring:** progress arc `drawSVG 0 → 100%` over 2.4s (power1.inOut) while the center number counts from `0:00` to the method time; loops every 6s while panel visible and in viewport (ScrollTrigger `toggleActions: 'play pause resume pause'`).
- **Reduced:** device and ring drawn static; time shown final; panel swap instant.

### 5.8 Subscription
- **Entry:** section background reveals with `clip-path: inset(8% 4% 8% 4% round 28px) → inset(0% 0% 0% 0% round 0px)`, scrub, `start: 'top bottom', end: 'top 30%'`. H2 SplitText chars `yPercent 110 → 0`, stagger 0.02, expo.out 1.0s at `top 60%`.
- **Bag fan:** bags `y 120 → 0, rotation 0 → (-14/0/12)`, stagger 0.1, 1.2s expo.out at `top 60%`; then idle float (each bag `y ±8`, 3–4s sine, offset).
- **Configurator:** segmented thumbs `layoutId` snappy; price/total numbers tween with Framer `animate()` 0.5s `--ease-out-expo` into tabular text; stepper buttons `whileTap={{ scale: .9 }}`; on bag count change the corresponding mini bag in the fan does a `bouncy` hop `y 0 → -14 → 0`.
- **CTA hover:** see 5.10 button.
- **Reduced:** no clip reveal, no hop; numbers update instantly.

### 5.9 Footer
- Giant wordmark: SplitText chars, `yPercent 100 → 0`, stagger 0.06, scrub (`start: 'top bottom', end: 'bottom bottom'`), mask lines. Kanji `鼓動` fades `opacity 0 → 1, y 40 → 0` at end.
- Thin ECG behind wordmark: `drawSVG 0 → 100%` scrub with the same trigger.
- Newsletter: success message replaces form with `AnimatePresence` (fade + `y 12 → 0`); check icon draws (`pathLength 0 → 1`, 0.5s).
- Reduced: static.

### 5.10 Micro-interactions & cart
- **Primary button (`Button variant="primary"`):** label is two stacked copies inside `overflow: hidden`; hover: copies `translateY 0 → -100%` (360ms `--ease-out-expo`); background layer (espresso on orange buttons, orange on espresso buttons) `scaleY 0 → 1` origin bottom, 360ms; press: `scale .97` (120ms). Focus-visible gets the same fill.
- **Magnetic** (pointer: fine only, primary CTAs in hero + subscription): button translates toward pointer up to 8px (Framer `useSpring` `float`), label up to 4px; resets on leave.
- **Text links:** underline scaleX as in 5.1; arrow `→` shifts `x 0 → 4px`.
- **Add to bag (`AddToBagButton`):** on click → state `adding` (220ms): label crossfades to a spinning BeanGlyph (`rotate 360`/0.6s); then `added`: button background tweens orange → espresso, check icon `pathLength 0 → 1` (0.35s) and text `Added`, `bouncy` scale `0.92 → 1`; reverts to idle after 1.6s.
  - **Fly-to-bag:** a 14px orange dot (portal, fixed) spawns at the button center, travels to the header cart badge along a quadratic arc (`motionPath` with control point 160px above the midpoint), 0.7s power2.in; `scale 1 → .5`. On arrival: cart badge `bouncy` scale `1 → 1.35 → 1`, number rolls (`y 100% → 0`), cart pill wobble `rotate 0 → -6 → 5 → 0` 0.5s.
  - Drawer does **not** auto-open on add (keeps users browsing); badge bump is the confirmation, plus a polite live-region message `Huila Sunday (250 g) added to your bag.`
- **Cart drawer (Framer Motion):** panel `x: '100%' → 0` with `drawer` tween (0.6s expo.out); exit `0 → '100%'` 0.45s `[0.65,0,0.35,1]`. Backdrop `opacity 0 → 1` 0.4s. Contents: header, meter, items stagger `x 24 → 0, opacity 0 → 1`, 0.05 stagger, delay 0.15. Line items `layout` + `AnimatePresence`: removing an item → `opacity → 0, x → 40` 0.25s then height collapses (`layout` spring stiffness 380 damping 34). Qty stepper number rolls (direction-aware `y ±100%`). Shipping meter fill `scaleX` springs to new ratio (`snappy`); on unlock the label crossfades and a 6-dot burst (small orange circles, `scale 0→1→0`, radial `x/y` 18px) plays once. Mobile: drawer full width, also swipe-to-close (`drag="x"`, `dragConstraints={{ left: 0, right: 0 }}`, close if `offset.x > 120` or `velocity.x > 500`).
- **Toast:** bottom-center, `y 24 → 0, opacity 0 → 1` `snappy`; auto-dismiss 3.2s.
- **Reduced (all of 5.10):** no fly-to-bag dot, no wobble/magnet/roll; drawer opacity-only 200ms (`x` fixed at 0); button state changes are instant colour/label swaps.

---

## 6. Component inventory & file structure

### 6.1 Components (name — props)

Layout
- `SmoothScroll` — `{ children }` (client; provides `useLenis()` context: `{ lenis | null, stop(), start(), scrollTo(target) }`)
- `Header` — `{ nav: NavItem[] }`
- `MobileMenu` — `{ open: boolean; onClose(): void; nav: NavItem[] }`
- `NavLink` — `{ href: string; label: string; onClick?() }`
- `Footer` — `{ content: FooterContent }`
- `GrainOverlay` — `{}`
- `SkipLink` — `{ targetId: string }`

Sections (each `section` has `id`, `data-theme`, `aria-labelledby` its H2)
- `Hero` — `{ content: HeroContent }`
- `MarqueeBands` — `{ bandA: string[]; bandB: string[] }`
- `Origins` — `{ intro: SectionIntro; chapters: OriginChapter[] }`
- `RoastScale` — `{ intro: SectionIntro; stops: RoastStop[] }`
- `ProductGrid` — `{ intro: SectionIntro; products: Product[]; filters: Filter[] }`
- `BrewGuide` — `{ intro: SectionIntro; methods: BrewMethod[]; footnote: string }`
- `Subscription` — `{ content: SubscriptionContent }`

Visuals
- `Media` — `{ kind: 'svg' | 'image'; src?: string; alt: string; width?; height?; className?; children? }`
- `CoffeeBag` — `{ product: ProductId; size?: number; face?: 'single' | 'dual'; frontProduct?: ProductId; backProduct?: ProductId; title?: string; className? }`
- `Steam` — `{ className? }`
- `EcgLine` — `{ variant: 'hero' | 'thin' | 'label'; className? }`
- `OriginMap` — `{ origins: OriginPoint[]; hq: OriginPoint; className? }`
- `RoastBean` — `{ level: MotionValue<number> | number; className? }`
- `BrewDevice` — `{ method: 'pourover' | 'aeropress' | 'frenchpress' | 'espresso'; className? }`
- `TimerRing` — `{ seconds: number; label: string }`
- `RotatingBadge` — `{ text: string }`
- `BeanGlyph` — `{ className?; title? }`

UI
- `Button` — `{ variant: 'primary' | 'dark' | 'ghost' | 'link'; size?: 'sm' | 'md' | 'lg'; href?: string; magnetic?: boolean; icon?: ReactNode; children; ...button/anchor props }`
- `AddToBagButton` — `{ productId: ProductId; size: Size; onAdd(): void }`
- `CartButton` — `{ count: number; onOpen(): void }`
- `CartDrawer` — `{}` (reads cart context)
- `CartLineItem` — `{ item: CartItem; onQty(n: number): void; onRemove(): void }`
- `ShippingMeter` — `{ subtotal: number; threshold: number }`
- `QtyStepper` — `{ value: number; min?: number; max?: number; onChange(n): void; label: string }`
- `SegmentedControl<T>` — `{ options: { value: T; label: string }[]; value: T; onChange(v: T): void; label: string; layoutId: string }`
- `FilterPills` — `{ filters: Filter[]; active: FilterId; onChange(id): void }`
- `ProductCard` — `{ product: Product }`
- `RoastMeter` — `{ level: 1|2|3|4|5 }`
- `Badge` — `{ children; tone?: 'orange' | 'espresso' }`
- `FlavorChip` — `{ label: string; tone?: 'cream' | 'orange' | 'espresso'; draggable?: boolean }`
- `FlavorJar` — `{ chips: string[]; stopKey: number }`
- `RoastSlider` — `{ level: MotionValue<number>; stops: RoastStop[] }`
- `Tabs`, `TabList`, `Tab`, `TabPanel` — `{ value; onValueChange }` / `{ value }` (roving tabindex, arrow keys)
- `SpecGrid` — `{ specs: { label: string; value: string }[] }`
- `StepList` — `{ steps: string[] }`
- `StatList` — `{ stats: { label: string; value: string }[]; align?: 'left' | 'right' }`
- `ChapterCounter` — `{ current: number; total: number }`
- `ProgressSegments` — `{ count: number }`
- `NewsletterForm` — `{}`
- `Toast` — `{ message: string; open: boolean; onClose(): void }`
- `Marquee` — `{ items: string[]; direction?: 1 | -1; speed?: number; outline?: boolean; className? }`

### 6.2 File structure

```
src/
  app/
    layout.tsx            # fonts (next/font), <SmoothScroll>, <CartProvider>, <GrainOverlay>, Header, CartDrawer
    page.tsx              # section order
    globals.css           # @import "tailwindcss"; @theme tokens (colors, fonts, radii, eases, durations); base, focus, utilities
    icon.svg
    opengraph-image.tsx
  content/
    site.ts               # meta, nav, header, hero copy
    origins.ts            # intro + 3 chapters (copy, stats, chips, coords, tint, productId)
    roast.ts              # 5 stops (name, descriptor, temp, dev, chips, colors, matches)
    products.ts           # 6 products (+ ProductId union, label colours)
    brew.ts               # 4 methods
    subscription.ts
    footer.ts
    marquee.ts
    media.ts              # swappable media slots
    types.ts
  components/
    layout/   Header.tsx MobileMenu.tsx NavLink.tsx Footer.tsx SmoothScroll.tsx GrainOverlay.tsx SkipLink.tsx
    sections/ Hero.tsx MarqueeBands.tsx Origins.tsx OriginChapter.tsx RoastScale.tsx ProductGrid.tsx BrewGuide.tsx Subscription.tsx
    visuals/  Media.tsx CoffeeBag.tsx Steam.tsx EcgLine.tsx OriginMap.tsx RoastBean.tsx BrewDevice.tsx TimerRing.tsx RotatingBadge.tsx BeanGlyph.tsx
    ui/       Button.tsx AddToBagButton.tsx CartButton.tsx CartDrawer.tsx CartLineItem.tsx ShippingMeter.tsx QtyStepper.tsx
              SegmentedControl.tsx FilterPills.tsx ProductCard.tsx RoastMeter.tsx Badge.tsx FlavorChip.tsx FlavorJar.tsx
              RoastSlider.tsx Tabs.tsx SpecGrid.tsx StepList.tsx StatList.tsx ChapterCounter.tsx ProgressSegments.tsx
              NewsletterForm.tsx Toast.tsx Marquee.tsx
  lib/
    cart-context.tsx      # useReducer cart: add/remove/setQty/open/close; derived count/subtotal; persisted to localStorage (try/catch)
    format.ts             # formatPrice (Intl USD), formatTime
    map-geo.ts            # polygons, project(), pointInPolygon(), dot grid generator
    seeded-random.ts
    color.ts              # lerpColor for roast bean
  animations/
    gsap.ts               # registerPlugin(ScrollTrigger, SplitText, MotionPathPlugin, DrawSVGPlugin); defaults
    springs.ts            # snappy, bouncy, float, drawer
    useHeroIntro.ts
    useHeaderAutoHide.ts
    useHeaderTheme.ts
    useMarquee.ts
    useOriginsStory.ts
    useSplitReveal.ts     # generic H2 line reveal
    useProductReveal.ts
    useBrewDraw.ts
    useSubscriptionReveal.ts
    useFooterWordmark.ts
    useFlyToCart.ts
    useMagnetic.ts
```

### 6.3 Animation hooks (data attributes the code agent must leave)

`data-anim` values: `hero-glow`, `hero-eyebrow`, `hero-title`, `hero-period`, `hero-bag`, `hero-lead`, `hero-cta`, `hero-stats`, `hero-badge`, `ecg-path`, `ecg-glow`, `ecg-dot`, `steam-path`, `marquee-track` (+ `data-direction`), `origins-intro`, `origins-pin`, `origin-chapter` (+ `data-index`), `chapter-line`, `chapter-chip`, `bag-rotor`, `bag-face-front`, `bag-face-back`, `chapter-blob`, `chapter-counter`, `progress-seg`, `stat-value`, `route` (+ `data-route="1|2|3"`), `route-head`, `map-pin` (+ `data-pin="ethiopia|colombia|sumatra"`), `map-ripple`, `map-layer`, `split-heading`, `fade-up`, `product-card`, `card-bag`, `brew-device-stroke`, `brew-liquid`, `timer-arc`, `subscribe-bg`, `subscribe-bag`, `footer-wordmark`, `footer-ecg`, `cart-target` (header badge). Sections carry `data-theme`.

---

## 7. Accessibility

### 7.1 Contrast (WCAG 2.1, computed)

| Foreground / Background | Ratio | Verdict / use |
|---|---|---|
| Espresso `#22130B` / Cream `#F4EBDC` | 15.23 | AAA — body on light |
| Espresso / Cream-light `#FBF6EE` | 16.74 | AAA — cards, drawer |
| Cream / Espresso | 15.23 | AAA — text on dark |
| Mute `#6B5646` / Cream | 5.83 | AA — secondary text on cream |
| Mute / Cream-light | 6.41 | AA |
| Mute-dark `#BFA88F` / Espresso | 7.90 | AAA — secondary on dark |
| Mute-dark / Espresso-soft `#3A2418` | 6.37 | AA |
| Crema `#E6C79C` / Espresso | 11.16 | AAA |
| Espresso / Crema | 11.16 | AAA — roast section text |
| Espresso-soft / Crema | 9.00 | AAA — roast secondary text (Mute on crema = 4.27 ✗, never use) |
| Espresso / Orange `#FF5B1A` | 5.80 | AA — button labels, subscribe section text |
| Orange / Espresso | 5.80 | AA — eyebrows, step numerals on dark |
| Orange / Espresso-soft | 4.68 | AA (normal text) |
| Ember `#A8380B` / Cream | 5.49 | AA — orange-ish text on light |
| Ember / Cream-light | 6.03 | AA |
| Orange / Cream | 2.63 | ✗ text — **orange is never text on cream**; allowed only as fills with espresso text, the 2.5px route line (decorative, map has text alternative), and dots |
| Cream / Orange | 2.63 | ✗ — never cream text on orange |
| Espresso / Apricot `#F4A949` | 9.11 | AAA — label |
| Cream / Cherry `#B8323A` | 5.00 | AA — label |
| Cream / Moss `#4E6A38` | 5.16 | AA — label |
| Cream / Berry `#6C3A5C` | 7.41 | AAA — label |
| Espresso / Dusk `#9DB8C9` | 8.69 | AAA — label |
| Cream / Roast `#6E4128` | 7.25 | AAA |

Non-text: focus ring espresso on light (15:1) / cream on dark (15:1) / espresso on orange (5.8:1). Slider track border espresso 14% + thumb espresso with cream ring satisfies 3:1 against crema (thumb 11:1). Card borders are decorative; interactive boundaries (inputs, segmented controls, stepper) use `1.5px solid currentColor` at ≥ 3:1.

### 7.2 Focus
- Global `:focus-visible { outline: 2.5px solid var(--focus-color); outline-offset: 3px; border-radius: inherit; }` where `--focus-color` = espresso on light/crema/orange themes and cream on dark themes (set per `[data-theme]`). Never remove outlines; `:focus:not(:focus-visible)` gets none.
- Skip link `Skip to content` → `#main`, visible on focus (top-left pill, espresso/cream).
- Cart drawer and mobile menu: `role="dialog"`, `aria-modal="true"`, `aria-labelledby` title; focus moves to the close button on open, Tab trapped inside, `Esc` closes, focus returns to the trigger (`CartButton` / `Menu`). Body scroll + Lenis stopped. Background gets `inert`.
- Pinned Origins: chapters are an `<ol>`, all text in the DOM, never `aria-hidden`. Inactive chapters are hidden only with GSAP opacity (not `display:none`/`visibility`), so screen readers can read every chapter in order; keyboard users advance through the snaps with Space/PageDown. Chapter text contains no focusable elements, so hidden-but-focusable states cannot occur.

### 7.3 Semantics
- Landmarks: `<header>`, `<nav aria-label="Primary">`, `<main id="main">`, `<section aria-labelledby>` per section, `<footer>`. One `<h1>` (hero); each section one `<h2>`; chapters/cards use `<h3>`.
- Hero H1 text must remain a single accessible string after SplitText (SplitText adds `aria-label` on the parent and `aria-hidden` on chars — verify; otherwise set it manually).
- Decorative SVGs (`Steam`, `EcgLine`, grain, blobs, bag fan, bean separators, kanji) → `aria-hidden="true"`, `focusable="false"`. Meaningful SVGs (`CoffeeBag` in product cards, `OriginMap`, `RoastBean`) → `role="img"` + `<title>` (e.g. "Huila Sunday coffee bag with cherry-red label").
- Marquee: duplicated content `aria-hidden`; the band is decorative but its first copy stays readable text.
- Roast slider: native `<input type="range" min="1" max="5" step="1">` (pointer drag uses continuous motion value but committed value is integer), visible label `Roast level`, `aria-valuetext="Medium — Round & chocolatey"`. Arrow keys step; Home/End jump. Flavour chips are `<li>` in a `<ul aria-label="Tasting notes for Medium roast">`; dragging is pointer-only enhancement, chips are not focusable controls.
- Product cards: `<article>`; size control is a `radiogroup` (`SegmentedControl` renders `role="radiogroup"` with `role="radio"` buttons, arrow-key navigation); `Add to bag` button has `aria-label="Add Huila Sunday, 250 g, to bag"`. Roast meter has sr-only text.
- Filter pills: `role="group" aria-label="Filter coffees"` with `aria-pressed` buttons. Result count announced in a polite live region (`Showing 4 coffees`).
- Brew guide: WAI-ARIA tabs pattern (`tablist`/`tab`/`tabpanel`, roving tabindex, arrows + Home/End, automatic activation).
- Cart: live region `aria-live="polite"` announces adds/removes; qty stepper buttons labelled; badge has sr text `Bag, 2 items`.
- Newsletter: visible `<label>`, `type="email"`, `autocomplete="email"`, validate on blur, error tied via `aria-describedby`, clears on input.
- Touch targets ≥ 44×44 px everywhere (chips in jar excluded — not controls).
- Motion: every animation listed in §5 has a reduced-motion fallback; no autoplaying motion lasts > 5s without a pause path except the marquee/badge/steam loops, which are disabled under `prefers-reduced-motion: reduce`. Nothing flashes more than 3×/s (heartbeat pulse ≈ 0.4 Hz).
- No layout shift: fonts via `next/font` with `adjustFontFallback`; all SVGs have fixed `viewBox` + explicit aspect containers; pinned section height reserved by ScrollTrigger `pinSpacing`.

---

## Implementation notes (code agent)

Static build complete: every section, visual, copy item and interaction above is implemented with no JS motion. All content is visible without animation. `npm run lint` and `npm run build` pass (Next 16.4.6, Turbopack, `cacheComponents` on, route `/` prerendered static).

### Animation hooks left (selector → intended animation, §5)
- `[data-anim="header"]` (has `data-header-theme`) → auto-hide `yPercent`. A simple scroll observer in `Header.tsx` already sets `data-header-theme`; replace it with ScrollTrigger if you like.
- `.link-u` (nav and text links) → underline grow is already in CSS. `[data-magnetic]` on the hero and subscription CTAs → `useMagnetic`. `.btn-label` (two stacked copies) and `.btn-fill` → button hover is already in CSS.
- Hero: `hero-glow`, `hero-eyebrow`, `hero-title` (H1 has `aria-label`; lines are `.split-line`, `aria-hidden`), `hero-period`, `hero-bag` (CSS `-rotate-[4deg]` is the final state), `hero-lead`, `hero-cta`, `hero-stats`, `hero-scroll-cue`, `hero-badge` (spin target: inner `[data-anim="badge-text"]`), `ecg-path`, `ecg-glow`, `ecg-dot` (circle parked at `opacity 0`), `steam-path` ×3.
- Marquee: `[data-anim="marquee-track"]` with `data-direction` (A = 1, B = -1) and `data-speed` (38 / 46). Content is ×2 and the second `<p>` is `aria-hidden`. `[data-anim="marquee-bean"]` → bean spin.
- Origins: `origins-intro`, `[data-anim="origins-pin"].origins-pin` → **add class `is-pinned` (desktop, no reduced motion) before pinning.** All pinned-layout CSS lives in `globals.css`: topbar, shared stage, chapters stacked absolutely, map moved to the bottom with a mask. Chapters 2–3 get `opacity:0` only under `.is-pinned`. Other hooks: `origin-chapter` (+`data-index`), `chapter-line` (kicker/title/body), `chapter-chip`, `chapter-counter` (roller holds 01/02/03 stacked), `progress-seg` (+`data-index`), `stat-value`, `chapter-blob` (backgroundColor tween), `origins-bag` → `bag-rotor` / `bag-face-front` / `bag-face-back`, `map-layer`, `route` (+`data-route` 1–3), `route-head` (parked, opacity 0), `map-pin` (+`data-pin`; `transform-origin` already set), `map-ripple` (opacity 0). To swap the front label at about 270°, dispatch `new CustomEvent('kodo:origins-front', { detail: 'gayo-night-shift' })` on the pin element (and `'yirga-bloom'` when scrolling back). Per-chapter bags (`chapter-bag`, used on mobile and unpinned) and `chapter-blob-static` serve the mobile reveal.
- Roast: `roast-bean` (wobble/scale group), `roast-bean-body`, `roast-bean-crease`, `roast-bean-sheen`, `roast-fill` (scaleX), `roast-thumb`, `roast-stop-label`, `flavor-jar` (`forwardRef`, the drag constraint), `jar-chip` (+`data-slot`; positions come from CSS vars `--x/--y/--xm/--ym/--jx/--jy/--rot`), `readout-temp`, `readout-dev`, `roast-match`. The slider is a native range (step 1) with an opacity-0 input over the drawn track. Switching to `step="any"` plus a MotionValue keeps the same DOM. `RoastBean` currently takes a `number` `level`.
- Shop: `product-grid`, `product-item` (layout/AnimatePresence wrapper), `product-card`, `card-media` (tilt), `card-bag` (CSS hover is a placeholder), `card-shine` (opacity 0), `filter-pill`, `segment-thumb` (layoutId stand-in; the radiogroup has `data-layout-id`), `price-value`, `add-to-bag` (with `data-state` idle | adding | added), `add-check`, `add-spinner`.
- Brew: `brew-panel` (inactive panels use `hidden`), `brew-tab-indicator`, `brew-device-stroke`, `brew-liquid` (group, scaleY from the bottom), `timer-arc` (+`data-seconds`; dasharray is set, offset 0 = drawn), `timer-value`, `spec-cell`, `brew-step`.
- Subscribe: `subscribe-bg`, `subscribe-bag` (+`data-index`; rotation via CSS `rotate`), `subscribe-card` (+`data-bags`), `sub-price`, `sub-total`, `perk`, `qty-value`.
- Footer: `footer-wordmark` (`.split-line` inside), `footer-kanji`, `footer-ecg`, `newsletter`, `newsletter-success`.
- Cart: `cart-button` (wobble), `cart-target` (fly-to-bag destination), `cart-count`, `cart-root`, `cart-backdrop`, `cart-panel`, `cart-item`, `shipping-fill` (scaleX), `toast`, `mobile-menu`, `mobile-menu-link`. Cart context exposes `addTick` (increments on every add) and `isOpen` for Lenis stop/start. Dialogs are conditionally rendered; swap them for `AnimatePresence`. Generic hooks: `split-heading` (section H2s, `.split-line` per line), `fade-up` (eyebrows and leads).

### Deviations / decisions
- **Origins on desktop without JS** renders unpinned: chapters stacked in a 5/4/3 grid with a sticky map strip (220px). Pinned layout only appears with `.is-pinned`, so content stays correct when animation is off or motion is reduced. Chapter text in pinned mode is top-aligned (6vh offset) so it doesn't sit on the map.
- **Hero ECG:** with the spec placement both heartbeat complexes were hidden behind the 560px bag. The hero variant now uses `viewBox="200 0 1440 160"`, with the path's flat tail extended to `H1640`. The complexes now sit in the gap between "a pulse." and the bag. Mobile uses fixed sizing (1170×130, `translate(-642px)`) instead of `xMidYMid slice` so the line stays centred on the bag.
- The top seal rect starts at y=46 (not 40) so the crimp teeth actually read as serrated.
- Timer ring centre time is 32–52px (not display-m) so it fits under the device inside the 380px ring.
- RotatingBadge has an espresso disc behind the text so it stays legible over the bag.
- Subscription: `ROAST PROFILE` starts unselected. Submitting without one shows an inline error (`aria-invalid` + `aria-describedby`, focus moves to the group). A successful submit shows "Nice pick. This is a portfolio demo — no beans were harmed." Rhythm defaults to 2 weeks and bags to 2.
- The header gets a solid theme-coloured background once `scrollY > 8` (transparent over the hero top) so links stay readable over content.
- `Lenis` / `SmoothScroll` and `src/animations/*` are not created; that is the animation agent's job. `html { scroll-padding-top: var(--header-h) }` handles native anchor offsets for now.
- Media slots are in `src/content/media.ts`. `Media` renders `next/image` when a slot is set to `kind: 'image'`.

---

## Implementation notes (animation agent)

All of §5 is implemented. `npm run lint` and `npm run build` pass, and `/` is still prerendered static. Verified with Playwright on the prod server at 1440×900 and 390×844, with and without `reducedMotion: 'reduce'`: no console errors, no horizontal overflow, and every heading, card, chip and step ends visible.

### Architecture
- `src/animations/gsap.ts` registers `useGSAP, ScrollTrigger, SplitText, MotionPathPlugin, DrawSVGPlugin` once, and exports `MQ` (desktop / mobile / reduce conditions from §5), `fontsReady()` (fonts or 600–800ms timeout), `padMasks()` (pads SplitText masks so tight display line-heights don't clip glyphs) and pointer/motion helpers. Always import gsap from here.
- Every hook runs `useGSAP` scoped to a section ref, with `gsap.matchMedia(MQ)`. Reduced motion returns early, so the DOM stays static. Async work (after fonts load) goes through `ctx.add()` with a `dead` guard, so reverts are clean.
- `springs.ts`: `snappy`, `bouncy`, `float`, `drawer`, `layoutSpring`, and the expo / in-out eases.
- Hooks: `useHeroIntro`, `useHeaderAutoHide`, `useMarquee`, `useOriginsStory`, `useSplitReveal` (mounted page-wide by `PageMotion` in `page.tsx`), `useProductReveal` (+ `revealAllCards`), `useBrewDraw`, `useSubscriptionReveal`, `useFooterWordmark`, `useMagnetic`, `flyToCart` (`useFlyToCart.ts`), `usePointerFine`, and `useReducedMotionSafe`. The last one is false during SSR and hydration; use it wherever reduced motion changes the DOM tree, which today means FlavorJar.
- `components/layout/SmoothScroll.tsx` (in `layout.tsx`): sets up Lenis (§5.0 options, `autoRaf:false`) driven by `gsap.ticker`, with `lagSmoothing(0)` and `lenis.on('scroll', ScrollTrigger.update)`. It is not created with reduced motion. It stops and starts by watching `html.is-locked` (set by `useFocusTrap`), so the drawer and menu need no extra wiring. It routes every `a[href^="#"]` click through `scrollToTarget()` (`lenis-store.ts`), and calls `ScrollTrigger.refresh()` on `document.fonts.ready` and on `load`. Lenis 1.3 applies `scroll-padding-top: var(--header-h)` itself, so no manual offset is passed. Dialog panels carry `data-lenis-prevent`.

### No-JS / fail-safe gating
- An inline head script (`ANIM_GATE` in `layout.tsx`) adds `html.kodo-anim` only when JS runs and motion is allowed. CSS in `globals.css` uses it to hide just the hero's pre-intro elements, so there is no flash before hydration. The hero intro removes the class. A 3.5s fail-safe also removes it if `window.__kodoAnim` never gets set. `<html>` has `suppressHydrationWarning` for that class.
- Everything below the fold is hidden only by `gsap.set` inside matchMedia contexts. Without JS, or with reduced motion, nothing is ever hidden.
- Framer presence lists use `initial={false}`, so SSR HTML is the final state.

### Notable decisions / deviations
- **CSS `rotate` / `translate` vs GSAP:** GSAP folds the CSS individual-transform properties into its own transform, so GSAP rotations are written as absolute values. The hero bag goes −12° → −4°, card bags −10° → −3°, and the fan bags 0 → −14/0/12.
- **Hero:** layers were added to avoid tween conflicts. `hero-glow` gets intro + scroll scale, its child `hero-glow-core` gets the heartbeat scale. `hero-bag` gets the intro, then the scroll parallax; the new child `hero-bag-float` gets the float + lub-dub. The scroll scrubs are created when the intro completes. The lub-dub is timed to the R-wave peaks measured from the ECG path (`getPointAtLength`), not hard-coded at 0.64 / 0.70. The H1 SplitText is reverted after the intro.
- **Origins (desktop):** `.is-pinned` is added after fonts load and before the pin is created. The pin uses `refreshPriority: 1` because it is created asynchronously. Chapter text is split into masked lines (`aria:auto`). Stat labels are identical across chapters, so chapters 2–3 hide their duplicate `dt`s and hairlines and only the values roll. Altitude ranges count up from 0, snapped to 50. The front label swap is an idempotent `onUpdate` check at timeline time 6.6 that dispatches `kodo:origins-front`; it reverses correctly (verified). Map parallax moves the map strip's inner container, because the strip itself owns `translateX(-50%)`. The route traveller rides route 1 on the pre-pin scrub, then routes 2–3. The counter roller steps by −33.33% (three stacked digits).
- **Origins snapping with Lenis:** ScrollTrigger's built-in `snap` tweens the window and fights Lenis's smoothing; chapters got stuck or snapped back. When Lenis is present, the pin's `onUpdate` instead waits until scrolling settles (160ms idle), then calls `lenis.scrollTo` for the next label in the scroll direction (0 / 0.5 / 1, power3.inOut, 0.3–0.8s). Native `labelsDirectional` snap remains the fallback when there is no Lenis. `anticipatePin` was removed: under Lenis it offset the pinned stage by several hundred px for a frame. Verified with one wheel gesture per chapter: ch1 → ch2 → ch3, label swaps to Gayo Night Shift, and reverses back to Yirga Bloom.
- **Origins (mobile):** chip entry uses GSAP fade-up instead of Framer `whileInView`, so SSR HTML never ships with chips hidden. The Framer float loop wraps each chip (`FloatingChip`).
- **Roast scale:** the level is a `MotionValue`. The native range uses `step="any"` and is uncontrolled: it springs to the nearest stop on release, and arrows / Home / End / PageUp / PageDown step one stop. The thumb uses `translateX(calc(var(--t) * (100cqw - 44px)))`, with `--t` a motion value and the track a size container. Readouts render `MotionValue` text directly. Flavour-jar drag and repel only run on fine pointers; on touch the chips are not draggable, so they don't block scrolling.
- **Shop:** after a filter change, cards still waiting for their reveal are shown and `ScrollTrigger.refresh()` runs after the layout spring. The card reveal clears `transform` so the CSS hover lift keeps working.
- **Fly-to-bag:** the dot is a body-appended fixed element. It re-reads the badge position every frame and first dispatches `kodo:header-show`, so the auto-hidden header slides back in. The badge number holds its old value until the dot lands (`kodo:fly-start` / `kodo:cart-arrive`).
- **Magnetic CTAs:** use the CSS custom properties `--mx/--my` mapped to `translate`, so the CSS `:active` scale on `transform` still works. GSAP tweens replace Framer springs here.
- **Brew:** the panel swap is `AnimatePresence mode="wait"` around the active `TabPanel` (`forceVisible` keeps the exiting panel visible). Only the active panel is mounted, as in Radix. The timer loop plays only while the panel is in view. `TimerRing` now keeps a static sr-only label next to an `aria-hidden` counting span.
- **Subscription:** the section's own orange background is made transparent (`.subscribe-clip`) during the clip-path reveal, otherwise the reveal would be invisible.
- **Footer:** wordmark masks get inline padding too, so the negative tracking doesn't clip the last glyph.
- **Header:** the existing theme observer is kept (it works with Lenis). Auto-hide never triggers while a dialog is open, while the header has focus, or within 1.5s of an add-to-bag.

### Mobile performance pass
Measured on the prod build with Playwright (Pixel 7 / iPhone 13, CPU ×4, CDP touch flicks through the whole page, rAF frame log + long-task observer). Pixel 7 before → after: avg frame 37.2 → 22.5ms, frames over 33ms 520 → 121, long tasks 45 (2.8s) → 3 (0.25s).
- **Endless loops pause off screen** (`playWhileVisible` in `gsap.ts`): hero bag float / heartbeat / steam / badge, marquee tracks + beans, map ripples, subscription bag float. They used to mutate styles and SVG attributes every frame wherever the user was, so every frame ran style + layout + paint (about 900ms of main-thread work per second at CPU ×4, even while reading the shop). The marquee velocity coupling also skips its tweens while the bands are off screen.
- **Header theme uses an IntersectionObserver** (a 1px probe line 40px from the top) instead of reading every section's `getBoundingClientRect` on each scroll frame. Those reads forced layouts and were the top script cost.
- **Lenis is skipped on touch devices** (`(hover: none) and (pointer: coarse)`). With `syncTouch: false` it never smoothed touch. It only added non-passive touch listeners. Anchors use a native smooth scroll there, and `html.is-locked` still locks the page.
- **The grain overlay has no `mix-blend-mode` on touch devices** (plain alpha 0.04).
- **Footer wordmark scrub on phones** now runs `top bottom` → `max` with `scrub: 1`. The old range was about 100px, so the chars popped in during a single flick.
- **`useReducedMotionSafe` replaces Framer's `useReducedMotion`** in components. With reduced motion, the client's first render differed from the SSR HTML, which caused a hydration attribute mismatch in dev.
