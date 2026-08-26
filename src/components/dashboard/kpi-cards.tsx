import { BarChart3, TrendingDown, TrendingUp, Ship } from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import type { DashboardKpis } from "@/types/soda";
import { formatBillions, formatPercent } from "@/lib/formatters";

interface KpiCardsProps {
  kpis: DashboardKpis;
}

const kpiConfig = [
  {
    key: "nationalGdp" as const,
    title: "PIB Nacional",
    description: (year: number) => `Total acumulado ${year}`,
    icon: BarChart3,
    format: (value: number) => formatBillions(value),
  },
  {
    key: "unemploymentRate" as const,
    title: "Tasa de Desempleo",
    description: () => "Último dato disponible",
    icon: TrendingDown,
    format: (value: number) => formatPercent(value),
  },
  {
    key: "inflationRate" as const,
    title: "Inflación (IPC)",
    description: () => "Variación porcentual mensual",
    icon: TrendingUp,
    format: (value: number) => formatPercent(value),
  },
  {
    key: "latestExports" as const,
    title: "Exportaciones",
    description: () => "Millones USD (último trimestre)",
    icon: Ship,
    format: (value: number) => `${value.toLocaleString("es-CO")} M USD`,
  },
];

export function KpiCards({ kpis }: KpiCardsProps) {
  return (
    <section
      aria-label="Indicadores económicos principales"
      className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4"
    >
      {kpiConfig.map(({ key, title, description, icon: Icon, format }) => {
        const value = kpis[key];
        const displayValue =
          value === null ? "Sin datos" : format(value as number);

        return (
          <Card key={key} className="border-l-4 border-l-primary">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <div className="space-y-1">
                <CardDescription>{title}</CardDescription>
                <CardTitle className="text-2xl font-bold tabular-nums">
                  {displayValue}
                </CardTitle>
              </div>
              <div
                className="rounded-lg bg-primary/10 p-2 text-primary"
                aria-hidden="true"
              >
                <Icon className="size-5" />
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-xs text-muted-foreground">
                {description(kpis.gdpYear)}
              </p>
            </CardContent>
          </Card>
        );
      })}
    </section>
  );
}
