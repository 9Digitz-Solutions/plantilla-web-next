import { defineRouting } from 'next-intl/routing';
import { createNavigation } from 'next-intl/navigation';

export const routing = defineRouting({
  locales: ['en', 'es', 'fr', 'ca'],
  defaultLocale: 'ca',

  pathnames: {
    '/qui-som': {
      ca: '/qui-som',
      es: '/quienes-somos',
      en: '/about-us',
      fr: '/qui-sommes'
    },

    '/serveis': {
      ca: '/serveis',
      es: '/servicios',
      en: '/services',
      fr: '/services'
    },

    '/contacte': {
      ca: '/contacte',
      es: '/contacto',
      en: '/contact',
      fr: '/contact'
    },

    '/productes': {
      ca: '/productes',
      es: '/productos',
      en: '/products',
      fr: '/produits'
    },

    '/politica': {
      ca: '/politica',
      es: '/politica',
      en: '/policy',
      fr: '/politique'
    },
    '/politica/cookies': {
      ca: '/politica/cookies',
      es: '/politica/cookies',
      en: '/policy/cookies',
      fr: '/politique/cookies'
    },

    '/politica/avis-legal': {
      ca: '/politica/avis-legal',
      es: '/politica/aviso-legal',
      en: '/policy/legal-notice',
      fr: '/politique/mentions-legales'
    },

    '/politica/privacitat': {
      ca: '/politica/privacitat',
      es: '/politica/privacidad',
      en: '/policy/privacy',
      fr: '/politique/confidentialite'
    },

    '/politica/seguretat': {
      ca: '/politica/seguretat',
      es: '/politica/seguridad',
      en: '/policy/security',
      fr: '/politique/securite'
    }
  }
});

export const {
  Link,
  redirect,
  usePathname,
  useRouter,
  getPathname
} = createNavigation(routing);