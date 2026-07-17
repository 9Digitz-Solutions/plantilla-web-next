// app/sitemap.ts
import { MetadataRoute } from "next";

const baseUrl = "https://posardomini.com";

const routes = {
  ca: [
    "",
    "/qui-som",
    "/serveis",
    "/contacte",
    "/treballa-amb-nosaltres",
    "/productes",
    "/politica",
    "/politica/cookies",
    "/politica/avis-legal",
    "/politica/privacitat",
    "/politica/seguretat",
  ],

  es: [
    "",
    "/quienes-somos",
    "/servicios",
    "/contacto",
    "/trabaja-con-nosotros",
    "/productos",
    "/politica",
    "/politica/cookies",
    "/politica/aviso-legal",
    "/politica/privacidad",
    "/politica/seguridad",
  ],

  en: [
    "",
    "/about-us",
    "/services",
    "/contact",
    "/work-with-us",
    "/products",
    "/policy",
    "/policy/cookies",
    "/policy/legal-notice",
    "/policy/privacy",
    "/policy/security",
  ],

  fr: [
    "",
    "/qui-sommes",
    "/services",
    "/contact",
    "/travaillez-avec-nous",
    "/produits",
    "/politique",
    "/politique/cookies",
    "/politique/mentions-legales",
    "/politique/confidentialite",
    "/politique/securite",
  ],
} as const;

export default function sitemap(): MetadataRoute.Sitemap {
  return Object.entries(routes).flatMap(([locale, paths]) =>
    paths.map((path) => ({
      url: `${baseUrl}/${locale}${path}`,
      lastModified: new Date(),
      changeFrequency: path === "" ? "weekly" : "monthly",
      priority: path === "" ? 1 : 0.8,
    }))
  );
}