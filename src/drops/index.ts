import { drop01 } from "./drop-01";
import type { Colorway, DropConfig, DropState, Look, LookRef, Money, Product } from "./types";

export type * from "./types";

/** The drop the site is currently running. Swap this to launch a new collection. */
export const ACTIVE_DROP: DropConfig = drop01;

/** Previous drops shown as archives. Add a config here when a drop closes. */
export const ARCHIVED_DROPS: DropConfig[] = [];

export function resolveLook(drop: DropConfig, ref: LookRef, index = 0): Look | null {
  const product = drop.products.find((p) => p.slug === ref.product);
  const colorway = product?.colorways.find((c) => c.id === ref.colorway);
  if (!product || !colorway || product.status === "hidden") return null;
  return { index, product, colorway };
}

export function getLooks(drop: DropConfig = ACTIVE_DROP): Look[] {
  const looks: Look[] = [];
  for (const ref of drop.looks) {
    const look = resolveLook(drop, ref, looks.length);
    if (look) looks.push(look);
  }
  return looks;
}

export function getProduct(slug: string, drop: DropConfig = ACTIVE_DROP): Product | undefined {
  return drop.products.find((p) => p.slug === slug && p.status !== "hidden");
}

export function getColorway(product: Product, id: string | undefined): Colorway {
  return product.colorways.find((c) => c.id === id) ?? (product.colorways[0] as Colorway);
}

const STATES: DropState[] = ["upcoming", "live", "sold_out", "archived"];

export function isDropState(value: unknown): value is DropState {
  return typeof value === "string" && (STATES as string[]).includes(value);
}

/**
 * The drop's state at `now`. Forced states win; `auto` reads the configured
 * dates. Without a launch date an auto drop stays upcoming — nothing goes
 * live on a guess.
 */
export function resolveDropState(drop: DropConfig, now: number = Date.now()): DropState {
  if (drop.state !== "auto") return drop.state;
  if (!drop.launchAt) return "upcoming";
  const launch = Date.parse(drop.launchAt);
  if (Number.isNaN(launch) || now < launch) return "upcoming";
  if (drop.closesAt) {
    const close = Date.parse(drop.closesAt);
    if (!Number.isNaN(close) && now >= close) return "archived";
  }
  return "live";
}

/** Can a shopper add anything from this drop to the bag right now? */
export function isPurchasable(state: DropState): boolean {
  return state === "live";
}

export function isProductSoldOut(product: Product, colorway?: Colorway): boolean {
  if (product.status === "sold_out") return true;
  if (colorway) return colorway.status === "sold_out";
  return product.colorways.every((c) => c.status === "sold_out");
}

const formatters = new Map<string, Intl.NumberFormat>();

export function formatMoney(money: Money): string {
  let f = formatters.get(money.currency);
  if (!f) {
    f = new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: money.currency,
      maximumFractionDigits: Number.isInteger(money.amount) ? 0 : 2,
    });
    formatters.set(money.currency, f);
  }
  return f.format(money.amount);
}

export function pad2(n: number): string {
  return String(n).padStart(2, "0");
}
