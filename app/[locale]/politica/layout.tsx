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
const path = "/politica";

  return {
    title: t("t_politica"),
    description: t("d_politica"),
    
    alternates: {
    canonical: `/${locale}${path}`,
    languages: {
      ca: `https://posardomini.com/ca${path}`,
      es: `https://posardomini.com/es${path}`,
      en: `https://posardomini.com/en${path}`,
      fr: `https://posardomini.com/fr${path}`,
      "x-default": `https://posardomini.com/ca${path}`,
    },
    },
    
     openGraph: {
    title: t("t_politica"),
    description: t("d_politica"),
    images: [
      {
        url: "/POSAR FOTO XARXES.jpg",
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
    images: ["/POSAR FOTO XARXES.jpg"],
  },
  };
}

export default async function LocaleLayout({
  children,
}: Props) {
  return <>{children}</>;
}