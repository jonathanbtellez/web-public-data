/** Respuestas crudas de la API SODA (datos.gov.co) */

export interface RawGdpRecord {
  a_o: string;
  actividad: string;
  sector: string;
  tipo_de_precios: string;
  c_digo_departamento_divipola: string;
  departamento: string;
  valor_miles_de_millones_de: string;
}

export interface RawExportRecord {
  fecha: string;
  fecha_de_corte: string;
  valor_exportaciones_totales: string;
  valor_exportaciones_nme: string;
  exportaciones_de_servicios: string;
  valor_exportaciones_nme_1: string;
  valor_de_exportaciones_totales: string;
  valor_exportaciones_nme_2: string;
}

export interface RawIndicatorRecord {
  codigo: string;
  indicador: string;
  mes_no: string;
  a_o: string;
  mes: string;
  categoria: string;
  valor_original: string;
}

/** Datos normalizados para visualización */

export interface GdpRecord {
  year: number;
  activity: string;
  sector: string;
  priceType: string;
  departmentCode: string;
  department: string;
  valueBillions: number;
}

export interface ExportRecord {
  date: Date;
  totalExports: number;
  nonMiningExports: number;
  serviceExports: number;
}

export interface IndicatorRecord {
  code: string;
  name: string;
  month: number;
  year: number;
  monthLabel: string;
  category: string;
  value: number;
}

export interface FilterOptions {
  years: number[];
  departments: string[];
  sectors: string[];
}

export interface DashboardKpis {
  nationalGdp: number;
  unemploymentRate: number | null;
  inflationRate: number | null;
  latestExports: number | null;
  gdpYear: number;
}

export interface DashboardData {
  gdp: GdpRecord[];
  exports: ExportRecord[];
  indicators: IndicatorRecord[];
  filterOptions: FilterOptions;
  kpis: DashboardKpis;
}

export interface DashboardFilters {
  year: number;
  department: string;
  sector: string;
}
