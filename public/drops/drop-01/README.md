# Drop 01 assets: provenance

Every image here was made from the six Global Intentions product mockups the owner supplied (front and back renders on black). **Nothing comes from the reference template or any third party.** They are mockups, not photographs of produced garments. Replace them with production photography before launch (see `docs/DROP-SYSTEM.md › Replacing assets`).

| Key | Source mockup | Colourway |
|---|---|---|
| `charcoal-tracksuit` | 1.jpg | Charcoal / Ember |
| `forest-tracksuit` | 2.jpg | Forest / Ember |
| `charcoal-skirt` | 3.webp | Graphite / Ember (skirt set) |
| `royal-shorts` | 4.jpg | Royal / Bone |
| `red-shorts` | 5.jpg | Red / Bone |
| `black-shorts` | 6.jpg | Black / Bone |

**How each set was made**

- `campaign/<key>-plate.webp`: the original mockup, re-encoded to WebP (quality 84).
- `looks/<key>-{front,back}.webp`: each half of the mockup cut out with Apple Vision foreground segmentation (`VNGenerateForegroundInstanceMaskRequest`), trimmed to the garment and saved as transparent WebP.
- `details/<key>-{chest,back,panel,hardware}.webp`: 900px-wide crops of the mockup (chest wordmark, back print, flame panel, hood and zip). They are enlarged from the mockup, so they look soft at large sizes; real macro shots should replace them first.

Pixel sizes are recorded in the `DIMS` table in `src/drops/drop-01.ts`. Update it whenever a file changes.
