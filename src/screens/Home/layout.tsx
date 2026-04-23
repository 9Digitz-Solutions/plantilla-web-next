import { Providers } from "@/src/common/config";

export default function HomeLayout({ children }: { children: React.ReactNode;}) {

  return (
    <html suppressHydrationWarning>
      <body>
          <Providers>{children}</Providers>
      </body>
    </html>
  );
}