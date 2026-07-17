import { defineRouting } from 'next-intl/routing';
import { createNavigation } from 'next-intl/navigation';

export const routing = defineRouting({
  locales: ['en', 'es', 'fr', 'ca'],
  defaultLocale: 'ca'
});

export const { Link, redirect, usePathname, useRouter, getPathname } =
  createNavigation(routing);
