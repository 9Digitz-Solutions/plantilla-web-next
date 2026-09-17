// src/components/seo/BreadcrumbSchema.tsx

"use client";

import { getPathname, routing } from "@/i18n/routing";
import { site } from "@/src/config/site";
import { useLocale, useTranslations } from "next-intl";

type BreadcrumbSchemaProps = {
  items: Array<{
    key: string;
    url: keyof typeof routing.pathnames;
  }>;
};

export default function BreadcrumbSchema({
  items,
}: BreadcrumbSchemaProps) {
  const locale = useLocale();
  const t = useTranslations("schema");

  const breadcrumbItems = [
    {
      name: t("bread_home"),
      url: `${site.url}/${locale}`,
    },
    ...items.map((item) => ({
      name: t(item.key),
      url: `${site.url}${getPathname({
        locale,
        href: item.url,
      })}`,
    })),
  ];

  const schema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: breadcrumbItems.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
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