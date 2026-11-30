import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Nunito_Sans, Montserrat } from "next/font/google";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { PaletteSwitcher } from "@/components/palette-switcher";
import { defaultPalette, paletteInitScript } from "@/lib/palettes";
import "./globals.css";

const nunitosans = Nunito_Sans({
  variable: "--font-nunito-sans",
  subsets: ["latin"],
});

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Palma del Río | Proyectos inmobiliarios en el sur",
    template: "%s | Palma del Río",
  },
  description:
    "Descubre lotes de playa, ciudad, campo y comerciales de Palma del Río en Arequipa y Moquegua. Conoce nuestros proyectos y encuentra tu próximo comienzo.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html
      lang="es-PE"
      className={nunitosans.variable + " " + montserrat.variable}
      data-palette={defaultPalette}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: paletteInitScript }} />
      </head>
      <body>
        <SiteHeader />
        {children}
        <SiteFooter />
        <PaletteSwitcher />
      </body>
    </html>
  );
}
