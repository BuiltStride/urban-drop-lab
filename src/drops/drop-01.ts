import type { Colorway, DetailShot, DropConfig, Img } from "./types";

/**
 * GLOBAL INTENTIONS — DROP 01
 *
 * PLACEHOLDER CONTENT. Product names, size runs and campaign copy below
 * are temporary and flagged in `placeholders`. Prices are confirmed. Imagery is cut from the owner's
 * product renders (see public/drops/drop-01/README.md). Replace before launch.
 */

const BASE = "/drops/drop-01";

type Dims = [number, number];

/** Pixel sizes of the generated assets, so every image reserves its box (no layout shift). */
const DIMS: Record<
  string,
  { front: Dims; back: Dims; plate: Dims; details: Record<string, Dims> }
> = {
  "charcoal-tracksuit": {
    front: [452, 1117],
    back: [452, 1110],
    plate: [926, 1401],
    details: { chest: [900, 738], back: [900, 503], panel: [900, 1882], hardware: [900, 680] },
  },
  "forest-tracksuit": {
    front: [455, 1169],
    back: [463, 1164],
    plate: [932, 1401],
    details: { chest: [900, 731], back: [900, 499], panel: [900, 1874], hardware: [900, 676] },
  },
  "royal-shorts": {
    front: [462, 1023],
    back: [469, 1025],
    plate: [938, 1402],
    details: { chest: [900, 568], back: [900, 497], panel: [900, 1297], hardware: [900, 632] },
  },
  "red-shorts": {
    front: [466, 1118],
    back: [459, 1096],
    plate: [946, 1402],
    details: { chest: [900, 563], back: [900, 492], panel: [900, 1287], hardware: [900, 626] },
  },
  "black-shorts": {
    front: [454, 1047],
    back: [453, 1038],
    plate: [907, 1401],
    details: { chest: [900, 587], back: [900, 514], panel: [900, 1339], hardware: [900, 655] },
  },
  "charcoal-skirt": {
    front: [557, 1110],
    back: [554, 1099],
    plate: [1122, 1402],
    details: { chest: [900, 624], back: [900, 408], panel: [900, 1315], hardware: [900, 562] },
  },
};

const DETAIL_CAPTIONS: Record<string, string> = {
  chest: "Chest wordmark",
  back: "Back print",
  panel: "Flame side panel",
  hardware: "Hood, zip and drawcords",
};

function media(key: string, label: string): Colorway["media"] {
  const d = DIMS[key];
  if (!d) throw new Error(`Missing asset dimensions for ${key}`);
  const img = (path: string, alt: string, [width, height]: Dims): Img => ({
    src: `${BASE}/${path}`,
    alt,
    width,
    height,
  });
  const details: DetailShot[] = (["chest", "back", "panel", "hardware"] as const).map((part) => ({
    ...img(
      `details/${key}-${part}.webp`,
      `${label}: ${DETAIL_CAPTIONS[part]}`,
      d.details[part] ?? [900, 600],
    ),
    caption: DETAIL_CAPTIONS[part] ?? part,
  }));
  return {
    front: img(`looks/${key}-front.webp`, `${label}, front`, d.front),
    back: img(`looks/${key}-back.webp`, `${label}, back`, d.back),
    plate: img(`campaign/${key}-plate.webp`, `${label}, front and back`, d.plate),
    details,
  };
}

const EMBER = "#ff5b1f";
const BONE = "#f2f0ea";

export const drop01: DropConfig = {
  id: "drop-01",
  number: "01",
  name: "Drop 01",
  headline: "Six looks. One shell.",
  lede: "Windbreaker sets cut with flame side panels, in five colourways.",
  launchAt: null,
  state: "live",
  brand: {
    name: "Global Intentions",
    wordmarkTop: "GLOBAL",
    wordmarkBottom: "INTENTIONS",
  },
  theme: {
    ground: "#0c0c0d",
    ink: "#f2f0ea",
    accent: EMBER,
    onAccent: "#140803",
  },
  placeholders: { prices: false, names: true, sizes: true, copy: true },
  ticker: ["Global Intentions", "Drop 01", "Six looks", "Windbreaker sets", "Flame panels"],
  looks: [
    { product: "flame-tracksuit", colorway: "charcoal-ember" },
    { product: "flame-tracksuit", colorway: "forest-ember" },
    { product: "flame-short-set", colorway: "royal-bone" },
    { product: "flame-short-set", colorway: "red-bone" },
    { product: "flame-short-set", colorway: "black-bone" },
    { product: "flame-skirt-set", colorway: "graphite-ember" },
  ],
  products: [
    {
      id: "gi-01-ts",
      slug: "flame-tracksuit",
      name: "Flame Tracksuit",
      category: "Jacket + pant",
      price: { amount: 125, currency: "USD" },
      description:
        "Hooded windbreaker and matching track pant. Flame-cut side panels run the length of the leg, with contrast zips and drawcords.",
      sizes: ["XS", "S", "M", "L", "XL"],
      sizeGuide: null,
      specs: [],
      colorways: [
        {
          id: "charcoal-ember",
          name: "Charcoal / Ember",
          word: "CHARCOAL",
          swatch: "#3b3c3f",
          trim: EMBER,
          onTrim: "#140803",
          field: "#141416",
          media: media("charcoal-tracksuit", "Flame Tracksuit in Charcoal / Ember"),
        },
        {
          id: "forest-ember",
          name: "Forest / Ember",
          word: "FOREST",
          swatch: "#1f5a3b",
          trim: "#ff6a22",
          onTrim: "#140803",
          field: "#0b2317",
          media: media("forest-tracksuit", "Flame Tracksuit in Forest / Ember"),
        },
      ],
    },
    {
      id: "gi-01-ss",
      slug: "flame-short-set",
      name: "Flame Short Set",
      category: "Jacket + short",
      price: { amount: 125, currency: "USD" },
      description:
        "Hooded windbreaker with a matching drawcord short. Flame-cut side panels, contrast zips and a zip back pocket.",
      sizes: ["XS", "S", "M", "L", "XL"],
      sizeGuide: null,
      specs: [],
      colorways: [
        {
          id: "royal-bone",
          name: "Royal / Bone",
          word: "ROYAL",
          swatch: "#1d44d6",
          trim: BONE,
          onTrim: "#0a1a5c",
          field: "#0a1650",
          media: media("royal-shorts", "Flame Short Set in Royal / Bone"),
        },
        {
          id: "red-bone",
          name: "Red / Bone",
          word: "SIGNAL",
          swatch: "#cf2529",
          trim: BONE,
          onTrim: "#4a0809",
          field: "#3d0809",
          media: media("red-shorts", "Flame Short Set in Red / Bone"),
        },
        {
          id: "black-bone",
          name: "Black / Bone",
          word: "BLACK",
          swatch: "#111111",
          trim: BONE,
          onTrim: "#0b0b0b",
          field: "#2c2c2f",
          media: media("black-shorts", "Flame Short Set in Black / Bone"),
        },
      ],
    },
    {
      id: "gi-01-sk",
      slug: "flame-skirt-set",
      name: "Flame Skirt Set",
      category: "Jacket + skirt",
      price: { amount: 125, currency: "USD" },
      description:
        "Hooded windbreaker over an A-line drawcord skirt. Flame-cut panels sweep both hips and the sleeves.",
      sizes: ["XS", "S", "M", "L"],
      sizeGuide: null,
      specs: [],
      colorways: [
        {
          id: "graphite-ember",
          name: "Graphite / Ember",
          word: "GRAPHITE",
          swatch: "#38393c",
          trim: EMBER,
          onTrim: "#140803",
          field: "#1d1714",
          media: media("charcoal-skirt", "Flame Skirt Set in Graphite / Ember"),
        },
      ],
    },
  ],
  campaign: {
    video: null,
    lines: ["Made to be seen", "from the other side", "of the street."],
  },
  lookbook: [
    { look: { product: "flame-tracksuit", colorway: "forest-ember" }, caption: "Forest / Ember" },
    { look: { product: "flame-short-set", colorway: "royal-bone" }, caption: "Royal / Bone" },
    {
      look: { product: "flame-skirt-set", colorway: "graphite-ember" },
      caption: "Graphite / Ember",
    },
    { look: { product: "flame-short-set", colorway: "red-bone" }, caption: "Red / Bone" },
    {
      look: { product: "flame-tracksuit", colorway: "charcoal-ember" },
      caption: "Charcoal / Ember",
    },
    { look: { product: "flame-short-set", colorway: "black-bone" }, caption: "Black / Bone" },
  ],
  craft: [
    {
      look: { product: "flame-tracksuit", colorway: "forest-ember" },
      detail: 2,
      title: "The flame",
      body: "Flame panels run the length of the leg.",
    },
    {
      look: { product: "flame-short-set", colorway: "red-bone" },
      detail: 3,
      title: "Hardware",
      body: "Contrast zip and drawcords with tipped ends, matched to the panel colour.",
    },
    {
      look: { product: "flame-tracksuit", colorway: "charcoal-ember" },
      detail: 1,
      title: "The arch",
      body: "The wordmark arches shoulder to shoulder across the back.",
    },
    {
      look: { product: "flame-short-set", colorway: "royal-bone" },
      detail: 0,
      title: "The mark",
      body: "Small wordmark on the left chest and the right leg.",
    },
  ],
  signup: {
    title: "Next drop",
    body: "Get the date and early access before it goes public. No spam, one message per drop.",
    sms: true,
    smsConsent:
      "I agree to receive drop alerts by text message. Message and data rates may apply. Reply STOP to opt out.",
  },
  site: {
    contactEmail: null,
    socials: [],
    policies: {
      shipping: {
        title: "Shipping",
        summary: "Rates and regions are shown at checkout once the store is connected.",
        body: [],
      },
      returns: {
        title: "Returns",
        summary: "The returns policy will be published before launch.",
        body: [],
      },
      privacy: {
        title: "Privacy",
        summary: "How signup and order details are handled. To be published before launch.",
        body: [],
      },
      terms: {
        title: "Terms",
        summary: "Terms of sale. To be published before launch.",
        body: [],
      },
    },
  },
};
