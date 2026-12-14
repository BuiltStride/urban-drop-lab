# Reference analysis

**Reference:** the Dropday Framer template (live demo at `second-grapefruit-078905.framer.app`).
**Studied:** in a real browser at 1440 × 900 and 375 × 812, using hover, the focus view, keyboard and the product page.
**Not studied:** the Framer marketplace listing page, and the first-visit intro sequence. The demo was cached, so it played too fast to observe frame by frame.

Nothing from the reference was copied into this repo: no images, fonts, copy or code. The old AI Studio "SUDIV" demo in this repo (rack hero, hot-linked product images, invented studio copy) was a near-clone of the template. It has been removed.

## What the reference does

**First viewport (desktop)**
- A row of ten garments hangs on a steel rail across a pale background.
- The brand sits top left; the nav and bag sit top right.
- A red ticker runs along the bottom edge ("No restocks · limited run").

**Rack interaction**
- Hovering a garment scales it up and pushes its neighbours aside.
- The name and price appear under it.
- Moving along the rail feels like flicking through clothes on a hanger. This is the template's best idea.

**Focus view ("See availability")**
- One garment comes forward and scales up; the rest of the rack dims and blurs behind it.
- A counter ("07 / 10"), an italic serif name, the price, a pill CTA and round prev/next arrows appear.
- A hint line reads "← → browse · Esc close".
- Arrow keys work.

**Product page**
- A two-column layout: image left, text right.
- Shows availability and "Enquire about this piece". There is no cart.

**Mobile (375)**
- The rack shrinks to fit the width, so every garment becomes tiny.
- The logo crowds the nav.
- The ticker is clipped at the bottom.
- The focus view works but is cramped. It's the desktop layout scaled down, not designed for mobile.

## Strengths worth exceeding

1. **One stage.** The product is the interface, with no card grid.
2. **Physical metaphor.** The rail turns browsing into touching.
3. **Restraint.** One accent, lots of air, small type.
4. **Keyboard browsing** in the focus view.

## Gaps this build closes

| Reference | This build |
|---|---|
| Mobile is the desktop layout scaled down | A mobile layout of its own: the wall word turns vertical, the bottom console sits in the thumb zone, the product page has a sticky purchase bar, the lookbook uses native swipe |
| Switching products is a scale/fade | A directional exit (skew + blur) and a clip-wipe entrance. The wall word rolls letter by letter like a split-flap. The background colour and accent travel to the next colourway |
| No colour story | Each look owns its field and accent colour, set as CSS custom properties and animated through registered `@property` values |
| One page plus a product page | A full drop narrative: hero, the drop, collection, campaign, lookbook, craft, next-drop signup, footer, plus policy pages |
| "Enquire", no cart | Size and colour selection, quantity, a persistent bag, and a commerce adapter that refuses to fake a checkout |
| Scarcity is styling ("No restocks") | No invented stock or scarcity. Stock comes only from a connected backend; until then the panel says "Sizes are shown for preview. Checkout isn't connected yet." |
| No reduced-motion path observed | Every animation has a reduced-motion path, and content is visible without JS animation |

## Pacing notes carried over (as principles, not assets)

- The garment should never share the stage with UI chrome at the same visual weight.
- Interface type stays small and tracked; product type is enormous.
- One accent colour per moment.
