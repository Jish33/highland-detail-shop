import { useEffect, useState } from "react";

import { cn } from "@/lib/utils";
import { formatDayHours, getShopStatus, weeklyHours, type ShopStatus } from "@/lib/hours";

// The visitor's clock is only known in the browser, so the status appears after the page loads.
function useShopStatus(): ShopStatus | null {
  const [status, setStatus] = useState<ShopStatus | null>(null);
  useEffect(() => {
    const update = () => setStatus(getShopStatus(new Date()));
    update();
    const timer = window.setInterval(update, 60_000);
    return () => window.clearInterval(timer);
  }, []);
  return status;
}

export function OpenStatus({ className }: { className?: string }) {
  const status = useShopStatus();
  if (!status) return <span className={cn("inline-block h-6", className)} aria-hidden="true" />;
  return (
    <span
      data-testid="open-status"
      className={cn("inline-flex h-6 items-center gap-2 text-sm font-medium", className)}
    >
      <span
        aria-hidden="true"
        className={cn(
          "size-2 rounded-full",
          status.isOpen ? "bg-primary-glow shadow-glow" : "bg-muted-foreground/60",
        )}
      />
      {status.label}
    </span>
  );
}

// Monday first, the way the shop lists its week.
const ORDER = [1, 2, 3, 4, 5, 6, 0];

export function HoursList({ className }: { className?: string }) {
  const status = useShopStatus();
  return (
    <dl className={cn("divide-y", className)}>
      {ORDER.map((index) => {
        const hours = weeklyHours[index];
        if (!hours) return null;
        const today = status?.dayIndex === index;
        return (
          <div
            key={hours.day}
            className={cn(
              "flex items-baseline justify-between gap-4 py-2.5",
              today ? "text-foreground" : "text-muted-foreground",
            )}
          >
            <dt className="flex items-center gap-2 font-medium">
              {hours.day}
              {today ? (
                <span className="bg-gradient-primary px-1.5 py-0.5 font-display text-xs font-semibold tracking-widest text-primary-foreground uppercase">
                  Today
                </span>
              ) : null}
            </dt>
            <dd className="tabular-nums">{formatDayHours(hours)}</dd>
          </div>
        );
      })}
    </dl>
  );
}
