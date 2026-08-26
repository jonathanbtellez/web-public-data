"use client";

import { AlertCircle, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

interface ErrorPageProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function ErrorPage({ error, reset }: ErrorPageProps) {
  return (
    <Card className="mx-auto max-w-lg border-destructive/30">
      <CardHeader className="text-center">
        <div
          className="mx-auto mb-2 flex size-12 items-center justify-center rounded-full bg-destructive/10 text-destructive"
          aria-hidden="true"
        >
          <AlertCircle className="size-6" />
        </div>
        <CardTitle>No pudimos cargar los datos</CardTitle>
        <CardDescription>
          La API de datos.gov.co no respondió correctamente. Esto puede deberse
          a una interrupción temporal del servicio gubernamental.
        </CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col items-center gap-4">
        <p className="text-center text-xs text-muted-foreground" role="alert">
          {error.message}
        </p>
        <Button onClick={reset} variant="outline">
          <RefreshCw className="size-4" aria-hidden="true" />
          Intentar de nuevo
        </Button>
      </CardContent>
    </Card>
  );
}
