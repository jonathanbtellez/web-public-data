"use client";

import { useMemo, useState } from "react";
import type { DashboardData, DashboardFilters } from "@/types/soda";
import { getDefaultFilters } from "@/lib/api/queries";
import {
  aggregateGdpByDepartment,
  aggregateGdpBySector,
  aggregateGdpTrend,
  filterExportsByYear,
  filterGdpData,
} from "@/lib/dashboard-utils";
import { GlobalFilters } from "./global-filters";
import { KpiCards } from "./kpi-cards";
import { GdpByDepartmentChart } from "./charts/gdp-bar-chart";
import { SectorDistributionChart } from "./charts/sector-pie-chart";
import { ExportsTrendChart } from "./charts/exports-line-chart";
import { GdpTrendChart } from "./charts/gdp-trend-chart";

interface DashboardProps {
  data: DashboardData;
}

export function Dashboard({ data }: DashboardProps) {
  const [filters, setFilters] = useState<DashboardFilters>(() =>
    getDefaultFilters(data.filterOptions),
  );

  const filteredGdp = useMemo(
    () => filterGdpData(data.gdp, filters),
    [data.gdp, filters],
  );

  const departmentData = useMemo(
    () => aggregateGdpByDepartment(filteredGdp),
    [filteredGdp],
  );

  const sectorData = useMemo(
    () => aggregateGdpBySector(filteredGdp),
    [filteredGdp],
  );

  const trendData = useMemo(
    () =>
      aggregateGdpTrend(data.gdp, {
        department: filters.department,
        sector: filters.sector,
      }),
    [data.gdp, filters.department, filters.sector],
  );

  const exportsData = useMemo(
    () => filterExportsByYear(data.exports, filters.year),
    [data.exports, filters.year],
  );

  return (
    <div className="space-y-6">
      <KpiCards kpis={data.kpis} />

      <GlobalFilters
        options={data.filterOptions}
        filters={filters}
        onChange={setFilters}
      />

      <div className="grid gap-6 lg:grid-cols-2">
        <GdpByDepartmentChart data={departmentData} year={filters.year} />
        <SectorDistributionChart data={sectorData} year={filters.year} />
        <ExportsTrendChart data={exportsData} year={filters.year} />
        <GdpTrendChart data={trendData} />
      </div>
    </div>
  );
}
