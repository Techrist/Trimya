/** Habillage commun des graphiques (recharts n'accepte pas les classes CSS). */
export const AXIS = {
  stroke: "var(--color-text-dim)",
  fontSize: 11,
  tickLine: false,
  axisLine: false,
} as const;

export const GRID_STROKE = "var(--color-border)";

export const TOOLTIP = {
  contentStyle: {
    background: "var(--color-ink)",
    border: "none",
    borderRadius: 12,
    color: "var(--color-on-ink)",
    fontSize: 12,
  },
  itemStyle: { color: "var(--color-on-ink)" },
  labelStyle: { color: "var(--color-on-ink-muted)" },
} as const;
