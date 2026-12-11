export type Product = {
  id: string;
  slug: string;
  name: string;
  price: number;
  image: string;
  colorway: string;
  category: string;
  run: string;
  sizes: string[];
  soldOut?: boolean;
  description: string;
  details: string[];
};

const IMG = "https://vibe.filesafe.space/1797012270894311023/assets";

export const products: Product[] = [
  {
    id: "p01",
    slug: "winged-skull-tee",
    name: "Winged Skull Tee",
    price: 48,
    image: `${IMG}/58635bd5-b39b-4ed5-9b9d-036a60b95639.png`,
    colorway: "Washed Black",
    category: "Tee",
    run: "120 made",
    sizes: ["S", "M", "L", "XL"],
    description:
      "The piece that started the drop. A winged skull pulled from a 19th century woodcut, re-cut by hand and screen printed in three passes so the white sits thick on the cotton.",
    details: [
      "280gsm heavyweight cotton",
      "Boxy oversized body, dropped shoulder",
      "Water-based white ink, three-pass print",
      "Garment dyed, pre-shrunk",
    ],
  },
  {
    id: "p02",
    slug: "heavy-blank-tee-black",
    name: "Heavy Blank Tee — Black",
    price: 42,
    image: `${IMG}/8ae75327-9f13-40a7-bbea-6076b49d8433.png`,
    colorway: "Black",
    category: "Tee",
    run: "200 made",
    sizes: ["S", "M", "L", "XL"],
    description:
      "No print. No logo. Just the weight. Built as the foundation of the wardrobe — a blank that holds its shape through a hundred washes.",
    details: [
      "280gsm heavyweight cotton",
      "Boxy oversized body, dropped shoulder",
      "Ribbed collar with taped seam",
      "Garment dyed, pre-shrunk",
    ],
  },
  {
    id: "p03",
    slug: "heavy-blank-tee-white",
    name: "Heavy Blank Tee — White",
    price: 42,
    image: `${IMG}/02aacaa1-dad6-488c-bce4-2f71a85e2a6b.png`,
    colorway: "Bone",
    category: "Tee",
    run: "200 made",
    sizes: ["S", "M", "L", "XL"],
    description:
      "The blank in bone. Undyed cotton, unbleached, cut heavy. The one you reach for when nothing else is clean.",
    details: [
      "280gsm heavyweight cotton",
      "Boxy oversized body, dropped shoulder",
      "Ribbed collar with taped seam",
      "Undyed, unbleached cotton",
    ],
  },
  {
    id: "p04",
    slug: "sudiv-longsleeve",
    name: "Sudiv Longsleeve",
    price: 56,
    image: `${IMG}/ab4d5d03-5a6d-4d19-9433-44cab9f8bb6a.png`,
    colorway: "Charcoal",
    category: "Longsleeve",
    run: "90 made",
    sizes: ["S", "M", "L", "XL"],
    description:
      "A single embroidered mark on the left chest and nothing else. Long body, long sleeve, cut to sit under the varsity or alone.",
    details: [
      "240gsm combed cotton",
      "Embroidered chest mark",
      "Extended body and sleeve length",
      "Ribbed cuffs",
    ],
  },
  {
    id: "p05",
    slug: "rose-and-chain-tee",
    name: "Rose & Chain Tee",
    price: 52,
    image: `${IMG}/e8fae506-a22e-405a-91cb-756b1090eb4d.png`,
    colorway: "Black",
    category: "Tee",
    run: "120 made",
    sizes: ["S", "M", "L", "XL"],
    description:
      "A rose wrapped in chain, drawn in one continuous line. Printed large across the chest so it reads from across the street.",
    details: [
      "280gsm heavyweight cotton",
      "Oversized chest print, 34cm wide",
      "Water-based white ink",
      "Garment dyed, pre-shrunk",
    ],
  },
  {
    id: "p06",
    slug: "varsity-jacket",
    name: "Varsity Jacket",
    price: 180,
    image: `${IMG}/18fac725-981f-4d3d-a3e6-80807c9415e4.png`,
    colorway: "Oxblood / Cream",
    category: "Outerwear",
    run: "40 made",
    sizes: ["S", "M", "L", "XL"],
    soldOut: true,
    description:
      "Wool body, leather sleeve, chenille patch. The heaviest thing in the drop and the first to go. Forty pieces, no restock.",
    details: [
      "Melton wool body, full-grain leather sleeves",
      "Chenille letter patch, chain-stitched",
      "Quilted satin lining",
      "Ribbed collar, cuffs and hem",
    ],
  },
  {
    id: "p07",
    slug: "no-restocks-longsleeve",
    name: "No Restocks Longsleeve",
    price: 58,
    image: `${IMG}/5021bef6-5df1-4df8-b5e2-fe76f3e8484d.png`,
    colorway: "Bone",
    category: "Longsleeve",
    run: "90 made",
    sizes: ["S", "M", "L", "XL"],
    description:
      "The rule printed down the sleeve, in case anyone asks twice. Bone cotton, black gothic type, stacked vertical.",
    details: [
      "240gsm combed cotton",
      "Vertical sleeve print",
      "Extended body and sleeve length",
      "Ribbed cuffs",
    ],
  },
  {
    id: "p08",
    slug: "arch-logo-hoodie",
    name: "Arch Logo Hoodie",
    price: 120,
    image: `${IMG}/48e635e6-852e-4b72-9b71-23255eae4cf0.png`,
    colorway: "Black",
    category: "Hoodie",
    run: "80 made",
    sizes: ["S", "M", "L", "XL"],
    description:
      "Heavy fleece, arched wordmark across the chest, hood that actually stands up. The everyday piece of the drop.",
    details: [
      "480gsm brushed back fleece",
      "Arched chest print, puff ink",
      "Double-layer hood, flat drawcord",
      "Kangaroo pocket, ribbed hem",
    ],
  },
  {
    id: "p09",
    slug: "barbed-heart-tee",
    name: "Barbed Heart Tee",
    price: 48,
    image: `${IMG}/43ed958f-30d6-4543-87bb-f044d56e2550.png`,
    colorway: "Heather Grey",
    category: "Tee",
    run: "120 made",
    sizes: ["S", "M", "L", "XL"],
    description:
      "A heart wrapped in barbed wire, printed on heather grey so the white sits soft and broken. The quiet one of the drop.",
    details: [
      "280gsm heavyweight cotton",
      "Heather grey, garment dyed",
      "Water-based white ink",
      "Boxy oversized body",
    ],
  },
  {
    id: "p10",
    slug: "black-zip-hoodie",
    name: "Black Zip Hoodie",
    price: 130,
    image: `${IMG}/895d5536-ae7b-4281-95a6-133133bb7ff8.png`,
    colorway: "Black",
    category: "Hoodie",
    run: "80 made",
    sizes: ["S", "M", "L", "XL"],
    description:
      "Full zip, silver hardware, small red mark on the chest. Cut long so it layers over the blanks without riding up.",
    details: [
      "480gsm brushed back fleece",
      "Two-way silver zip",
      "Embroidered chest mark",
      "Split kangaroo pockets",
    ],
  },
];

export function getProduct(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function formatPrice(value: number): string {
  return `€${value}`;
}
