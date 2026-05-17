import type { MetadataRoute } from "next";

const baseUrl = "https://ersolucionesinformaticas.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    "",
    "/soluciones",
    "/sistema-pos-erp",
    "/sistema-restaurantes",
    "/sistema-gimnasios",
    "/sistema-citas-servicios",
    "/sistema-inventario",
    "/paginas-web-catalogos",
    "/sistemas-a-medida",
    "/automatizacion",
    "/contacto",
  ];

  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : route === "/contacto" ? 0.9 : 0.8,
  }));
}
