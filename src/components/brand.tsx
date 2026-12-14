import { ACTIVE_DROP } from "@/drops";
import { cn } from "@/lib/utils";

/**
 * Text wordmark built from the config (`brand.wordmarkTop` / `wordmarkBottom`).
 * Replace with an SVG logo by dropping it in public/brand/ and swapping this
 * component's body; every placement uses <Wordmark />.
 */
export function Wordmark({
  className,
  size = "md",
}: {
  className?: string;
  size?: "sm" | "md" | "lg";
}) {
  const { wordmarkTop, wordmarkBottom } = ACTIVE_DROP.brand;
  return (
    <span className={cn("inline-flex flex-col items-center leading-none", className)}>
      <span
        className={cn(
          "font-display font-extrabold tracking-[0.04em]",
          size === "sm" && "text-[1.15rem]",
          size === "md" && "text-[1.45rem] md:text-[1.6rem]",
          size === "lg" && "text-[clamp(3rem,10vw,7rem)]",
        )}
      >
        {wordmarkTop}
      </span>
      <span
        className={cn(
          "font-sans font-semibold uppercase",
          size === "lg"
            ? "mt-[0.4em] text-[clamp(0.6rem,1.4vw,1rem)] tracking-[0.5em]"
            : "mt-[3px] text-[0.42rem] tracking-[0.42em]",
        )}
      >
        {wordmarkBottom}
      </span>
    </span>
  );
}
