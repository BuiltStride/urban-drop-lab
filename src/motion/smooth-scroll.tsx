import Lenis from "lenis";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import { gsap, registerGsap, ScrollTrigger } from "@/motion/gsap";

/**
 * Smooth scrolling on mouse/trackpad devices only. Touch devices keep native
 * scrolling (momentum, overscroll, accessibility), and reduced-motion turns it
 * off. Overlays call `lock()` / `unlock()` instead of touching body overflow.
 */
type ScrollApi = {
  lock: () => void;
  unlock: () => void;
  scrollTo: (target: string | HTMLElement | number) => void;
};

/* Whether any overlay holds the scroll lock. Read outside the context so
   looping motion can stop while a frosted sheet is blurring the whole page. */
let overlayOpen = false;
const overlayListeners = new Set<() => void>();
function setOverlayOpen(next: boolean) {
  if (overlayOpen === next) return;
  overlayOpen = next;
  overlayListeners.forEach((fn) => fn());
}
const subscribeOverlay = (fn: () => void) => {
  overlayListeners.add(fn);
  return () => {
    overlayListeners.delete(fn);
  };
};
export function useOverlayOpen() {
  return useSyncExternalStore(
    subscribeOverlay,
    () => overlayOpen,
    () => false,
  );
}

const ScrollContext = createContext<ScrollApi | null>(null);

export function SmoothScrollProvider({ children }: { children: ReactNode }) {
  const lenisRef = useRef<Lenis | null>(null);
  const locks = useRef(0);

  useEffect(() => {
    registerGsap();
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduced) return;

    const lenis = new Lenis({ lerp: 0.11, wheelMultiplier: 0.95, anchors: true });
    lenisRef.current = lenis;
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    if (locks.current > 0) lenis.stop();

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  const lock = useCallback(() => {
    locks.current += 1;
    if (locks.current === 1) {
      lenisRef.current?.stop();
      setOverlayOpen(true);
      const gap = window.innerWidth - document.documentElement.clientWidth;
      document.documentElement.style.setProperty("--scrollbar-gap", `${gap}px`);
      document.body.style.overflow = "hidden";
      document.body.style.paddingRight = `${gap}px`;
    }
  }, []);

  const unlock = useCallback(() => {
    locks.current = Math.max(0, locks.current - 1);
    if (locks.current === 0) {
      lenisRef.current?.start();
      setOverlayOpen(false);
      document.body.style.overflow = "";
      document.body.style.paddingRight = "";
    }
  }, []);

  const scrollTo = useCallback((target: string | HTMLElement | number) => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, { duration: 1.4 });
      return;
    }
    const el = typeof target === "string" ? document.querySelector(target) : target;
    if (typeof el === "number") window.scrollTo({ top: el, behavior: "smooth" });
    else el?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, []);

  const api = useMemo(() => ({ lock, unlock, scrollTo }), [lock, unlock, scrollTo]);
  return <ScrollContext.Provider value={api}>{children}</ScrollContext.Provider>;
}

export function useSmoothScroll(): ScrollApi {
  const ctx = useContext(ScrollContext);
  if (!ctx) throw new Error("useSmoothScroll must be used inside <SmoothScrollProvider>");
  return ctx;
}

/** Locks page scroll while `active` is true. */
export function useScrollLock(active: boolean) {
  const { lock, unlock } = useSmoothScroll();
  useEffect(() => {
    if (!active) return;
    lock();
    return unlock;
  }, [active, lock, unlock]);
}
