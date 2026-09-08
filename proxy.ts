import createMiddleware from "next-intl/middleware";
import { NextRequest, NextResponse } from "next/server";
import { routing } from "./i18n/routing";

const intlMiddleware = createMiddleware(routing);

export default function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  const hasValidLocale = routing.locales.some(
    (locale) =>
      pathname === `/${locale}` ||
      pathname.startsWith(`/${locale}/`)
  );

  // Les rutes que ja tenen un locale funcionen amb next-intl
  if (hasValidLocale) {
    return intlMiddleware(request);
  }

  // Assets i fitxers públics: NO els redirigim
  const isPublicAsset =
    /\.(?:jpg|jpeg|png|gif|webp|svg|ico|avif|bmp|woff|woff2|ttf|otf|css|js|map|txt|xml|webmanifest)$/i.test(
      pathname
    );

  if (isPublicAsset) {
    return NextResponse.next();
  }

  // Peticions amb extensió no reconeguda, com:
  // /phpinfo.php
  // /wp-login.php
  // /server-status.php
  // es porten al locale per defecte i acabaran en 404
  const hasFileExtension = /\/[^/]+\.[^/]+$/.test(pathname);

  if (hasFileExtension) {
    const url = request.nextUrl.clone();

    url.pathname = `/${routing.defaultLocale}${pathname}`;

    return NextResponse.redirect(url);
  }

  // Rutes normals sense locale:
  // next-intl continua gestionant-les
  return intlMiddleware(request);
}

export const config = {
  matcher: ["/((?!api|trpc|_next|_vercel).*)"],
};