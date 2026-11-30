"use client";

import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";
import { AXIS, GRID_STROKE, TOOLTIP } from "./chart-theme";

interface BarChartSimpleProps {
  // Recharts is loosely typed internally; we accept any record-shaped row.
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  data: readonly any[];
  xKey: string;
  yKey: string;
  /** Nom de la série dans l'infobulle. */
  name?: string;
  color?: string;
  height?: number;
}

export function BarChartSimple({
  data,
  xKey,
  yKey,
  name,
  color = "#FFB01F",
  height = 220,
}: BarChartSimpleProps) {
  return (
    <ResponsiveContainer width="100%" height={height}>
      <BarChart data={data} margin={{ top: 12, right: 12, left: 0, bottom: 0 }}>
        <CartesianGrid stroke={GRID_STROKE} vertical={false} />
        <XAxis
          dataKey={xKey}
          {...AXIS}
        />
        <YAxis
          {...AXIS}
          width={32}
          allowDecimals={false}
        />
        <Tooltip
          {...TOOLTIP}
          cursor={{ fill: "rgba(255, 87, 34, 0.08)" }}
        />
        <Bar dataKey={yKey} name={name} fill={color} radius={[6, 6, 0, 0]} />
      </BarChart>
    </ResponsiveContainer>
  );
}
