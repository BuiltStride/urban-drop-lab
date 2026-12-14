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
        "label-xs -m-3 flex cursor-pointer items-center gap-2 p-3 text-ink/80 transition-colors hover:text-ink",
        className,
      )}
    >
      <span>Bag</span>
      <span
        aria-hidden
        className={cn(
          "tabular inline-flex h-5 min-w-5 items-center justify-center px-1 transition-colors duration-300",
          shown > 0 ? "bg-trim text-on-trim" : "border border-ink/35 text-ink/80",
        )}
      >
        <RollText value={String(shown)} />
      </span>
    </button>
  );
}
