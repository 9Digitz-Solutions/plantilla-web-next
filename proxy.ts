import createMiddleware from 'next-intl/middleware';

export default createMiddleware({
  locales: ['ca', 'es', 'en', 'fr'],
  defaultLocale: 'ca'
});

export const config = {
  matcher: ['/', '/(ca|es|en|fr)/:path*']
};