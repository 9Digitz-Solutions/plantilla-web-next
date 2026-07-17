import { ReactNode } from "react";
import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";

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
const path = "/contact";

  return {
    title: t("t_contacte"),
    description: t("d_contacte"),
    
    alternates: {
    canonical: `/${locale}${path}`,
     languages: {
      ca: `https://POSAR DOMINI/ca${path}`,
      es: `https://POSAR DOMINI/es${path}`,
      en: `https://POSAR DOMINI/en${path}`,
      fr: `https://POSAR DOMINI/fr${path}`,
      "x-default": `https://POSAR DOMINI/ca${path}`,
    },
    },
    
   openGraph: {
    title: t("t_contacte"),
    description: t("d_contacte"),
    images: [
      {
        url: "/POSAR FOTO XARXES.jpg",
        width: 1200,
        height: 630,
        alt: t("t_contacte"),
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: t("t_contacte"),
    description: t("d_contacte"),
    images: ["/POSAR FOTO XARXES.jpg"],
  },
  };
}

export default async function LocaleLayout({
  children,
}: Props) {
  return <>{children}</>;
}