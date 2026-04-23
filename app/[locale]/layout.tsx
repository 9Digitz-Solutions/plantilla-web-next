import { NextIntlClientProvider } from 'next-intl';
import { ReactNode } from 'react';
import Header from '@/src/components/Header';
import Footer from '@/src/components/Footer';

export const metadata = {
  title: 'Project Template',
  description: 'Base project'
};

export default async function LocaleLayout({
  children,
  params
}: {
  children: ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const messages = (await import(`@/messages/${locale}.json`)).default;

  return (
    <html lang={locale}>
      <body className="bg-white text-black">
        <NextIntlClientProvider locale={locale} messages={messages}>
          <Header />
          <main className="min-h-screen">{children}</main>
          <Footer />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}