import { cn } from "@/lib/utils";

const TOKENS = ["SUDIV", "•", "LIMITED RUN", "•", "NO RESTOCKS", "•"];

function Sequence({ repeat }: { repeat: number }) {
  return (
    <div className="flex shrink-0 items-center">
      {Array.from({ length: repeat }).flatMap((_, block) =>
        TOKENS.map((token, i) => (
          <span
            key={`${block}-${i}`}
            className={cn("label-xs px-4 whitespace-nowrap", token === "•" && "px-0 opacity-55")}
          >
            {token}
          </span>
        )),
      )}
    </div>
  );
}

export function Ticker({
  className,
  speed = "normal",
}: {
  className?: string;
  speed?: "normal" | "fast";
}) {
  return (
    <div
      className={cn(
        "relative overflow-hidden border-y border-accent/40 bg-accent text-accent-foreground",
        className,
      )}
    >
      <div
        className={cn(
          "flex w-max items-center py-3",
          speed === "fast" ? "marquee-fast" : "marquee",
        )}
      >
        <Sequence repeat={4} />
        <Sequence repeat={4} />
      </div>
    </div>
  );
}
