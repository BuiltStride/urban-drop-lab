/**
 * Drop system types.
 *
 * A drop is one collection release. Everything the site renders for a drop
 * comes from a single `DropConfig` object (see `drop-01.ts`). To run a new
 * collection, copy that file, swap the assets and values, and point
 * `ACTIVE_DROP` in `./index.ts` at it. Components never hard-code drop content.
 */

/** Lifecycle of the whole drop. `auto` derives it from `launchAt` / `closesAt`. */
export type DropState = "upcoming" | "live" | "sold_out" | "archived";

export type Img = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

export type DetailShot = Img & {
  /** Short caption describing what is visible. Never a made-up spec. */
  caption: string;
};

export type Money = {
  /** Major units, e.g. 180 for $180.00. */
  amount: number;
  /** ISO 4217 code. */
  currency: string;
};

export type Colorway = {
  id: string;
  /** Display name, e.g. "Forest / Ember". */
  name: string;
  /** One word set at wall scale behind the garment in the hero. */
  word: string;
  /** Base garment colour, used for swatches. */
  swatch: string;
  /** Trim colour (zips, panels). Becomes the accent while this look is active. */
  trim: string;
  /** Text colour on top of `trim`. */
  onTrim: string;
  /** Hero field colour behind the garment. Keep it dark enough for light text. */
  field: string;
  /** Set to "sold_out" when the backend reports no stock in any size. */
  status?: "available" | "sold_out";
  media: {
    /** Transparent cut-out, front. Hero, cards, bag thumbnails. */
    front: Img;
    /** Transparent cut-out, back. */
    back: Img;
    /** Full plate on its original background, used as campaign imagery. */
    plate: Img;
    /** Macro crops for the detail and craftsmanship views. */
    details: DetailShot[];
  };
};

export type SizeGuide = {
  unit: "cm" | "in";
  columns: string[];
  rows: { size: string; values: string[] }[];
  note?: string;
};

export type Product = {
  id: string;
  slug: string;
  name: string;
  category: string;
  price: Money;
  /** What the piece is, in the brand's words. Keep claims verifiable. */
  description: string;
  sizes: string[];
  colorways: Colorway[];
  /** Null until real measurements exist. The UI says so instead of guessing. */
  sizeGuide: SizeGuide | null;
  /** Composition / care. Empty until confirmed. */
  specs: string[];
  status?: "available" | "sold_out" | "hidden";
};

/** A look is one product in one colourway; the hero steps through looks. */
export type LookRef = { product: string; colorway: string };

export type Look = {
  index: number;
  product: Product;
  colorway: Colorway;
};

export type DropConfig = {
  id: string;
  number: string;
  name: string;
  /** Short campaign headline. */
  headline: string;
  /** One or two lines under the headline. */
  lede: string;
  /**
   * ISO 8601 with offset, e.g. "2026-12-12T18:00:00-05:00". Null while the date
   * is not set: the site then says "date to be announced" and shows no countdown.
   */
  launchAt: string | null;
  /** Optional close time; after it the drop reads as archived when state is auto. */
  closesAt?: string;
  /** Force a state, or derive it from the dates with "auto". */
  state: DropState | "auto";
  brand: {
    name: string;
    wordmarkTop: string;
    wordmarkBottom: string;
  };
  /** Sitewide neutral ground before a look tints it. */
  theme: {
    ground: string;
    ink: string;
    accent: string;
    onAccent: string;
  };
  /** Values that are placeholders and must be replaced before launch. */
  placeholders: {
    prices: boolean;
    names: boolean;
    sizes: boolean;
    copy: boolean;
  };
  ticker: string[];
  looks: LookRef[];
  products: Product[];
  campaign: {
    /** Optional film. When null, the campaign section runs as an image sequence. */
    video: { src: string; poster: Img } | null;
    lines: string[];
  };
  lookbook: { look: LookRef; caption: string }[];
  craft: { look: LookRef; detail: number; title: string; body: string }[];
  signup: {
    title: string;
    body: string;
    sms: boolean;
    smsConsent: string;
  };
  /** Footer and info pages. Empty bodies render as "not published yet". */
  site: {
    contactEmail: string | null;
    socials: { label: string; href: string }[];
    policies: Record<PolicySlug, { title: string; summary: string; body: string[] }>;
  };
};

export type PolicySlug = "shipping" | "returns" | "privacy" | "terms";
