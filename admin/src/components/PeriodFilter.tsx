"use client";

import { type Period, PERIOD_LABELS } from "@/lib/types";
import { cn } from "@/lib/cn";

interface PeriodFilterProps {
  value: Period;
  onChange: (p: Period) => void;
  options?: Period[];
}

const DEFAULT_OPTIONS: Period[] = ["today", "7d", "30d", "90d", "all"];

export function PeriodFilter({
  value,
  onChange,
  options = DEFAULT_OPTIONS,
}: PeriodFilterProps) {
  return (
    <div
      role="tablist"
      className="inline-flex max-w-full overflow-x-auto rounded-full border border-border bg-surface p-1"
    >
      {options.map((p) => (
        <button
          key={p}
          type="button"
          role="tab"
          aria-selected={value === p}
          onClick={() => onChange(p)}
          className={cn(
            "shrink-0 whitespace-nowrap rounded-full px-2.5 py-2 text-xs sm:px-3.5 font-semibold transition-colors",
            value === p
              ? "bg-ink text-on-ink"
              : "text-text-muted hover:text-text",
          )}
        >
          {PERIOD_LABELS[p]}
        </button>
      ))}
    </div>
  );
}
