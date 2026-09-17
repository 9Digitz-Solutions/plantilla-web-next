// src/components/seo/AboutSchema.tsx

"use client";

import { getPathname } from "@/i18n/routing";
import { site } from "@/src/config/site";
import { useLocale, useTranslations } from "next-intl";

export default function AboutSchema() {
  const locale = useLocale();
  const t = useTranslations("schema");

  const path = "/qui-som";

  const localizedPath = getPathname({
    locale,
    href: path,
  });

  const pageUrl = `${site.url}${localizedPath}`;

  const organizationId = `${site.url}/${site.ids.organization}`;
  const websiteId = `${site.url}/${site.ids.website}`;
  const webpageId = `${pageUrl}${site.ids.webpage}`;

  const schema = {
    "@context": "https://schema.org",

    "@type": "AboutPage",
    "@id": webpageId,
    url: pageUrl,
    name: t("about_tit"),
    description: t("about_desc"),

    mainEntity: {
      "@id": organizationId,
    },

    isPartOf: {
      "@id": websiteId,
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(schema),
      }}
    />
  );
}