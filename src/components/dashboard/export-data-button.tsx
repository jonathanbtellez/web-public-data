"use client";

import { Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { downloadCsv, toCsv } from "@/lib/dashboard-utils";

interface ExportDataButtonProps {
  filename: string;
  rows: Record<string, string | number>[];
  label?: string;
}

export function ExportDataButton({
  filename,
  rows,
  label = "Exportar datos",
}: ExportDataButtonProps) {
  const handleExport = () => {
    const csv = toCsv(rows);
    if (!csv) return;
    downloadCsv(filename, csv);
  };

  return (
    <Button
      variant="outline"
      size="sm"
      onClick={handleExport}
      disabled={rows.length === 0}
      aria-label={label}
    >
      <Download className="size-4" aria-hidden="true" />
      {label}
    </Button>
  );
}
