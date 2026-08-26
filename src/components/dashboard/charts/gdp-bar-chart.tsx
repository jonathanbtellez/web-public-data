"use client";

import {
  Bar,
  BarChart,
  CartesianGrid,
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

interface GdpByDepartmentChartProps {
  data: { department: string; value: number }[];
  year: number;
}

export function GdpByDepartmentChart({ data, year }: GdpByDepartmentChartProps) {
  const exportRows = data.map((d) => ({
    departamento: d.department,
    valor_mil_millones_cop: d.value,
    año: year,
  }));

  return (
    <Card>
      <CardHeader className="flex flex-row items-start justify-between gap-4">
        <div>
          <CardTitle>PIB por departamento</CardTitle>
          <CardDescription>
            Top 10 departamentos en {year} (mil millones COP)
          </CardDescription>
        </div>
        <ExportDataButton
          filename={`pib-departamentos-${year}.csv`}
          rows={exportRows}
        />
      </CardHeader>
      <CardContent>
        <div
          role="img"
          aria-label={`Gráfico de barras del PIB por departamento en ${year}`}
          className="h-72 w-full"
        >
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data} margin={{ top: 8, right: 8, left: 0, bottom: 48 }}>
              <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
              <XAxis
                dataKey="department"
                tick={{ fontSize: 11 }}
                angle={-35}
                textAnchor="end"
                interval={0}
                height={70}
              />
              <YAxis
                tick={{ fontSize: 11 }}
                tickFormatter={(v) => `${(v / 1000).toFixed(0)}k`}
              />
              <Tooltip
                formatter={(value) => [
                  formatBillions(Number(value ?? 0)),
                  "PIB",
                ]}
                labelFormatter={(label) => `Departamento: ${label}`}
                contentStyle={chartTooltipStyle}
              />
              <Bar
                dataKey="value"
                fill="var(--color-chart-1)"
                radius={[4, 4, 0, 0]}
                name="PIB"
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
}
