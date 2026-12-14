import { useEffect, useRef, useState } from "react";
import { gsap } from "@/motion/gsap";
import { prefersReducedMotion, useIsoLayoutEffect } from "@/motion/hooks";
import { cn } from "@/lib/utils";

/**
 * The wall of type behind the garment. When the word changes it re-rolls letter
 * by letter like a split-flap board: each slot rolls from the old letter to the
 * new one while its width eases between the two glyph widths, so the word never
 * jumps or leaves a blank frame. Rapid changes start from wherever the last
 * roll was.
 */
export function WallWord({
  word,
  direction,
  className,
}: {
  word: string;
  direction: 1 | -1;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const shown = useRef(word);
  const tl = useRef<gsap.core.Timeline | null>(null);
  // React renders the first word once and never reconciles these children again;
  // after that the roll owns the DOM.
  const [initialHtml] = useState(() => ({ __html: markup(word) }));

  useIsoLayoutEffect(() => {
    const el = ref.current;
    if (!el || word === shown.current) return;
    const prev = shown.current;
    shown.current = word;
    tl.current?.kill();

    if (prefersReducedMotion()) {
      settle(el, word);
      return;
    }

    const n = Math.max(prev.length, word.length);
    // Centre-align shorter words inside the longer one so the roll stays centred.
    const padP = Math.floor((n - prev.length) / 2);
    const padN = Math.floor((n - word.length) / 2);
    const slots: HTMLSpanElement[] = [];
    const cols: HTMLSpanElement[] = [];
    const widths: [number, number][] = [];

    el.replaceChildren();
    for (let i = 0; i < n; i++) {
      const a = prev[i - padP] ?? "";
      const b = word[i - padN] ?? "";
      const slot = document.createElement("span");
      slot.className = "wall-slot";
      const col = document.createElement("span");
      col.className = "wall-col";
      const top = direction === 1 ? a : b;
      const bottom = direction === 1 ? b : a;
      col.append(charEl(top), charEl(bottom));
      slot.append(col);
      el.append(slot);
      slots.push(slot);
      cols.push(col);
    }
    // Measure both glyphs in each slot, then fix the starting width.
    cols.forEach((col, i) => {
      const [t, b] = Array.from(col.children) as HTMLElement[];
      const wt = t?.offsetWidth ?? 0;
      const wb = b?.offsetWidth ?? 0;
      widths[i] = direction === 1 ? [wt, wb] : [wb, wt];
    });
    slots.forEach((s, i) => (s.style.width = `${widths[i]?.[0] ?? 0}px`));
    gsap.set(cols, { yPercent: direction === 1 ? 0 : -50 });

    tl.current = gsap
      .timeline({ onComplete: () => settle(el, word) })
      .to(cols, {
        yPercent: direction === 1 ? -50 : 0,
        duration: 0.85,
        ease: "cinema",
        stagger: { each: 0.045, from: direction === 1 ? "start" : "end" },
      })
      .to(
        slots,
        {
          width: (i: number) => widths[i]?.[1] ?? 0,
          duration: 0.85,
          ease: "cinema",
          stagger: { each: 0.045, from: direction === 1 ? "start" : "end" },
        },
        0,
      );
  }, [word, direction]);

  useEffect(() => () => void tl.current?.kill(), []);

  return (
    <span
      ref={ref}
      aria-hidden
      className={cn("wall-word", className)}
      dangerouslySetInnerHTML={initialHtml}
    />
  );
}

function markup(word: string) {
  return word
    .split("")
    .map(
      (ch) =>
        `<span class="wall-slot"><span class="wall-col"><span class="wall-ch">${escape(ch)}</span></span></span>`,
    )
    .join("");
}

function escape(ch: string) {
  return ch.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
}

function charEl(ch: string) {
  const s = document.createElement("span");
  s.className = "wall-ch";
  s.textContent = ch || " ";
  if (!ch) s.style.width = "0px";
  return s;
}

function settle(el: HTMLElement, word: string) {
  el.replaceChildren(
    ...word.split("").map((ch) => {
      const slot = document.createElement("span");
      slot.className = "wall-slot";
      const col = document.createElement("span");
      col.className = "wall-col";
      col.append(charEl(ch));
      slot.append(col);
      return slot;
    }),
  );
}
