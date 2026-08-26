import type { DashboardFilters, FilterOptions, ExportRecord, GdpRecord } from "@/types/soda";
import { ALL_DEPARTMENTS, ALL_SECTORS } from "@/lib/constants";

export function filterGdpData(
  data: GdpRecord[],
  filters: DashboardFilters,
): GdpRecord[] {
  return data.filter((record) => {
    if (record.year !== filters.year) return false;
    if (
      filters.department !== ALL_DEPARTMENTS &&
      record.department !== filters.department
    ) {
      return false;
    }
    if (filters.sector !== ALL_SECTORS && record.sector !== filters.sector) {
      return false;
    }
    return true;
  });
}

export function aggregateGdpByDepartment(data: GdpRecord[]) {
  const map = new Map<string, number>();

  for (const record of data) {
    map.set(
      record.department,
      (map.get(record.department) ?? 0) + record.valueBillions,
    );
  }

  return [...map.entries()]
    .map(([department, value]) => ({ department, value }))
    .sort((a, b) => b.value - a.value)
    .slice(0, 10);
}

export function aggregateGdpBySector(data: GdpRecord[]) {
  const map = new Map<string, number>();

  for (const record of data) {
    map.set(record.sector, (map.get(record.sector) ?? 0) + record.valueBillions);
  }

  return [...map.entries()].map(([sector, value]) => ({ sector, value }));
}

export function aggregateGdpTrend(
  data: GdpRecord[],
  filters: Pick<DashboardFilters, "department" | "sector">,
) {
  const filtered = data.filter((record) => {
    if (
      filters.department !== ALL_DEPARTMENTS &&
      record.department !== filters.department
    ) {
      return false;
    }
    if (filters.sector !== ALL_SECTORS && record.sector !== filters.sector) {
      return false;
    }
    return true;
  });

  const map = new Map<number, number>();

  for (const record of filtered) {
    map.set(record.year, (map.get(record.year) ?? 0) + record.valueBillions);
  }

  return [...map.entries()]
    .map(([year, value]) => ({ year, value }))
    .sort((a, b) => a.year - b.year);
}

export function filterExportsByYear(exports: ExportRecord[], year: number) {
  return exports.filter((e) => e.date.getFullYear() === year);
}

export function toCsv(rows: Record<string, string | number>[]): string {
  if (rows.length === 0) return "";

  const headers = Object.keys(rows[0]);
  const lines = [
    headers.join(","),
    ...rows.map((row) =>
      headers
        .map((header) => {
          const value = row[header];
          const stringValue = String(value);
          return stringValue.includes(",") ? `"${stringValue}"` : stringValue;
        })
        .join(","),
    ),
  ];

  return lines.join("\n");
}

export function downloadCsv(filename: string, content: string) {
  const blob = new Blob([content], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  link.click();
  URL.revokeObjectURL(url);
}
