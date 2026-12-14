# Drop 01 assets: provenance

Every image here was made from the six Global Intentions product renders the owner supplied on 2026-12-14 (front and back, transparent background). They replace the first set, which was on black. **Nothing comes from the reference template or any third party.** They are renders, not photographs of produced garments. Replace them with production photography before launch (see `docs/DROP-SYSTEM.md › Replacing assets`).

| Key | Colourway | Source size |
|---|---|---|
| `charcoal-tracksuit` | Charcoal / Ember | 1536 × 1024 |
| `forest-tracksuit` | Forest / Ember | 1536 × 1024 |
| `royal-shorts` | Royal / Bone | 1774 × 887 |
| `red-shorts` | Red / Bone | 1266 × 1227 |
| `black-shorts` | Black / Bone | 1536 × 1024 |
| `charcoal-skirt` | Graphite / Ember (skirt set) | 1396 × 1286 |

**How each set was made**

- `looks/<key>-{front,back}.webp`: front and back separated using the render's own transparency and trimmed to the garment.
- `campaign/<key>-plate.webp`: front and back composed on a dark studio background with a glow in the look's colour, a floor shadow and a reflection (1200 × 1700).
- `details/<key>-{chest,back,panel,hardware}.webp`: 1000px-wide crops on the look's colour. They are enlarged from the render, so they look soft at large sizes; real macro shots should replace them first.

**Changes made to the supplied renders**

- **Short and skirt sets:** the renders show the jacket and bottoms apart. The bottoms were moved up so the waistband sits just under the jacket hem, with a soft shadow. The garments themselves are unchanged.
- **Skirt set lettering:** the small "INTENTIONS" was garbled in the new render (chest, skirt and back). It was replaced with the correct lettering from the owner's earlier render of the same set.

Pixel sizes are recorded in the `DIMS` table in `src/drops/drop-01.ts`. Update it whenever a file changes.
