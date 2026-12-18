
import { NextIntlClientProvider } from "next-intl";
import Header from "@/src/components/Header";
import Footer from "@/src/components/Footer";
import Error from "@/src/components/notfound";
import { routing } from "@/i18n/routing";

type Props = {
  params: Promise<{ locale?: string }>;
};

export default async function NotFound({ params }: Props) {
  const { locale: requestedLocale } = await params;

  const locale = routing.locales.includes(
    requestedLocale as (typeof routing.locales)[number]
  )
    ? requestedLocale!
    : routing.defaultLocale;

  const messages = (
    await import(`@/i18n/translations/${locale}.json`)
  ).default;

  return (
    <NextIntlClientProvider locale={locale} messages={messages}>
      <Header />
      <main className="min-h-screen">
        <Error />
      </main>
      <Footer />
    </NextIntlClientProvider>
  );
}
