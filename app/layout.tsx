import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "ER Soluciones Informáticas | Sistemas y software para negocios en Ecuador",
  description:
    "Desarrollo soluciones informáticas para negocios: sistemas POS/ERP, restaurantes, gimnasios, inventario, facturación electrónica, páginas web, catálogos digitales, automatización y software a medida en Ecuador.",
  keywords: [
    "soluciones informáticas Ecuador",
    "desarrollo de software para negocios",
    "sistemas POS en Ecuador",
    "sistemas para restaurantes",
    "sistemas para gimnasios",
    "software para tiendas",
    "sistema de inventario",
    "facturación electrónica Ecuador",
    "páginas web para negocios",
    "catálogos digitales Ecuador",
    "automatización de procesos",
    "sistemas empresariales a medida",
  ],
  authors: [{ name: "ER Soluciones Informáticas" }],
  creator: "ER Soluciones Informáticas",
  openGraph: {
    title: "ER Soluciones Informáticas | Software para negocios en Ecuador",
    description:
      "Sistemas, páginas web, catálogos digitales, automatización y soluciones informáticas para negocios que necesitan ordenar, vender, controlar y crecer.",
    locale: "es_EC",
    type: "website",
    siteName: "ER Soluciones Informáticas",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body className={inter.className}>{children}</body>
    </html>
  );
}
