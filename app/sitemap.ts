// app/sitemap.ts
import { MetadataRoute } from "next";

const baseUrl = "https://posardomini.com";

const locales = ["ca", "es", "en", "fr"];

const routes = [
  "",
  "/contact",
  "/qui-som",
  "/serveis",
];

export default function sitemap(): MetadataRoute.Sitemap {
  return locales.flatMap((locale) =>
    routes.map((route) => ({
      url: `${baseUrl}/${locale}${route}`,
      lastModified: new Date(),
      changeFrequency: route === "" ? "weekly" : "monthly",
      priority: route === "" ? 1 : 0.8,
    }))
  );
}
