import { useTranslations } from 'next-intl';
import HomeSchema from '@/src/components/seo/HomeSchema';

export default function HomePage() {
  const t = useTranslations('home');

  return (
   <main>

    <HomeSchema />

      <section className="max-w-6xl mx-auto px-4 py-20">
        <h1 className="text-4xl font-bold mb-4">
          {t('title')}
        </h1>

        <p className="text-lg text-gray-600">
          {t('description')}
        </p>
      </section>

   </main>   
  );
}