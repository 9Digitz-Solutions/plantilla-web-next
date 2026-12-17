import { useTranslations } from 'next-intl';
import { site } from '@/src/config/site';

export default function Seguretat() {
  const t = useTranslations('seguretat');

  const company = site.legalName;
  const email = site.contact.email;
  const version = site.legal.versionDate;

  return (
    <main className="min-h-screen bg-background text-foreground">
      <div className="mx-auto max-w-4xl px-6 py-20">

        {/* HEADER */}
        <header className="mb-12">
          <h1 className="text-4xl font-bold tracking-tight">
            {t('title')}
          </h1>
        </header>

        {/* SECTION 1 */}
        <section className="mb-10">
          <h2 className="text-2xl font-semibold mb-3">
            {t('titol_1')}
          </h2>
          <p className="text-secondary/80 leading-relaxed">
            {t('text_1', { company })}
          </p>
        </section>

        {/* SECTION 2 */}
        <section className="mb-10">
          <h2 className="text-2xl font-semibold mb-3">
            {t('titol_2')}
          </h2>
          <p className="text-secondary/80 leading-relaxed">
            {t('text_2', { company })}
          </p>
        </section>

        {/* SECTION 3 */}
        <section className="mb-10">
          <h2 className="text-2xl font-semibold mb-3">
            {t('titol_3')}
          </h2>
          <p className="text-secondary/80 leading-relaxed">
            {t('text_3')}
          </p>
        </section>

        {/* SECTION 4 */}
        <section className="mb-10">
          <h2 className="text-2xl font-semibold mb-3">
            {t('titol_4')}
          </h2>
          <p className="text-secondary/80 leading-relaxed">
            {t('text_4', { company })}
          </p>
        </section>

        {/* SECTION 5 */}
        <section className="mb-10">
          <h2 className="text-2xl font-semibold mb-3">
            {t('titol_5')}
          </h2>
          <p className="text-secondary/80 leading-relaxed">
            {t('text_5')}
          </p>
        </section>

        {/* SECTION 6 */}
        <section className="mb-10">
          <h2 className="text-2xl font-semibold mb-3">
            {t('titol_6')}
          </h2>
          <p className="text-secondary/80 leading-relaxed">
            {t('text_6', { company })}
          </p>
        </section>

        {/* SECTION 7 */}
        <section className="mb-10">
          <h2 className="text-2xl font-semibold mb-3">
            {t('titol_7')}
          </h2>
          <p className="text-secondary/80 leading-relaxed">
            {t('text_7')}
          </p>
        </section>

        {/* SECTION 8 */}
        <section className="mb-10">
          <h2 className="text-2xl font-semibold mb-3">
            {t('titol_8')}
          </h2>
          <p className="text-secondary/80 leading-relaxed">
            {t('text_8')}
          </p>
        </section>

        {/* SECTION 9 */}
        <section className="mb-10">
          <h2 className="text-2xl font-semibold mb-3">
            {t('titol_9')}
          </h2>
          <p className="text-secondary/80 leading-relaxed">
            {t('text_9', { company })}
          </p>
        </section>

        {/* SECTION 10 */}
        <section className="mb-10">
          <h2 className="text-2xl font-semibold mb-3">
            {t('titol_10')}
          </h2>
          <p className="text-secondary/80 leading-relaxed">
            {t('text_10')}
          </p>
        </section>

        {/* SECTION 11 */}
        <section className="mb-10">
          <h2 className="text-2xl font-semibold mb-3">
            {t('titol_11')}
          </h2>
          <p className="text-secondary/80 leading-relaxed">
            {t('text_11', { email })}
          </p>
        </section>

        {/* DATA DE VERSIÓ */}
        <p className="mt-12 border-t border-secondary/20 pt-6 text-sm text-secondary/70">
          {t('last_update', { version })}
        </p>

      </div>
    </main>
  );
}