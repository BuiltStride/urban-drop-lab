import type { CommerceAdapter, StockLevel } from "./adapter";

export type * from "./adapter";

/**
 * Preview adapter: the store is browsable and the bag works, but no inventory
 * or payment system is connected. It says so plainly instead of faking it.
 */
export const previewAdapter: CommerceAdapter = {
  id: "preview",
  capabilities: { checkout: false, buyNow: false, inventory: false, restockNotify: false },
  async getStock(_productId, _colorwayId, sizes) {
    const unknown: StockLevel = { status: "unknown" };
    return Object.fromEntries(sizes.map((s) => [s, unknown]));
  },
  async createCheckout() {
    return {
      ok: false,
      code: "not_connected",
      message: "Checkout isn't connected yet. Your bag is saved on this device.",
    };
  },
};

/** The adapter the storefront uses. Swap for a real one when the backend is connected. */
export const commerce: CommerceAdapter = previewAdapter;
