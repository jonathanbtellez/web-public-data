"use client";

import {
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { formatYearMonth } from "@/lib/formatters";
import { chartTooltipStyle } from "@/lib/chart-styles";
import type { ExportRecord } from "@/types/soda";
import { ExportDataButton } from "../export-data-button";

interface ExportsTrendChartProps {
  data: ExportRecord[];
  year: number;
}

export function ExportsTrendChart({ data, year }: ExportsTrendChartProps) {
  const chartData = data.map((record) => ({
    period: formatYearMonth(record.date),
    total: record.totalExports,
    nonMining: record.nonMiningExports,
    services: record.serviceExports,
  }));

  const exportRows = chartData.map((d) => ({
    periodo: d.period,
    exportaciones_totales_m_usd: d.total,
    exportaciones_nme_m_usd: d.nonMining,
    servicios_m_usd: d.services,
  }));

  return (
    <Card>
      <CardHeader className="flex flex-row items-start justify-between gap-4">
        <div>
          <CardTitle>Evolución de exportaciones</CardTitle>
          <CardDescription>
            Exportaciones trimestrales en {year} (millones USD)
          </CardDescription>
        </div>
        <ExportDataButton
          filename={`exportaciones-${year}.csv`}
          rows={exportRows}
        />
      </CardHeader>
      <CardContent>
        <div
          role="img"
          aria-label={`Gráfico de líneas de exportaciones en ${year}`}
          className="h-72 w-full"
        >
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={chartData} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
              <XAxis dataKey="period" tick={{ fontSize: 11 }} />
              <YAxis tick={{ fontSize: 11 }} />
              <Tooltip
                formatter={(value, name) => {
                  const labels: Record<string, string> = {
                    total: "Exportaciones totales",
                    nonMining: "No minero-energéticas",
                    services: "Servicios",
                  };
                  return [
                    `${Number(value ?? 0).toLocaleString("es-CO")} M USD`,
                    labels[String(name)] ?? String(name),
                  ];
                }}
                contentStyle={chartTooltipStyle}
              />
              <Legend />
              <Line
                type="monotone"
                dataKey="total"
                stroke="var(--color-chart-1)"
                strokeWidth={2}
                dot={{ r: 3 }}
                name="Total"
              />
              <Line
                type="monotone"
                dataKey="nonMining"
                stroke="var(--color-chart-2)"
                strokeWidth={2}
                dot={{ r: 3 }}
                name="No minero-energéticas"
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
}
