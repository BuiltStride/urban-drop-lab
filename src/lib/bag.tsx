import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import type { Product } from "@/lib/products";

export type BagLine = {
  key: string;
  slug: string;
  name: string;
  price: number;
  image: string;
  colorway: string;
  size: string;
  qty: number;
};

type BagContextValue = {
  lines: BagLine[];
  count: number;
  subtotal: number;
  isOpen: boolean;
  openBag: () => void;
  closeBag: () => void;
  addItem: (product: Product, size: string) => void;
  removeLine: (key: string) => void;
  setQty: (key: string, qty: number) => void;
  clear: () => void;
};

const STORAGE_KEY = "sudiv.bag.v1";
const MAX_QTY = 9;

const BagContext = createContext<BagContextValue | null>(null);

function lineKey(slug: string, size: string) {
  return `${slug}::${size}`;
}

export function BagProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<BagLine[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const [hydrated, setHydrated] = useState(false);

  // Restore after mount so SSR markup and the first client render agree.
  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed: unknown = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          setLines(
            parsed.filter(
              (line): line is BagLine =>
                !!line &&
                typeof line === "object" &&
                typeof (line as BagLine).key === "string" &&
                typeof (line as BagLine).qty === "number",
            ),
          );
        }
      }
    } catch {
      // A corrupt bag is not worth breaking the page over.
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(lines));
    } catch {
      // Storage can be full or blocked; the bag still works for this session.
    }
  }, [lines, hydrated]);

  const openBag = useCallback(() => setIsOpen(true), []);
  const closeBag = useCallback(() => setIsOpen(false), []);

  const addItem = useCallback((product: Product, size: string) => {
    const key = lineKey(product.slug, size);
    setLines((current) => {
      const existing = current.find((line) => line.key === key);
      if (existing) {
        return current.map((line) =>
          line.key === key ? { ...line, qty: Math.min(MAX_QTY, line.qty + 1) } : line,
        );
      }
      return [
        ...current,
        {
          key,
          slug: product.slug,
          name: product.name,
          price: product.price,
          image: product.image,
          colorway: product.colorway,
          size,
          qty: 1,
        },
      ];
    });
    setIsOpen(true);
  }, []);

  const removeLine = useCallback((key: string) => {
    setLines((current) => current.filter((line) => line.key !== key));
  }, []);

  const setQty = useCallback((key: string, qty: number) => {
    setLines((current) =>
      qty < 1
        ? current.filter((line) => line.key !== key)
        : current.map((line) =>
            line.key === key ? { ...line, qty: Math.min(MAX_QTY, qty) } : line,
          ),
    );
  }, []);

  const clear = useCallback(() => setLines([]), []);

  const value = useMemo<BagContextValue>(() => {
    const count = lines.reduce((sum, line) => sum + line.qty, 0);
    const subtotal = lines.reduce((sum, line) => sum + line.price * line.qty, 0);
    return {
      lines,
      count,
      subtotal,
      isOpen,
      openBag,
      closeBag,
      addItem,
      removeLine,
      setQty,
      clear,
    };
  }, [lines, isOpen, openBag, closeBag, addItem, removeLine, setQty, clear]);

  return <BagContext.Provider value={value}>{children}</BagContext.Provider>;
}

export function useBag(): BagContextValue {
  const context = useContext(BagContext);
  if (!context) throw new Error("useBag must be used inside <BagProvider>");
  return context;
}
