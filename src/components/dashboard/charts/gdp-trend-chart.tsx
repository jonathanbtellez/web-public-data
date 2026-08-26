"use client";

import {
  CartesianGrid,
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
import { formatBillions } from "@/lib/formatters";
import { chartTooltipStyle } from "@/lib/chart-styles";
import { ExportDataButton } from "../export-data-button";

interface GdpTrendChartProps {
  data: { year: number; value: number }[];
}

export function GdpTrendChart({ data }: GdpTrendChartProps) {
  const exportRows = data.map((d) => ({
    año: d.year,
    valor_mil_millones_cop: d.value,
  }));

  return (
    <Card>
      <CardHeader className="flex flex-row items-start justify-between gap-4">
        <div>
          <CardTitle>Tendencia del PIB</CardTitle>
          <CardDescription>
            Evolución histórica según filtros seleccionados
          </CardDescription>
        </div>
        <ExportDataButton filename="pib-tendencia.csv" rows={exportRows} />
      </CardHeader>
      <CardContent>
        <div
          role="img"
          aria-label="Gráfico de líneas de tendencia histórica del PIB"
          className="h-72 w-full"
        >
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={data} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
              <XAxis dataKey="year" tick={{ fontSize: 11 }} />
              <YAxis
                tick={{ fontSize: 11 }}
                tickFormatter={(v) => `${(v / 1000).toFixed(0)}k`}
              />
              <Tooltip
                formatter={(value) => [
                  formatBillions(Number(value ?? 0)),
                  "PIB",
                ]}
                labelFormatter={(label) => `Año: ${label}`}
                contentStyle={chartTooltipStyle}
              />
              <Line
                type="monotone"
                dataKey="value"
                stroke="var(--color-chart-3)"
                strokeWidth={2}
                dot={{ r: 4 }}
                name="PIB"
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
}
