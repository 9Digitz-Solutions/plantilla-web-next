
import { NextIntlClientProvider } from "next-intl";
import { getTranslations } from "next-intl/server";
import { ReactNode } from "react";
import type { Metadata } from "next";
import Header from "@/src/components/Header";
import Footer from "@/src/components/Footer";
import { CookieProvider } from "@/src/components/cookies/CookieProvider";
import CookiePreferencesModal from "@/src/components/cookies/CookiePreferencesModal";
import CookieBanner from "@/src/components/cookies/CookieBanner";
import FloatingActions from "@/src/components/FloatingActions";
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

  const languages = {
    ca: `${site.url}/ca`,
    es: `${site.url}/es`,
    en: `${site.url}/en`,
    fr: `${site.url}/fr`,
    "x-default": `${site.url}/ca`,
  };

  return {
    metadataBase: new URL(site.url),

    alternates: {
      canonical: `${site.url}/${locale}`,
      languages,
    },

    title: t("t_home"),
    description: t("d_home"),

    openGraph: {
      title: t("t_home"),
      description: t("d_home"),
      url: `${site.url}/${locale}`,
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
          alt: t("t_home"),
        },
      ],
    },

    twitter: {
      card: "summary_large_image",
      title: t("t_home"),
      description: t("d_home"),
      images: [site.image],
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
    <div lang={locale}>
      <NextIntlClientProvider locale={locale} messages={messages}>
        <CookieProvider>
          <Header />
          <FloatingActions />

          <main className="min-h-screen">
            {children}
          </main>

          <Footer />

          <CookieBanner />
          <CookiePreferencesModal />
        </CookieProvider>
      </NextIntlClientProvider>
    </div>
  );
}
