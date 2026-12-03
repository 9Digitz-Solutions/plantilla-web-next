import { ReactNode } from "react";
import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { getPathname } from "@/i18n/routing";
import { site } from "@/src/config/site";

type Props = {
  children: ReactNode;
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({
  params,
}: Props): Promise<Metadata> {
  const { locale } = await params;

  const t = await getTranslations({
    locale,
    namespace: "meta",
  });

  const path = "/politica/privacitat";

  const localizedPath = getPathname({
    locale,
    href: path,
  });

  const languages = {
    ca: `${site.url}${getPathname({
      locale: "ca",
      href: path,
    })}`,
    es: `${site.url}${getPathname({
      locale: "es",
      href: path,
    })}`,
    en: `${site.url}${getPathname({
      locale: "en",
      href: path,
    })}`,
    fr: `${site.url}${getPathname({
      locale: "fr",
      href: path,
    })}`,
    "x-default": `${site.url}${getPathname({
      locale: "ca",
      href: path,
    })}`,
  };

  return {
    metadataBase: new URL(site.url),

    title: t("t_politica"),
    description: t("d_politica"),

    alternates: {
      canonical: `${site.url}${localizedPath}`,
      languages,
    },

    openGraph: {
      title: t("t_politica"),
      description: t("d_politica"),
      url: `${site.url}${localizedPath}`,
      type: "website",
      locale,
      alternateLocale: ["ca", "es", "en", "fr"].filter(
        (item) => item !== locale
      ),
      images: [
        {
          url: site.image,
          width: 1200,
          height: 630,
          alt: t("t_politica"),
        },
      ],
    },

    twitter: {
      card: "summary_large_image",
      title: t("t_politica"),
      description: t("d_politica"),
      images: [site.image],
    },
  };
}

export default async function LocaleLayout({
  children,
}: Props) {
  return <>{children}</>;
}