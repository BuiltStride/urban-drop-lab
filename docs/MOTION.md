# Motion system

Motion has one job here: make the garment feel physical and make each change of look feel like a cut in a film. It never decorates.

## Libraries and who does what

| Library | Used for | Why |
|---|---|---|
| **GSAP 3** (+ ScrollTrigger, SplitText, Flip, CustomEase) and `@gsap/react` `useGSAP` | Hero intro, look switching, wall-word roll, every scroll section | Timelines that can be interrupted, scrubbed scroll, pinning, automatic cleanup on unmount |
| **Motion** (framer-motion) | Menu, availability panel, bag drawer, small state changes | Enter/exit tied to React mount (`AnimatePresence`) with Radix Dialog focus management |
| **Lenis** | Smooth scroll on fine pointers only | Off for touch and for reduced motion, so native scrolling and momentum are untouched |
| Three.js | Not used | The cut-outs are 2D renders; a 3D scene would add ~150 KB without showing anything the images don't |

All GSAP plugins are registered once, client side only, in `src/motion/gsap.ts`. Import `gsap`, `ScrollTrigger` and the rest from there, never from `gsap` directly.

## Tokens (`src/motion/tokens.ts`)

- **Eases.** `settle` (expo-out) is for things arriving. `power3.in` is for things leaving. `cinema` (0.77, 0, 0.18, 1) is for things that travel or change colour. `BEZIER` mirrors them for CSS and Motion.
- **Durations.** `DUR.tap` 0.15 · `state` 0.3 · `panel` 0.55 · `focal` 0.9 · `intro` 1.1.
- **Intro cues** (seconds): preloader exit 0, field 0.15, wall type 0.3, garment 0.45, chrome 0.65, info 0.85, ticker 1.1. Returning visitors (`localStorage["gi.visited.v1"]`) get the same choreography compressed by `RETURN_SCALE` (0.45).

## Primitives (`src/motion/primitives.tsx`)

| Primitive | What it does |
|---|---|
| `RollText` | Value change rolls through a character mask (counter, product name, bag count) |
| `RevealLines` | SplitText lines rise through masks once on scroll |
| `MaskImage` | Clip-path inset reveal from a side, inner image scales down; optional scrub |
| `Marquee` | GSAP loop; scroll velocity speeds it up; pauses until the intro finishes and while a frosted sheet covers the page |
| `Magnetic` | Element follows the pointer a little (fine pointers only) |
| `useScrollParallax` | Scrubbed y offset |

The **wall word** (`components/drop/wall-word.tsx`) is a split-flap: each letter slot rolls to the next look's letter while slot widths tween. It is imperative on purpose: React renders it once and GSAP owns its DOM.

## Hero look switch (`components/drop/hero.tsx`)

1. The outgoing garment moves away in the travel direction with skew and blur, then fades (0.55s, `power3.in`).
2. The incoming garment is already decoded (`img.decode()`). It wipes in through a clip-path from the travel side (0.95s, `cinema`) while settling from offset, scale 1.06 and slight rotation.
3. The wall word rolls letter by letter; the counter and name roll; `--field`, `--trim` and `--on-trim` change on `<html>` and transition through registered `@property` values, so every section recolours together.
4. Rapid input: a new switch **kills** the running timeline. It doesn't complete it, so there's no catch-up flash. The final look always wins, and the old layer is removed when the new timeline ends.
5. Neighbouring looks (±1, +2) are preloaded.

Input: prev/next buttons, look ticks, arrow keys (only while the hero is ≥40% visible and no dialog or input has focus), and pointer swipe/drag with follow (commit at 60px or fast flick). Fine pointers also get a subtle parallax: the garment and the wall move in opposite directions.

## Scroll sections

| Section | Motion |
|---|---|
| The drop | "DROP" and "01" slide toward each other (scrub); plates open through masks |
| Collection | Tiles rise and unclip in batches; tiles turn front↔back on hover, focus or tap |
| Campaign | Pinned; plates cut through vertical wipes while campaign lines cross in alternating directions (scrub) |
| Lookbook | Desktop: pinned horizontal track with per-frame parallax (`containerAnimation`). Mobile: native scroll-snap |
| Craft | Notes stick on the left and follow the detail in view; detail crops open from a sliver and push in |

## Reduced motion

`prefers-reduced-motion: reduce` turns off:

- the intro (content is visible at once);
- pins, scrubs and parallax;
- smooth scroll.

What it keeps:

- Look switches become a short crossfade.
- Panels and the bag fade instead of wiping.

The test `a11y.spec.ts › reduced motion` checks this.

## Failsafes

- **Intro hiding.** An inline head script adds `html.js-intro` only on `/` and only when motion is allowed; CSS uses it to hide intro elements. A CSS animation reveals them after 4s even if JS never runs.
- **Preloader.** It has its own CSS failsafe at 3.5s.
- **Cleanup.** Every GSAP context is scoped with `useGSAP`, so route changes clean up triggers and tweens.
