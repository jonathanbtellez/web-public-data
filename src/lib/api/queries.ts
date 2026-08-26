import {
  ALL_DEPARTMENTS,
  ALL_SECTORS,
  DATASETS,
  DEFAULT_PRICE_TYPE,
  INDICATOR_NAMES,
  SODA_BASE_URL,
} from "@/lib/constants";
import type {
  DashboardData,
  DashboardKpis,
  FilterOptions,
  GdpRecord,
  RawExportRecord,
  RawGdpRecord,
  RawIndicatorRecord,
} from "@/types/soda";
import { fetchSoda } from "./soda-client";
import {
  normalizeExportRecord,
  normalizeGdpRecord,
  normalizeIndicatorRecord,
} from "./normalizers";

function buildGdpUrl(): string {
  return `${SODA_BASE_URL}/${DATASETS.GDP_DEPARTMENTAL}.json`;
}

function buildExportsUrl(): string {
  return `${SODA_BASE_URL}/${DATASETS.EXPORTS}.json`;
}

function buildIndicatorsUrl(): string {
  return `${SODA_BASE_URL}/${DATASETS.ECONOMIC_INDICATORS}.json`;
}

export async function fetchGdpData(): Promise<GdpRecord[]> {
  const raw = await fetchSoda<RawGdpRecord>(buildGdpUrl(), {
    $select:
      "a_o,actividad,sector,tipo_de_precios,c_digo_departamento_divipola,departamento,valor_miles_de_millones_de",
    $where: `tipo_de_precios='${DEFAULT_PRICE_TYPE}' AND a_o >= '2015'`,
    $limit: "50000",
  });
  return raw.map(normalizeGdpRecord);
}

export async function fetchExportsData() {
  const raw = await fetchSoda<RawExportRecord>(buildExportsUrl(), {
    $order: "fecha ASC",
    $limit: "5000",
  });
  return raw.map(normalizeExportRecord);
}

export async function fetchEconomicIndicators() {
  const indicatorFilter = [
    INDICATOR_NAMES.UNEMPLOYMENT,
    INDICATOR_NAMES.INFLATION,
    INDICATOR_NAMES.GDP_GROWTH,
  ]
    .map((name) => `indicador='${name}'`)
    .join(" OR ");

  const raw = await fetchSoda<RawIndicatorRecord>(buildIndicatorsUrl(), {
    $where: indicatorFilter,
    $order: "a_o DESC, mes_no DESC",
    $limit: "5000",
  });

  return raw.map(normalizeIndicatorRecord);
}

export function buildFilterOptions(gdp: GdpRecord[]): FilterOptions {
  const years = [...new Set(gdp.map((r) => r.year))].sort((a, b) => b - a);
  const departments = [
    ...new Set(gdp.map((r) => r.department)),
  ].sort((a, b) => a.localeCompare(b, "es"));
  const sectors = [...new Set(gdp.map((r) => r.sector))].sort((a, b) =>
    a.localeCompare(b, "es"),
  );

  return { years, departments, sectors };
}

export function computeKpis(
  gdp: GdpRecord[],
  indicators: Awaited<ReturnType<typeof fetchEconomicIndicators>>,
  exports: Awaited<ReturnType<typeof fetchExportsData>>,
): DashboardKpis {
  const latestYear = Math.max(...gdp.map((r) => r.year));
  const nationalGdp = gdp
    .filter((r) => r.year === latestYear)
    .reduce((sum, r) => sum + r.valueBillions, 0);

  const latestIndicator = (name: string) =>
    indicators.find((i) => i.name === name) ?? null;

  const unemployment = latestIndicator(INDICATOR_NAMES.UNEMPLOYMENT);
  const inflation = latestIndicator(INDICATOR_NAMES.INFLATION);
  const latestExport = exports.at(-1) ?? null;

  return {
    nationalGdp,
    unemploymentRate: unemployment?.value ?? null,
    inflationRate: inflation?.value ?? null,
    latestExports: latestExport?.totalExports ?? null,
    gdpYear: latestYear,
  };
}

export async function getDashboardData(): Promise<DashboardData> {
  const [gdp, exports, indicators] = await Promise.all([
    fetchGdpData(),
    fetchExportsData(),
    fetchEconomicIndicators(),
  ]);

  const filterOptions = buildFilterOptions(gdp);
  const kpis = computeKpis(gdp, indicators, exports);

  return { gdp, exports, indicators, filterOptions, kpis };
}

export function getDefaultFilters(filterOptions: FilterOptions) {
  return {
    year: filterOptions.years[0] ?? new Date().getFullYear(),
    department: ALL_DEPARTMENTS,
    sector: ALL_SECTORS,
  };
}
