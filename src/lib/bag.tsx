import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { bagFocus } from "@/lib/focus-return";
import { ACTIVE_DROP, getProduct, type Colorway, type Money, type Product } from "@/drops";

/**
 * The bag. Lines are stored on this device (localStorage) so a shopper can come
 * back to them. On restore every line is re-read from the drop config, so a
 * changed price or a removed product never survives from an old session. The
 * backend still re-prices and validates stock when a checkout is created.
 */

export type BagLine = {
  key: string;
  productId: string;
  slug: string;
  name: string;
  colorwayId: string;
  colorway: string;
  size: string;
  qty: number;
  unit: Money;
  image: { src: string; alt: string; width: number; height: number };
};

type StoredLine = Pick<BagLine, "slug" | "colorwayId" | "size" | "qty">;

type BagContextValue = {
  lines: BagLine[];
  count: number;
  subtotal: Money | null;
  isOpen: boolean;
  hydrated: boolean;
  openBag: () => void;
  closeBag: () => void;
  addItem: (product: Product, colorway: Colorway, size: string, qty?: number) => void;
  removeLine: (key: string) => void;
  setQty: (key: string, qty: number) => void;
  clear: () => void;
};

export const MAX_QTY = 5;
const STORAGE_KEY = `gi.bag.${ACTIVE_DROP.id}.v1`;
const BagContext = createContext<BagContextValue | null>(null);

function lineKey(slug: string, colorwayId: string, size: string) {
  return `${slug}::${colorwayId}::${size}`;
}

function buildLine(product: Product, colorway: Colorway, size: string, qty: number): BagLine {
  return {
    key: lineKey(product.slug, colorway.id, size),
    productId: product.id,
    slug: product.slug,
    name: product.name,
    colorwayId: colorway.id,
    colorway: colorway.name,
    size,
    qty: Math.max(1, Math.min(MAX_QTY, qty)),
    unit: product.price,
    image: colorway.media.front,
  };
}

function restore(raw: unknown): BagLine[] {
  if (!Array.isArray(raw)) return [];
  const out: BagLine[] = [];
  for (const item of raw as Partial<StoredLine>[]) {
    if (!item || typeof item.slug !== "string" || typeof item.colorwayId !== "string") continue;
    const product = getProduct(item.slug);
    const colorway = product?.colorways.find((c) => c.id === item.colorwayId);
    if (
      !product ||
      !colorway ||
      typeof item.size !== "string" ||
      !product.sizes.includes(item.size)
    )
      continue;
    out.push(buildLine(product, colorway, item.size, Number(item.qty) || 1));
  }
  return out;
}

export function BagProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<BagLine[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const [hydrated, setHydrated] = useState(false);

  // Restore after mount so server markup and the first client render agree.
  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) setLines(restore(JSON.parse(raw)));
    } catch {
      // A corrupt bag is not worth breaking the page over.
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      const stored: StoredLine[] = lines.map(({ slug, colorwayId, size, qty }) => ({
        slug,
        colorwayId,
        size,
        qty,
      }));
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(stored));
    } catch {
      // Storage may be full or blocked; the bag still works for this visit.
    }
  }, [lines, hydrated]);

  const openBag = useCallback(() => {
    bagFocus.remember();
    setIsOpen(true);
  }, []);
  const closeBag = useCallback(() => setIsOpen(false), []);

  const addItem = useCallback((product: Product, colorway: Colorway, size: string, qty = 1) => {
    const key = lineKey(product.slug, colorway.id, size);
    setLines((current) => {
      const existing = current.find((l) => l.key === key);
      if (existing) {
        return current.map((l) =>
          l.key === key ? { ...l, qty: Math.min(MAX_QTY, l.qty + qty) } : l,
        );
      }
      return [...current, buildLine(product, colorway, size, qty)];
    });
  }, []);

  const removeLine = useCallback((key: string) => {
    setLines((current) => current.filter((l) => l.key !== key));
  }, []);

  const setQty = useCallback((key: string, qty: number) => {
    setLines((current) =>
      qty < 1
        ? current.filter((l) => l.key !== key)
        : current.map((l) => (l.key === key ? { ...l, qty: Math.min(MAX_QTY, qty) } : l)),
    );
  }, []);

  const clear = useCallback(() => setLines([]), []);

  const value = useMemo<BagContextValue>(() => {
    const count = lines.reduce((sum, l) => sum + l.qty, 0);
    const currency = lines[0]?.unit.currency;
    const mixed = lines.some((l) => l.unit.currency !== currency);
    const subtotal =
      currency && !mixed
        ? { amount: lines.reduce((s, l) => s + l.unit.amount * l.qty, 0), currency }
        : null;
    return {
      lines,
      count,
      subtotal,
      isOpen,
      hydrated,
      openBag,
      closeBag,
      addItem,
      removeLine,
      setQty,
      clear,
    };
  }, [lines, isOpen, hydrated, openBag, closeBag, addItem, removeLine, setQty, clear]);

  return <BagContext.Provider value={value}>{children}</BagContext.Provider>;
}

export function useBag(): BagContextValue {
  const ctx = useContext(BagContext);
  if (!ctx) throw new Error("useBag must be used inside <BagProvider>");
  return ctx;
}
