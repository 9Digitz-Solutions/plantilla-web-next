import { NextIntlClientProvider } from "next-intl";
import { getTranslations } from "next-intl/server";
import { ReactNode } from "react";
import type { Metadata } from "next";
import Header from "@/src/components/Header";
import Footer from "@/src/components/Footer";
import { CookieProvider } from "@/src/components/cookies/CookieProvider";
import CookiePreferencesModal from "@/src/components/cookies/CookiePreferencesModal";
import CookieBanner from "@/src/components/cookies/CookieBanner";

type Props = {
  children: ReactNode;
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({
  params,
}: Props): Promise<Metadata> {
  const { locale } = await params;
  const path = "/";
  const t = await getTranslations({
    locale,
    namespace: "meta",
  });

  return {
  metadataBase: new URL("https://posardomini.com"),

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

  title: t("t_home"),
  description: t("d_home"),

  
  openGraph: {
    title: t("t_home"),
    description: t("d_home"),
    images: [
      {
        url: "/IMATGE PER XARXES.jpg",
        width: 1200,
        height: 630,
        alt: t("t_home"),
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: t("t_home"),
    description: t("d_home"),
    images: ["/IMATGE PER XARXES.jpg"],
  },
};
}

export default async function LocaleLayout({
  children,
  params,
}: Props) {
  const { locale } = await params;
  const messages = (await import(`@/messages/${locale}.json`)).default;

  return (
    <html lang={locale}>
      <body className="bg-white text-black">
        <NextIntlClientProvider locale={locale} messages={messages}>
          <CookieProvider>
            <Header />
            <main className="min-h-screen">{children}</main>
            <Footer />
            <CookieBanner />
            <CookiePreferencesModal />
          </CookieProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}