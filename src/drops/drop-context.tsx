import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { panelFocus } from "@/lib/focus-return";
import {
  ACTIVE_DROP,
  getLooks,
  isDropState,
  resolveDropState,
  type Colorway,
  type DropConfig,
  type DropState,
  type Look,
  type Product,
} from "@/drops";

/**
 * Drop runtime: the active config, its current state, the looks, and the
 * availability panel (which any section can open for any product/colourway).
 *
 * State preview: in development only, `?drop-state=upcoming|live|sold_out|archived`
 * forces a state so every lifecycle can be checked without editing the config.
 */

type PanelTarget = { product: Product; colorway: Colorway; origin?: DOMRect | null };

type DropContextValue = {
  drop: DropConfig;
  state: DropState;
  looks: Look[];
  /** The look the hero is showing; sections can follow it. */
  activeLook: number;
  setActiveLook: (i: number) => void;
  panel: PanelTarget | null;
  openPanel: (target: PanelTarget) => void;
  closePanel: () => void;
};

const DropContext = createContext<DropContextValue | null>(null);

export function DropProvider({
  children,
  drop = ACTIVE_DROP,
}: {
  children: ReactNode;
  drop?: DropConfig;
}) {
  const looks = useMemo(() => getLooks(drop), [drop]);
  const [state, setState] = useState<DropState>(() => resolveDropState(drop));
  const [activeLook, setActiveLook] = useState(0);
  const [panel, setPanel] = useState<PanelTarget | null>(null);

  useEffect(() => {
    const read = () => {
      const forced = import.meta.env.DEV
        ? new URLSearchParams(window.location.search).get("drop-state")
        : null;
      setState(isDropState(forced) ? forced : resolveDropState(drop));
    };
    read();
    if (drop.state !== "auto") return;
    // Re-check every 15s so a live launch flips without a reload.
    const id = window.setInterval(read, 15_000);
    return () => window.clearInterval(id);
  }, [drop]);

  // Mirror the active look's colours onto <html>; registered custom properties cross-fade.
  useEffect(() => {
    const c = looks[activeLook]?.colorway;
    if (!c) return;
    const root = document.documentElement.style;
    root.setProperty("--field", c.field);
    root.setProperty("--trim", c.trim);
    root.setProperty("--on-trim", c.onTrim);
  }, [activeLook, looks]);

  const openPanel = useCallback((target: PanelTarget) => {
    panelFocus.remember();
    setPanel(target);
  }, []);
  const closePanel = useCallback(() => setPanel(null), []);

  const value = useMemo(
    () => ({ drop, state, looks, activeLook, setActiveLook, panel, openPanel, closePanel }),
    [drop, state, looks, activeLook, panel, openPanel, closePanel],
  );
  return <DropContext.Provider value={value}>{children}</DropContext.Provider>;
}

export function useDrop(): DropContextValue {
  const ctx = useContext(DropContext);
  if (!ctx) throw new Error("useDrop must be used inside <DropProvider>");
  return ctx;
}

export const STATE_LABEL: Record<DropState, string> = {
  upcoming: "Upcoming",
  live: "Live",
  sold_out: "Sold out",
  archived: "Archive",
};
