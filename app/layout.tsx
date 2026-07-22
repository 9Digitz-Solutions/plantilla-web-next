import './globals.css';

import { ReactNode } from 'react';
import { Libre_Franklin } from 'next/font/google';

const libreFranklin = Libre_Franklin({
  subsets: ['latin'],
  variable: '--font-primary',
  display: 'swap',
});

export default function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <html>
      <body className={libreFranklin.variable}>
        {children}
      </body>
    </html>
  );
}