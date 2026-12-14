# Drop system

Everything a drop shows comes from one typed config. Components never hard-code product names, prices, copy or colours.

```
src/drops/
  types.ts        DropConfig, Product, Colorway, Look … (the contract)
  drop-01.ts      Global Intentions Drop 01 (placeholder content, flagged)
  index.ts        ACTIVE_DROP, ARCHIVED_DROPS, getLooks, resolveDropState, isPurchasable …
  drop-context.tsx  DropProvider: state, active look, availability panel, colour variables
public/drops/drop-01/
  looks/          transparent front/back cut-outs (hero, collection, panel)
  campaign/       full plates (campaign, lookbook, social image)
  details/        macro crops (craft, panel gallery)
```

## States

`DropConfig.state` is one of:

| State | Hero CTA | Panel | Countdown |
|---|---|---|---|
| `upcoming` | "Preview the look" | No add to bag; signup prompt | Shown, from `launchAt` |
| `live` | "See availability" | Size, colour, quantity, add to bag | — |
| `sold_out` | "Sold out — view" | Purchase disabled; "notify me" only if the adapter supports `restockNotify` | — |
| `archived` | "View piece" | Read-only | — |
| `auto` | Resolved from `launchAt` / `closesAt` at runtime, rechecked every 15s | | |

`auto` with no `launchAt` resolves to `upcoming` and shows "Launch date to be announced". The countdown never invents a date.

**Preview any state in development** with `?drop-state=upcoming|live|sold_out|archived`. This only works in dev builds.

## Launching the next drop

1. Copy `src/drops/drop-01.ts` to `drop-02.ts` and edit it.
2. Put assets in `public/drops/drop-02/` with the same folder layout.
3. In `src/drops/index.ts`, set `ACTIVE_DROP = drop02` and move `drop01` into `ARCHIVED_DROPS`.
4. Set `state: "auto"` and a real `launchAt` (ISO string with a timezone offset) to get a countdown that flips to live on its own.
5. Run `bun run build && bun run test:e2e`.

## Replacing assets

Each colourway needs the following. Keep the file names; then update the pixel sizes in the `DIMS` table at the top of the drop file, so every image reserves its box and nothing shifts.

| Slot | Used in | Format | Notes |
|---|---|---|---|
| `looks/<key>-front.webp` | Hero, collection, panel | Transparent WebP, ~1100px tall | Garment only, centred, feet/hem at the bottom edge |
| `looks/<key>-back.webp` | Collection turn, panel | Same | Same framing as the front |
| `campaign/<key>-plate.webp` | Campaign, lookbook, social card | WebP, ~1400px tall | Real photography goes here first |
| `details/<key>-{chest,back,panel,hardware}.webp` | Craft, panel gallery | WebP, ≥1600px wide | The current crops are enlarged from mockups and look soft at large sizes. Replace with real macro photography |

`public/drops/drop-01/README.md` records where each current file came from and how it was made.

## Placeholder flags

`drop.placeholders` = `{ prices, names, sizes, copy }`. While `prices` is true, every price carries a "Preview price" label. Set each flag to `false` once the real values are in.

## Brand and theme

- **Wordmark:** `drop.brand` (`wordmarkTop`, `wordmarkBottom`) is rendered by `src/components/brand.tsx`.
- **Colours:** each colourway carries its own `field`, `trim` and `onTrim`. Global tokens live in `src/styles.css` (`--ground`, `--ink`, …).
- **Fonts:** self-hosted in `public/fonts`, declared at the top of `src/styles.css`. Swap the files and `@font-face` rules; `--font-wall`, `--font-head` and `--font-sans` carry the families everywhere.

## Admin

There is no admin UI. The connected Supabase project has no tables, so there is nothing to store drop data in yet. The typed config is the source of truth and is edited in code, which AI Studio syncs. If drops need non-developer editing later, move `DropConfig` into Supabase (or HighLevel custom objects) and load it in a route loader; the components already take the config as data.
