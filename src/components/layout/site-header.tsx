import { BarChart3 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { ThemeToggle } from "./theme-toggle";

export function SiteHeader() {
  return (
    <header className="border-b bg-card">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-6 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
        <div className="flex items-start gap-3">
          <div
            className="rounded-lg bg-primary p-2.5 text-primary-foreground"
            aria-hidden="true"
          >
            <BarChart3 className="size-6" />
          </div>
          <div>
            <h1 className="text-xl font-bold tracking-tight sm:text-2xl">
              Datos Abiertos Colombia
            </h1>
            <p className="text-sm text-muted-foreground">
              Visualización interactiva de indicadores económicos gubernamentales
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <ThemeToggle />
          <Badge variant="secondary">datos.gov.co</Badge>
          <Separator orientation="vertical" className="hidden h-5 sm:block" />
          <span className="hidden text-xs text-muted-foreground sm:inline">
            Fuente: API SODA — DANE / DNP
          </span>
        </div>
      </div>
    </header>
  );
}
