/**
 * Social share card — the wordmark on the drop's graphite ground.
 *
 * Hosted at an absolute https URL on purpose: social scrapers do not resolve
 * relative `/public` paths, so every leaf route's `og:image` / `twitter:image`
 * points here. Swap this constant to change the card everywhere.
 */
export const SHARE_IMAGE =
  "https://vibe.filesafe.space/1797012270894311023/assets/3fd6b749-cbab-4117-bdd4-2da971b81a7b.png";

export const SHARE_IMAGE_ALT = "Global Intentions — the wordmark on a graphite ground";

export const SHARE_IMAGE_SIZE = { width: 1376, height: 768 } as const;

/** The meta entries every leaf route spreads into its `head().meta`. */
export const shareImageMeta = [
  { property: "og:image", content: SHARE_IMAGE },
  { property: "og:image:alt", content: SHARE_IMAGE_ALT },
  { property: "og:image:width", content: String(SHARE_IMAGE_SIZE.width) },
  { property: "og:image:height", content: String(SHARE_IMAGE_SIZE.height) },
  { name: "twitter:image", content: SHARE_IMAGE },
  { name: "twitter:image:alt", content: SHARE_IMAGE_ALT },
];
