/**
 * Commerce adapter contract.
 *
 * The storefront never talks to a payment or inventory system directly; it
 * calls an adapter. Today the only adapter is `previewAdapter`, which reports
 * that nothing is connected. To go live, implement this interface against the
 * real backend (HighLevel Payments / Products, Shopify, Stripe…) and export it
 * from `./index.ts`. See docs/COMMERCE.md.
 *
 * Rules every adapter must keep:
 * - Prices, stock and totals shown in the browser are hints. The backend
 *   re-prices every line and validates stock when the checkout is created.
 * - Never report stock it does not actually have. Unknown is a valid answer.
 * - Never resolve a checkout as successful without a real payment session.
 */

export type StockLevel =
  { status: "unknown" } | { status: "in_stock"; quantity: number | null } | { status: "sold_out" };

export type CheckoutLine = {
  productId: string;
  colorwayId: string;
  size: string;
  quantity: number;
};

export type CheckoutResult =
  | { ok: true; redirectUrl: string }
  | { ok: false; code: "not_connected" | "out_of_stock" | "invalid" | "error"; message: string };

export type CommerceCapabilities = {
  /** A real checkout can be created. */
  checkout: boolean;
  /** Single-item express checkout from the product view. */
  buyNow: boolean;
  /** Live stock per size. */
  inventory: boolean;
  /** Back-in-stock notifications for sold-out sizes. */
  restockNotify: boolean;
};

export interface CommerceAdapter {
  id: string;
  capabilities: CommerceCapabilities;
  /** Stock per size for one colourway. Keys are size labels. */
  getStock(
    productId: string,
    colorwayId: string,
    sizes: string[],
  ): Promise<Record<string, StockLevel>>;
  createCheckout(lines: CheckoutLine[]): Promise<CheckoutResult>;
  requestRestockNotice?(
    input: CheckoutLine & { email: string },
  ): Promise<{ ok: boolean; message: string }>;
}
