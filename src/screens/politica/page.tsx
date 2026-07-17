'use client';

import Link from 'next/link';
import { useTranslations } from 'next-intl';
import Image from 'next/image';


export default function LegalSection() {
  const t = useTranslations('legal');

  return (
    <section className="w-full border-t border-white/10 bg-background py-16">
      <div className="mx-auto flex max-w-5xl flex-col items-center gap-10 px-6 text-center">

        {/* TITLE */}
        <div className="space-y-2">
          <h2 className="text-5xl font-semibold text-secondary">
            {t('title')}
          </h2>
          
          <p className="text-lg mt-10 text-black">
            {t('subtitle')}
          </p>
        </div>

        {/* BUTTONS */}
        <div className="flex flex-col items-center gap-8 sm:flex-row">

          <Link
            href="/politica/privacitat"
            className="
              rounded-full
              bg-secondary
              px-7 py-3
              text-lg font-medium text-white
              shadow-lg shadow-primary/20
              transition-all
              hover:scale-105 hover:shadow-primary/40
              active:scale-95
            "
          >
            {t('privacy')}
          </Link>

          <Link
            href="/politica/avis-legal"
            className="
              rounded-full
              bg-secondary
              px-7 py-3
              text-lg font-medium text-white
              shadow-lg shadow-primary/20
              transition-all
              hover:scale-105 hover:shadow-primary/40
              active:scale-95
            "
          >
            {t('legal_notice')}
          </Link>

          <Link
            href="/politica/seguretat"
            className="
              rounded-full
              bg-secondary
              px-7 py-3
              text-lg font-medium text-white
              shadow-lg shadow-primary/20
              transition-all
              hover:scale-105 hover:shadow-primary/40
              active:scale-95
            "
          >
            {t('security')}
          </Link>

          <Link
            href="/politica/cookies"
            className="
              rounded-full
              bg-secondary
              px-7 py-3
              text-lg font-medium text-white
              shadow-lg shadow-primary/20
              transition-all
              hover:scale-105 hover:shadow-primary/40
              active:scale-95
            "
          >
            {t('cookie')}
          </Link>

        </div>
      </div>


    </section>
  );
}