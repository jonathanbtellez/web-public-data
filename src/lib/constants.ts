export const SODA_BASE_URL = "https://www.datos.gov.co/resource";

export const DATASETS = {
  GDP_DEPARTMENTAL: "kgyi-qc7j",
  EXPORTS: "vwqt-xc3z",
  ECONOMIC_INDICATORS: "m5ti-ecrw",
} as const;

export const INDICATOR_NAMES = {
  UNEMPLOYMENT: "Tasa de Desempleo",
  INFLATION: "Índice de Precios al Consumidor. Variación Porcentual.",
  GDP_GROWTH: "Producto Interno Bruto. Tasa de Crecimiento Anual",
} as const;

export const DEFAULT_PRICE_TYPE = "PIB a precios corrientes";

export const ALL_DEPARTMENTS = "Todos los departamentos";
export const ALL_SECTORS = "Todos los sectores";

export const REVALIDATE_SECONDS = 3600;
