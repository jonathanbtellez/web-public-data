import { REVALIDATE_SECONDS } from "@/lib/constants";

export class SodaApiError extends Error {
  constructor(
    message: string,
    public readonly status?: number,
  ) {
    super(message);
    this.name = "SodaApiError";
  }
}

export async function fetchSoda<T>(
  endpoint: string,
  params?: Record<string, string>,
): Promise<T[]> {
  const url = new URL(endpoint);

  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      url.searchParams.set(key, value);
    });
  }

  const response = await fetch(url.toString(), {
    next: { revalidate: REVALIDATE_SECONDS },
  });

  if (!response.ok) {
    throw new SodaApiError(
      `Error al consultar datos.gov.co (${response.status})`,
      response.status,
    );
  }

  const data = await response.json();

  if (data?.error) {
    throw new SodaApiError(data.message ?? "Error desconocido de la API");
  }

  return data as T[];
}
