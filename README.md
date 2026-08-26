# Datos Abiertos Colombia

Plataforma web interactiva para visualizar indicadores económicos de datos abiertos gubernamentales de Colombia ([datos.gov.co](https://www.datos.gov.co)).

## Tech Stack

- **Next.js 16** (App Router) + **TypeScript**
- **Tailwind CSS** + **shadcn/ui**
- **Recharts** para visualizaciones
- API **SODA** (Socrata) de datos.gov.co

## Inicio rápido

```bash
npm install
npm run dev
```

Abra [http://localhost:3000](http://localhost:3000) en su navegador.

## Arquitectura

```
src/
├── app/                    # Rutas (App Router)
├── components/
│   ├── dashboard/          # Tablero, KPIs, gráficos, filtros
│   ├── layout/             # Header y estructura
│   └── ui/                 # Componentes shadcn/ui
├── lib/
│   ├── api/                # Cliente SODA, normalizadores, queries
│   ├── constants.ts        # IDs de datasets y configuración
│   ├── dashboard-utils.ts  # Filtrado y agregación de datos
│   └── formatters.ts       # Formateo para visualización
└── types/
    └── soda.ts             # Tipos de la API y datos normalizados
```

## Datasets consumidos

| Dataset | ID | Descripción |
|---------|-----|-------------|
| PIB Departamental | `kgyi-qc7j` | PIB por departamento, sector y actividad |
| Exportaciones NME | `vwqt-xc3z` | Exportaciones no minero-energéticas |
| Indicadores económicos | `m5ti-ecrw` | Desempleo, inflación, crecimiento PIB |

## Despliegue

Desplegable en [Vercel](https://vercel.com) sin configuración adicional.

```bash
npm run build
```

## Licencia

Los datos provienen de datos.gov.co bajo licencia Creative Commons. El código de esta plataforma es de uso libre.
