// src/components/seo/HomeSchema.tsx

"use client";

import { site } from "@/src/config/site";
import { useLocale, useTranslations } from "next-intl";

export default function HomeSchema() {
  const locale = useLocale();
  const t = useTranslations("schema");

  const pageUrl = `${site.url}/${locale}`;

  const organizationId = `${site.url}/${site.ids.organization}`;
  const websiteId = `${site.url}/${site.ids.website}`;
  const webpageId = `${pageUrl}${site.ids.webpage}`;

  const hasAddress =
    site.address.streetAddress ||
    site.address.postalCode ||
    site.address.addressLocality ||
    site.address.addressRegion ||
    site.address.addressCountry;

  const hasGeoCoordinates =
    typeof site.location.latitude === "number" &&
    typeof site.location.longitude === "number";

  const organization = {
    "@type": site.businessType,
    "@id": organizationId,
    name: site.name,
    description: t("home_description"),
    url: site.url,
    logo: site.logo,

    ...(site.image && {
      image: site.image,
    }),

    ...(site.contact.telephone && {
      telephone: site.contact.telephone,
    }),

    ...(site.contact.email && {
      email: site.contact.email,
    }),

    ...(hasAddress && {
      address: {
        "@type": "PostalAddress",

        ...(site.address.streetAddress && {
          streetAddress: site.address.streetAddress,
        }),

        ...(site.address.postalCode && {
          postalCode: site.address.postalCode,
        }),

        ...(site.address.addressLocality && {
          addressLocality: site.address.addressLocality,
        }),

        ...(site.address.addressRegion && {
          addressRegion: site.address.addressRegion,
        }),

        ...(site.address.addressCountry && {
          addressCountry: site.address.addressCountry,
        }),
      },
    }),

    ...(hasGeoCoordinates && {
      geo: {
        "@type": "GeoCoordinates",
        latitude: site.location.latitude,
        longitude: site.location.longitude,
      },
    }),

    ...(site.areaServed && {
      areaServed: site.areaServed,
    }),

    ...(site.social.length > 0 && {
      sameAs: site.social,
    }),
  };

  const schema = {
    "@context": "https://schema.org",

    "@graph": [
      organization,

      {
        "@type": "WebPage",
        "@id": webpageId,
        url: pageUrl,
        name: site.name,
        description: t("home_description"),

        mainEntity: {
          "@id": organizationId,
        },

        isPartOf: {
          "@id": websiteId,
        },
      },

      {
        "@type": "WebSite",
        "@id": websiteId,
        url: site.url,
        name: site.name,

        publisher: {
          "@id": organizationId,
        },
      },
    ],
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