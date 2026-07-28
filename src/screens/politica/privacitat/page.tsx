import { useTranslations } from 'next-intl';

export default function privacitat() {
  const t = useTranslations('privacy');

  return (
    <main className="min-h-screen bg-background text-foreground">
      <div className="mx-auto max-w-4xl px-6 py-20">
        
        {/* HEADER */}
        <header className="mb-12">
          <h1 className="text-4xl font-bold tracking-tight">
            {t('title')}
          </h1>
          <p className="mt-4 text-base text-secondary/70">
            {t('last_update')}
          </p>
        </header>

        {/* SECTION 1 */}
        <section className="mb-10">
          <h2 className="text-2xl font-semibold mb-3">
            {t('titol_1')}
          </h2>
          <p className="text-secondary/80 leading-relaxed">
            {t('text_1')}
          </p>
        </section>

        {/* SECTION 2 */}
        <section className="mb-10">
          <h2 className="text-2xl font-semibold mb-3">
            {t('titol_2')}
          </h2>
          <p className="text-secondary/80 leading-relaxed">
            {t('text_2')}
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
            {t('text_4')}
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
            {t('text_6')}
          </p>
        </section>

        {/* SECTION 6_1 */}
        <section className="mb-10">
          <h2 className="text-2xl font-regular mb-3">
            {t('titol_6_1')}
          </h2>
          <p className="text-secondary/80 leading-relaxed">
            {t('text_6_1')}
          </p>
          <p className="text-secondary/80 leading-relaxed">
            {t('text_6_2')}
          </p>
           <a className="text-blue-900 underline leading-relaxed"
           href='https://bytcat.cat/ca'>
            https://bytcat.cat
          </a>
          <a className="text-blue-900 ml-4  underline leading-relaxed"
           href='https://bytcat.cat/ca/politica'>
            https://bytcat.cat/politica
          </a>
          <a className="text-blue-900 ml-4  underline leading-relaxed"
           href='https://bytcat.cat/ca/serveis'>
            https://bytcat.cat/serveis
          </a>
          <a className="text-blue-900 ml-4  underline leading-relaxed"
           href='https://bytcat.cat/ca/solucions'>
            https://bytcat.cat/solucions
          </a>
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
            {t('text_9')}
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

      </div>
    </main>
  );
}