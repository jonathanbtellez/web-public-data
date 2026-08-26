import type {
  GdpRecord,
  ExportRecord,
  IndicatorRecord,
  RawExportRecord,
  RawGdpRecord,
  RawIndicatorRecord,
} from "@/types/soda";

export function parseNumeric(value: string | undefined | null): number {
  if (!value) return 0;
  const parsed = parseFloat(value.replace(",", "."));
  return Number.isFinite(parsed) ? parsed : 0;
}

export function normalizeGdpRecord(raw: RawGdpRecord): GdpRecord {
  return {
    year: parseInt(raw.a_o, 10),
    activity: raw.actividad,
    sector: raw.sector,
    priceType: raw.tipo_de_precios,
    departmentCode: raw.c_digo_departamento_divipola,
    department: raw.departamento,
    valueBillions: parseNumeric(raw.valor_miles_de_millones_de),
  };
}

export function normalizeExportRecord(raw: RawExportRecord): ExportRecord {
  return {
    date: new Date(raw.fecha),
    totalExports: parseNumeric(raw.valor_exportaciones_totales),
    nonMiningExports: parseNumeric(raw.valor_exportaciones_nme),
    serviceExports: parseNumeric(raw.exportaciones_de_servicios),
  };
}

export function normalizeIndicatorRecord(
  raw: RawIndicatorRecord,
): IndicatorRecord {
  return {
    code: raw.codigo,
    name: raw.indicador,
    month: parseInt(raw.mes_no, 10),
    year: parseInt(raw.a_o, 10),
    monthLabel: raw.mes,
    category: raw.categoria,
    value: parseNumeric(raw.valor_original),
  };
}
