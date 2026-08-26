"use client";

import {
  Cell,
  Legend,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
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

const SECTOR_COLORS = [
  "var(--color-chart-1)",
  "var(--color-chart-2)",
  "var(--color-chart-3)",
];

interface SectorDistributionChartProps {
  data: { sector: string; value: number }[];
  year: number;
}

export function SectorDistributionChart({
  data,
  year,
}: SectorDistributionChartProps) {
  const exportRows = data.map((d) => ({
    sector: d.sector,
    valor_mil_millones_cop: d.value,
    año: year,
  }));

  return (
    <Card>
      <CardHeader className="flex flex-row items-start justify-between gap-4">
        <div>
          <CardTitle>Distribución por sector</CardTitle>
          <CardDescription>
            Composición del PIB por sector en {year}
          </CardDescription>
        </div>
        <ExportDataButton
          filename={`pib-sectores-${year}.csv`}
          rows={exportRows}
        />
      </CardHeader>
      <CardContent>
        <div
          role="img"
          aria-label={`Gráfico circular de distribución del PIB por sector en ${year}`}
          className="h-72 w-full"
        >
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={data}
                dataKey="value"
                nameKey="sector"
                cx="50%"
                cy="50%"
                outerRadius={90}
                label={({ name, percent }) =>
                  `${name} (${((percent ?? 0) * 100).toFixed(0)}%)`
                }
                labelLine={false}
              >
                {data.map((_, index) => (
                  <Cell
                    key={`cell-${index}`}
                    fill={SECTOR_COLORS[index % SECTOR_COLORS.length]}
                  />
                ))}
              </Pie>
              <Tooltip
                formatter={(value) => [
                  formatBillions(Number(value ?? 0)),
                  "PIB",
                ]}
                contentStyle={chartTooltipStyle}
              />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
}
