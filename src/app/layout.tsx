import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { SiteHeader } from "@/components/layout/site-header";
import { ThemeProvider } from "@/components/providers/theme-provider";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Datos Abiertos Colombia | Tablero Económico",
  description:
    "Plataforma interactiva para visualizar indicadores económicos de datos abiertos gubernamentales de Colombia (datos.gov.co).",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="es"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="flex min-h-full flex-col bg-muted/30">
        <ThemeProvider>
          <SiteHeader />
          <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-8 sm:px-6 lg:px-8">
            {children}
          </main>
          <footer className="border-t bg-card py-4 text-center text-xs text-muted-foreground">
            <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              Datos provistos por{" "}
              <a
                href="https://www.datos.gov.co"
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-2 hover:text-foreground"
              >
                datos.gov.co
              </a>{" "}
              bajo licencia Creative Commons.
            </div>
            <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              by <a href="https://co.linkedin.com/in/jonatell" target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-foreground">Jonathan Binz Tellez Galindo</a>
            </div>
          </footer>
        </ThemeProvider>
      </body>
    </html>
  );
}
