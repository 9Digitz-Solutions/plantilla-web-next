import { ReactNode } from 'react';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'HOMELLAR - Política de Seguretat',
  description: 'Coneix les polítiques de la immobiliària de confiança al Maresme',
  alternates: {
    canonical: '/politica/seguretat',
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: 'HOMELLAR - Política de Seguretat',
    description: 'Coneix les polítiques de la immobiliària de confiança al Maresme',
  },
  twitter: {
    card: 'summary_large_image',
  },
};

export default async function LocaleLayout({
  children,
}: {
  children: ReactNode;
}) {

  return (<>{children}</>);
}