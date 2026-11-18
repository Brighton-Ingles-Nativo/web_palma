import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Manrope, Newsreader } from "next/font/google";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { PaletteSwitcher } from "@/components/palette-switcher";
import { defaultPalette, paletteInitScript } from "@/lib/palettes";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
});

const newsreader = Newsreader({
  variable: "--font-newsreader",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Palma del Río | Proyectos inmobiliarios en el sur",
    template: "%s | Palma del Río",
  },
  description:
    "Explora proyectos de playa, ciudad y campo de Palma del Río en Arequipa y Moquegua.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html
      lang="es-PE"
      className={manrope.variable + " " + newsreader.variable}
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
