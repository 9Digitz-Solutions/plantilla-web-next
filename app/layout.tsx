import './globals.css';

import { ReactNode } from 'react';
import { Libre_Franklin } from 'next/font/google';
import { getLocale } from "next-intl/server";

const libreFranklin = Libre_Franklin({
subsets: ['latin'],
display: 'swap',
});

export default async function RootLayout({
children,
}: {
children: ReactNode;
}) {
  const locale = await getLocale();
return ( 
<html lang={locale}> 
  <body className={libreFranklin.className}>{children} </body> 
</html>
);
}
