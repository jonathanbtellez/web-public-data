"use client";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { ALL_DEPARTMENTS, ALL_SECTORS } from "@/lib/constants";
import type { DashboardFilters, FilterOptions } from "@/types/soda";

interface GlobalFiltersProps {
  options: FilterOptions;
  filters: DashboardFilters;
  onChange: (filters: DashboardFilters) => void;
}

export function GlobalFilters({
  options,
  filters,
  onChange,
}: GlobalFiltersProps) {
  return (
    <section
      aria-label="Filtros del tablero"
      className="flex flex-col gap-4 rounded-xl border bg-card p-4 sm:flex-row sm:items-end"
    >
      <FilterSelect
        id="filter-year"
        label="Año"
        value={String(filters.year)}
        onValueChange={(value) =>
          onChange({ ...filters, year: Number(value) })
        }
        options={options.years.map((year) => ({
          value: String(year),
          label: String(year),
        }))}
      />

      <FilterSelect
        id="filter-department"
        label="Departamento"
        value={filters.department}
        onValueChange={(value) =>
          onChange({ ...filters, department: value })
        }
        options={[
          { value: ALL_DEPARTMENTS, label: "Todos los departamentos" },
          ...options.departments.map((d) => ({ value: d, label: d })),
        ]}
      />

      <FilterSelect
        id="filter-sector"
        label="Sector económico"
        value={filters.sector}
        onValueChange={(value) => onChange({ ...filters, sector: value })}
        options={[
          { value: ALL_SECTORS, label: "Todos los sectores" },
          ...options.sectors.map((s) => ({ value: s, label: s })),
        ]}
      />
    </section>
  );
}

function FilterSelect({
  id,
  label,
  value,
  onValueChange,
  options,
}: {
  id: string;
  label: string;
  value: string;
  onValueChange: (value: string) => void;
  options: { value: string; label: string }[];
}) {
  return (
    <div className="flex flex-1 flex-col gap-1.5">
      <label htmlFor={id} className="text-sm font-medium text-foreground">
        {label}
      </label>
      <Select
        value={value}
        onValueChange={(newValue) => {
          if (newValue) onValueChange(newValue);
        }}
      >
        <SelectTrigger id={id} className="w-full" aria-label={label}>
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {options.map((option) => (
            <SelectItem key={option.value} value={option.value}>
              {option.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}
