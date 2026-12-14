import { useEffect, useState } from "react";
import { pad2 } from "@/drops";
import { cn } from "@/lib/utils";

/**
 * Counts down to the configured launch time. With no launch time it says the
 * date is not announced; it never invents or resets a deadline.
 */
export function Countdown({
  launchAt,
  className,
}: {
  launchAt: string | null;
  className?: string;
}) {
  const target = launchAt ? Date.parse(launchAt) : NaN;
  const [now, setNow] = useState<number | null>(null);

  useEffect(() => {
    if (Number.isNaN(target)) return;
    setNow(Date.now());
    const id = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(id);
  }, [target]);

  if (Number.isNaN(target)) {
    return <p className={cn("label-xs text-ink/75", className)}>Launch date to be announced</p>;
  }

  const date = new Date(target);
  const label = date.toLocaleString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
    timeZoneName: "short",
  });

  // Before hydration, show the date only, so server and client markup agree.
  if (now === null) {
    return <p className={cn("label-xs text-ink/75", className)}>Opens {label}</p>;
  }

  const left = Math.max(0, target - now);
  const d = Math.floor(left / 86_400_000);
  const h = Math.floor((left / 3_600_000) % 24);
  const m = Math.floor((left / 60_000) % 60);
  const s = Math.floor((left / 1000) % 60);

  return (
    <div className={cn("flex flex-col gap-1", className)}>
      <p className="label-xs text-ink/75">Opens {label}</p>
      <p className="font-head tabular text-2xl text-ink" role="timer" aria-live="off">
        {d > 0 ? `${d}d ` : ""}
        {pad2(h)}:{pad2(m)}:{pad2(s)}
      </p>
    </div>
  );
}
