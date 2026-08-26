import { Dashboard } from "@/components/dashboard/dashboard";
import { getDashboardData } from "@/lib/api/queries";

export default async function HomePage() {
  const data = await getDashboardData();

  return (
    <>
      <section className="mb-8">
        <h2 className="text-lg font-semibold text-foreground">
          Tablero económico nacional
        </h2>
        <p className="mt-1 max-w-2xl text-sm text-muted-foreground">
          Explore el Producto Interno Bruto, exportaciones e indicadores de
          coyuntura económica. Use los filtros para analizar la información por
          año, departamento y sector.
        </p>
      </section>

      <Dashboard data={data} />
    </>
  );
}
