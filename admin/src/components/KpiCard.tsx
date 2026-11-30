import { type LucideIcon } from "lucide-react";
import { cn } from "@/lib/cn";

interface KpiCardProps {
  label: string;
  value: string | number;
  hint?: string;
  icon?: LucideIcon;
  tone?: "primary" | "accent" | "success" | "neutral";
}

const TONE_ICON: Record<NonNullable<KpiCardProps["tone"]>, string> = {
  primary: "text-primary-ink",
  accent: "text-accent",
  success: "text-success",
  neutral: "text-text-dim",
};

export function KpiCard({
  label,
  value,
  hint,
  icon: Icon,
  tone = "primary",
}: KpiCardProps) {
  return (
    <div className="min-w-0 rounded-3xl border border-border bg-surface p-4 shadow-soft md:p-5">
      <div className="flex items-center gap-2">
        {Icon ? (
          <Icon aria-hidden className={cn("h-4 w-4 shrink-0", TONE_ICON[tone])} strokeWidth={2.4} />
        ) : null}
        <span className="text-sm font-medium text-text-muted">{label}</span>
      </div>
      <div className="font-display mt-3 break-words text-2xl font-bold tabular-nums tracking-tight text-text md:text-3xl">
        {value}
      </div>
      {hint ? (
        <div className="mt-1 line-clamp-2 text-xs text-text-dim">{hint}</div>
      ) : null}
    </div>
  );
}
