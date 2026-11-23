# Kōdo Coffee Roasters — coffee with a pulse

A one-page marketing site for a fictional small-batch roastery in Portland. *Kōdo* (鼓動) is Japanese for “heartbeat”, so the whole site runs on one: an ECG line traces the hero, the bag beats in time with it, and a scroll-driven story follows the beans from the roastery to three farms. It is warm, type-led and tactile. Espresso, cream and crema surfaces carry one loud orange accent.

Every visual is generated: the coffee bags, beans, brewers, map and textures are hand-built SVG and CSS. The site loads no remote images.

> Portfolio concept. All names, brands, farms and copy are fictional.

![Kōdo hero, desktop](screenshots/desktop.png)

<p align="center">
  <img src="screenshots/mobile.png" alt="Kōdo hero on a 390px phone" width="320">
</p>

The full desktop page is in [`screenshots/full-desktop.png`](screenshots/full-desktop.png), captured with reduced motion so every section shows its final state.

---

## Motion highlights

- **Heartbeat hero intro (GSAP timeline):** the eyebrow, headline lines (SplitText masks), lead and CTAs reveal in sequence, then the ECG draws across with DrawSVG. The bag drops in and pulses lub-dub, timed to the R-wave peaks measured from the path with `getPointAtLength`. Steam curls rise, the badge spins, and the glow breathes behind everything.
- **Marquee bands:** two crossing, counter-rotating bands of brand promises and tasting notes. They loop seamlessly and react to scroll velocity.
- **Origins, a pinned story (desktop):** one scrubbed master timeline over a +300% pin. The bag turns in 3D and swaps labels while hidden. Chapter copy rolls line by line, the chapter counter and progress bar step on, stats roll and the altitude counts up, the blob tint shifts, and map routes draw from Portland to Ethiopia, Colombia and Sumatra with a traveller riding the path. Snapping is directional and runs through Lenis, so it never fights the smooth scroll. On mobile the same story becomes stacked chapters under a sticky map strip.
- **Roast scale:** a native range input drives a Framer Motion `MotionValue`. The bean darkens and its crease and sheen morph, while temperature and development readouts update live. On release the slider springs to the nearest of five stops. Flavour chips float in a jar and can be dragged with a fine pointer.
- **Shop:** cards reveal on scroll. Filtering animates the layout. The size control slides its pill thumb and the price rolls. **Add to bag** sends a dot flying into the header badge, which wobbles and counts up when the dot lands.
- **Brew guide:** an animated tab indicator and cross-fading panels. Each brewer's line drawing draws itself, the liquid fills, and a timer ring plays through the brew while the panel is in view.
- **Subscription:** a clip-path reveal, a fanned stack of bags, and live price and total updates.
- **Footer:** the giant wordmark rises letter by letter over a faint ECG.
- **Micro-interactions:** magnetic CTAs, two-layer button label rolls, underline grows, and a header that auto-hides and follows each section's theme.

## Stack

| | |
|---|---|
| Framework | **Next.js 16** (App Router, Turbopack, statically prerendered) |
| Language | **TypeScript** (strict) |
| Styling | **Tailwind CSS 4** (`@theme` design tokens in `globals.css`) |
| Scroll & timelines | **GSAP 3.15** with ScrollTrigger, SplitText, DrawSVG and MotionPath (`@gsap/react` `useGSAP`) |
| Component motion | **Motion** (Framer Motion) for presence, layout and springs |
| Smooth scroll | **Lenis**, driven by the GSAP ticker |
| Fonts | `next/font/google`: Bricolage Grotesque, Instrument Sans, JetBrains Mono, Zen Kaku Gothic New |

## Project structure

```
src/
├─ app/                 layout (fonts, metadata, no-JS animation gate), page, globals.css (tokens + layout CSS), OG image, icon
├─ animations/          GSAP + Motion hooks: useHeroIntro, useOriginsStory, useMarquee, useSplitReveal,
│                       useProductReveal, useBrewDraw, useSubscriptionReveal, useFooterWordmark,
│                       useHeaderAutoHide, useMagnetic, useFlyToCart, springs, gsap.ts (plugin registration, matchMedia)
├─ components/
│  ├─ layout/           Header, MobileMenu, Footer, SmoothScroll (Lenis provider), SkipLink, GrainOverlay
│  ├─ sections/         Hero, MarqueeBands, Origins, OriginChapter, RoastScale, ProductGrid, BrewGuide, Subscription
│  ├─ ui/               Button, CartDrawer, QtyStepper, SegmentedControl, RoastSlider, FlavorJar, Tabs, Toast, …
│  └─ visuals/          CoffeeBag, EcgLine, Steam, OriginMap, RoastBean, BrewDevice, TimerRing, Media, …
├─ content/             typed copy and data: site, products, origins, roast, brew, subscription, footer, media
└─ lib/                 cart context, focus trap, map projection, colour and format helpers
```

## Getting started

Requires Node 22 and npm.

```bash
npm install
npm run dev        # http://localhost:3000
npm run lint
npm run build && npm start
```

## Swapping in real media

All visual slots are listed in **`src/content/media.ts`**. Each slot renders through the `Media` component (`src/components/visuals/Media.tsx`), which shows the generated SVG by default. To use a photo instead:

1. Put the file in `public/` (for example `public/media/hero-bag.jpg`).
2. Change the slot:

   ```ts
   hero: {
     bag: { kind: "image", src: "/media/hero-bag.jpg", alt: "Kōdo Heartbeat Espresso bag", width: 800, height: 1120 },
   },
   ```

3. That's it. `Media` renders `next/image` in the same box, so the animation hooks still target the same wrappers. Leave out `width` and `height` and the image fills its container instead.

Slots: `hero.bag`, `origins.map`, `roast.bean`, and one `products[id]` per coffee. Copy, prices and product data are in the other files in `src/content/`.

## Accessibility & reduced motion

- **Content-first, no-JS safe.** The server HTML is the final state. Elements below the fold are hidden only by `gsap.set` inside `gsap.matchMedia` contexts. The hero's pre-intro state is hidden by a class that an inline script adds only when JS runs and motion is allowed, and a fail-safe removes it after 3.5s. With JavaScript disabled, every section renders in full.
- **`prefers-reduced-motion: reduce`.** Lenis is not created, so scrolling is native. GSAP contexts return early, so nothing is pinned, split or hidden: Origins renders as stacked chapters. Framer components switch to instant or opacity-only transitions.
- **Keyboard.** A skip link comes first. Every control has a visible `:focus-visible` ring tuned to its section's theme. The cart drawer and mobile menu are real modal dialogs: focus moves in, is trapped, `Esc` closes, and focus returns to the trigger. When an item is removed, focus stays in the bag. Brew tabs follow the WAI-ARIA tabs pattern (arrows, Home, End). The roast slider is a native range with stop-by-stop arrow, PageUp/PageDown and Home/End keys, plus `aria-valuetext`.
- **Semantics.** Landmarks and headings follow the page outline. Split headings keep an `aria-label` and hide their visual lines from screen readers. Duplicated marquee copy is `aria-hidden`. Quantities, shipping progress, roast stops and filter results are announced through polite live regions. Forms use visible labels, validate on blur, clear errors as you type, and move focus to the success message.
- **Contrast** of every text and surface pairing was checked against WCAG 2.1 AA (see `DESIGN.md` §7).

## Credits

- Design & development: **Your Name**
- Typefaces: Bricolage Grotesque, Instrument Sans, JetBrains Mono, Zen Kaku Gothic New (Google Fonts, OFL)
- All illustrations are original SVG made for this project. Kōdo Coffee Roasters is a fictional brand.
