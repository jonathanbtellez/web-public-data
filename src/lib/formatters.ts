const currencyFormatter = new Intl.NumberFormat("es-CO", {
  style: "currency",
  currency: "COP",
  notation: "compact",
  maximumFractionDigits: 1,
});

const numberFormatter = new Intl.NumberFormat("es-CO", {
  maximumFractionDigits: 2,
});

const percentFormatter = new Intl.NumberFormat("es-CO", {
  style: "percent",
  minimumFractionDigits: 1,
  maximumFractionDigits: 1,
});

export function formatBillions(value: number): string {
  return `${numberFormatter.format(value)} mil millones COP`;
}

export function formatCompactCurrency(value: number): string {
  return currencyFormatter.format(value * 1_000_000_000);
}

export function formatPercent(value: number): string {
  return `${numberFormatter.format(value)}%`;
}

export function formatMonthYear(year: number, month: number): string {
  const date = new Date(year, month - 1);
  return date.toLocaleDateString("es-CO", { month: "short", year: "numeric" });
}

export function formatYearMonth(date: Date): string {
  return date.toLocaleDateString("es-CO", { month: "short", year: "numeric" });
}
