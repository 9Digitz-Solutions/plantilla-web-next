"use client";

import { getPathname } from "@/i18n/routing";
import { site } from "@/src/config/site";
import { useLocale, useTranslations } from "next-intl";

export default function ContactSchema() {
  const locale = useLocale();
  const t = useTranslations("schema");

  const path = "/contacte";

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

    "@type": "ContactPage",
    "@id": webpageId,
    url: pageUrl,
    name: t("contact"),
    description: t("contact_description"),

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