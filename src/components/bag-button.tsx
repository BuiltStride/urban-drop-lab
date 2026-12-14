import { useBag } from "@/lib/bag";
import { RollText } from "@/motion/primitives";
import { cn } from "@/lib/utils";

export function BagButton({ className }: { className?: string }) {
  const { count, openBag, hydrated } = useBag();
  const shown = hydrated ? count : 0;
  return (
    <button
      type="button"
      onClick={openBag}
      aria-label={shown === 0 ? "Bag, empty" : `Bag, ${shown} ${shown === 1 ? "item" : "items"}`}
      className={cn(
        "label-xs glass-press flex h-11 items-center gap-2 rounded-full pr-2.5 pl-5 text-ink",
        className,
      )}
    >
      <span>Bag</span>
      <span
        aria-hidden
        className={cn(
          "tabular inline-flex h-6 min-w-6 items-center justify-center rounded-full px-1.5 transition-colors duration-300",
          shown > 0 ? "bg-trim text-on-trim" : "bg-ink/15 text-ink",
        )}
      >
        <RollText value={String(shown)} />
      </span>
    </button>
  );
}
