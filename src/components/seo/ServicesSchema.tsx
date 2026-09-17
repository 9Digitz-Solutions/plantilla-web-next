// src/components/seo/ServicesSchema.tsx

"use client";

import { getPathname } from "@/i18n/routing";
import { site } from "@/src/config/site";
import { useLocale, useTranslations } from "next-intl";

export default function ServicesSchema() {
  const locale = useLocale();
  const t = useTranslations("schema");

  const path = "/serveis";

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

    "@type": "CollectionPage",
    "@id": webpageId,
    url: pageUrl,
    name: t("services"),
    description: t("services_description"),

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