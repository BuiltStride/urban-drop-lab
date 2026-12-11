import { AnimatePresence, motion } from "framer-motion";
import { useBag } from "@/lib/bag";
import { cn } from "@/lib/utils";

export function BagButton({ className }: { className?: string }) {
  const { count, openBag } = useBag();

  return (
    <button
      type="button"
      onClick={openBag}
      aria-label={count === 0 ? "Open bag, empty" : `Open bag, ${count} items`}
      className={cn(
        "label-xs group flex cursor-pointer items-center gap-2 text-muted-foreground transition-colors hover:text-foreground",
        className,
      )}
    >
      <span>Bag</span>
      <span
        className={cn(
          "relative flex h-5 min-w-5 items-center justify-center overflow-hidden rounded-full border px-1.5 transition-colors",
          count > 0
            ? "border-accent/70 bg-accent/15 text-foreground"
            : "border-border/80 text-muted-foreground/70",
        )}
      >
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span
            key={count}
            initial={{ y: -9, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 9, opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="font-mono text-[10px] tracking-normal"
          >
            {count}
          </motion.span>
        </AnimatePresence>
      </span>
    </button>
  );
}
