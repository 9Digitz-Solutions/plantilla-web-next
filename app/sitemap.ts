// app/sitemap.ts

import type { MetadataRoute } from "next";
import { getPathname, routing } from "@/i18n/routing";
import { site } from "@/src/config/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const home = routing.locales.map((locale) => ({
    url: `${site.url}/${locale}`,
    changeFrequency: "weekly" as const,
    priority: 1,
  }));

  const pages = Object.keys(routing.pathnames).flatMap((pathname) =>
    routing.locales.map((locale) => ({
      url: `${site.url}${getPathname({
        locale,
        href: pathname as keyof typeof routing.pathnames,
      })}`,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    }))
  );

  return [...home, ...pages];
}