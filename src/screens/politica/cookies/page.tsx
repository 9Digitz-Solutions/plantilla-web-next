"use client";

import { useTranslations } from 'next-intl';
import { site } from "@/src/config/site";
import CookieSettingsButton from '@/src/components/cookies/CookieSettingsButton';

export default function cookies() {
  const t = useTranslations('cookies');

  return (
    <main className="min-h-screen bg-background text-foreground">
      <div className="mx-auto max-w-4xl px-6 py-20">
            {/* HEADER */}
    <header className="mb-12">
      <h1 className="font-primary text-2xl font-medium uppercase">
        {t('title')}
      </h1>
    </header>

    {/* 1. INFORMACIO SOBRE COOKIES */}
    <section className="mb-10">
      <h2 className="font-primary text-2xl font-medium uppercase">
        {t('titol_1')}
      </h2>
      <p className="text-secondary/80 leading-relaxed">
        {t('text_1_1')}
      </p>
    </section>

    {/* 2. QUE SON LES COOKIES */}
    <section className="mb-10">
      <h2 className="font-primary text-2xl font-medium uppercase">
        {t('titol_2')}
      </h2>
      <p className="text-secondary/80 leading-relaxed">
        {t('text_2_1')}
      </p>
      <p className="text-secondary/80 leading-relaxed mt-3">
        {t('text_2_2')}
      </p>
    </section>

    {/* 3. COOKIES AFECTADES I EXCEPTUADES */}
    <section className="mb-10">
      <h2 className="font-primary text-2xl font-medium uppercase">
        {t('titol_3')}
      </h2>
      <p className="text-secondary/80 leading-relaxed">
        {t('text_3_1')}
      </p>
    </section>

    {/* 4. TIPUS DE COOKIES */}
    <section className="mb-10">
      <h2 className="font-primary text-2xl font-semibold uppercase mb-4">
        {t('titol_4')}
      </h2>

      <h3 className="font-primary text-2xl font-medium uppercase mb-4">
        {t('subtitol_4_1')}
      </h3>

      <ul className="list-disc pl-6 space-y-3 text-secondary/80 leading-relaxed">
        <li>{t('text_4_1')}</li>
        <li>{t('text_4_2')}</li>
        <li>{t('text_4_3')}</li>
        <li>{t('text_4_4')}</li>
        <li>{t('text_4_5')}</li>
        <li>{t('text_4_6')}</li>
        <li>{t('text_4_7')}</li>
      </ul>

      <h3 className="font-primary text-2xl font-medium uppercase my-4">
        {t('subtitol_4_2')}
      </h3>

      <ul className="list-disc pl-6 space-y-3 text-secondary/80 leading-relaxed">
        <li>{t('text_4_8')}</li>
        <li>{t('text_4_9')}</li>
      </ul>

      <h3 className="font-primary text-2xl font-medium uppercase my-4">
        {t('subtitol_4_3')}
      </h3>

      <ul className="list-disc pl-6 space-y-3 text-secondary/80 leading-relaxed">
        <li>{t('text_4_10')}</li>
        <li>{t('text_4_11')}</li>
      </ul>
    </section>

    
    <section className="space-y-8 mb-12">
      <h2 className="font-primary text-2xl font-medium uppercase">
        {t("tractament_tit")}
      </h2>

      <div className="space-y-6">
        <p>
          {t("tractament_intro", {
            company: site.legalName,
          })}
        </p>

        <article className="space-y-2">
          <h3 className="font-primary text-lg font-medium">
            {t("tractament_finalitat_tit")}
          </h3>
          <p>{t("tractament_finalitat")}</p>
        </article>

        <article className="space-y-2">
          <h3 className="font-primary text-lg font-medium">
            {t("tractament_legitimacio_tit")}
          </h3>
          <p>{t("tractament_legitimacio")}</p>
        </article>

        <article className="space-y-2">
          <h3 className="font-primary text-lg font-medium">
            {t("tractament_conservacio_tit")}
          </h3>
          <p>{t("tractament_conservacio")}</p>
        </article>

        <article className="space-y-2">
          <h3 className="font-primary text-lg font-medium">
            {t("tractament_comunicacio_tit")}
          </h3>
          <p>{t("tractament_comunicacio")}</p>
        </article>

        <article className="space-y-2">
          <h3 className="font-primary text-lg font-medium">
            {t("tractament_drets_tit")}
          </h3>
          <ul className="list-disc space-y-2 pl-6">
            <li>{t("tractament_dret1")}</li>
            <li>{t("tractament_dret2")}</li>
          </ul>
        </article>

        <article className="space-y-2">
          <h3 className="font-primary text-lg font-medium">
            {t("tractament_contacte_tit")}
          </h3>

          <p>
            {t("tractament_contacte", {
              company: site.legalName,
              address: `${site.address.streetAddress}, ${site.address.postalCode} ${site.address.addressLocality}`,
              email: site.contact.email,
            })}
          </p>
        </article>
      </div>
    </section>


{/* 6. COOKIES UTILITZADES */}
<section className="mb-10">
  <h2 className="text-2xl font-semibold mb-3">
    {t("titol_6")}
  </h2>

  <p className="text-secondary/80 leading-relaxed mb-6">
    {t("text_6_1")}
  </p>

  {/* COOKIES CONTROLADES PER L'EDITOR */}
  <h3 className="text-xl font-semibold mb-3">
    {t("subtitol_6_1")}
  </h3>

  <h4 className="font-semibold mb-3">
    {t("subtitol_6_2")}
  </h4>

  <div className="overflow-x-auto mb-8">
    <table className="w-full border-collapse text-sm">
      <thead>
        <tr className="bg-secondary/10">
          <th className="border p-3 text-left">
            {t("table_owner")}
          </th>
          <th className="border p-3 text-left">
            {t("table_cookie")}
          </th>
          <th className="border p-3 text-left">
            {t("table_purpose")}
          </th>
          <th className="border p-3 text-left">
            {t("table_duration")}
          </th>
        </tr>
      </thead>

      <tbody>
        {Array.from({ length: 7 }, (_, i) => (
          <tr key={i}>
            <td className="border p-3">
              {i < 2
                ? new URL(site.url).hostname
                : t(`tech_${i + 1}_owner`)}
            </td>
            <td className="border p-3">
              {t(`tech_${i + 1}_cookie`)}
            </td>
            <td className="border p-3">
              {t(`tech_${i + 1}_purpose`)}
            </td>
            <td className="border p-3">
              {t(`tech_${i + 1}_duration`)}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>

  {/* COOKIES DE GOOGLE */}
  <h4 className="font-semibold mb-3">
    {t("subtitol_6_3")}
  </h4>

  <p className="text-secondary/80 leading-relaxed mb-4">
    {t("text_6_2", { company: site.legalName })}
  </p>

  <div className="overflow-x-auto mb-8">
    <table className="w-full border-collapse text-sm">
      <thead>
        <tr className="bg-secondary/10">
          <th className="border p-3 text-left">
            {t("table_owner")}
          </th>
          <th className="border p-3 text-left">
            {t("table_cookie")}
          </th>
          <th className="border p-3 text-left">
            {t("table_purpose")}
          </th>
          <th className="border p-3 text-left">
            {t("table_duration")}
          </th>
        </tr>
      </thead>

      <tbody>
        {Array.from({ length: 15 }, (_, i) => (
          <tr key={i}>
            <td className="border p-3">
              {t(`google_${i + 1}_owner`)}
            </td>
            <td className="border p-3">
              {t(`google_${i + 1}_cookie`)}
            </td>
            <td className="border p-3">
              {t(`google_${i + 1}_purpose`)}
            </td>
            <td className="border p-3">
              {t(`google_${i + 1}_duration`)}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
</section>

 {/* 7. COOKIES DE TERCERS */}
    <section className="mb-10">
      <h2 className="text-2xl font-semibold mb-3">
        {t('titol_7')}
      </h2>

      <p className="text-secondary/80 leading-relaxed mb-4">
        {t('text_7_1')}
      </p>
      <p className="text-secondary/80 leading-relaxed mb-4">
        {t('text_7_2')}
      </p>

      <h3 className="text-xl font-semibold mb-3">
        {t('subtitol_7_1')}
      </h3>

      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-sm">
          <thead>
            <tr className="bg-secondary/10">
              <th className="border p-3 text-left">{t('table_provider')}</th>
              <th className="border p-3 text-left">{t('table_privacy')}</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="border p-3">Google</td>
              <td className="border p-3">
                <a href="https://privacy.google.com/take-control.html" target="_blank" rel="noopener noreferrer" className="underline">
                  https://privacy.google.com/take-control.html
                </a>
              </td>
            </tr>
            <tr>
              <td className="border p-3">Google</td>
              <td className="border p-3">
                <a href="https://safety.google/privacy/privacy-controls/" target="_blank" rel="noopener noreferrer" className="underline">
                  https://safety.google/privacy/privacy-controls/
                </a>
              </td>
            </tr>
            <tr>
              <td className="border p-3">google.com</td>
              <td className="border p-3">{t('provider_no_link')}</td>
            </tr>
            <tr>
              <td className="border p-3">google.com</td>
              <td className="border p-3">
                <a href="https://safety.google/privacy/privacy-controls/" target="_blank" rel="noopener noreferrer" className="underline">
                  https://safety.google/privacy/privacy-controls/
                </a>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>

    {/* 8. PANELL DE CONFIGURACIO */}
    <section className="mb-10">
      <h2 className="text-2xl font-semibold mb-3">
        {t('titol_8')}
      </h2>
      <p className="text-secondary/80 leading-relaxed mb-4">
        {t('text_8_1')}
      </p>
      <CookieSettingsButton
        label={t('text_8_2')}
        className="font-semibold underline"
      />
    </section>

        {/* 9. GESTIO DE COOKIES DES DEL NAVEGADOR */}
    <section className="mb-10">
      <h2 className="text-2xl font-semibold mb-3">
        {t('titol_9')}
      </h2>

      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-sm">
          <tbody>
            <tr>
              <th className="border p-3 text-left">{t('browser_action_1')}</th>
              <td className="border p-3">{t('browser_text_1')}</td>
            </tr>
            <tr>
              <th className="border p-3 text-left">{t('browser_action_2')}</th>
              <td className="border p-3">{t('browser_text_2')}</td>
            </tr>
            <tr>
              <th className="border p-3 text-left">{t('browser_action_3')}</th>
              <td className="border p-3">{t('browser_text_3')}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>

    {/* 10. ELIMINAR COOKIES DELS NAVEGADORS */}
    <section className="mb-10">
      <h2 className="text-2xl font-semibold mb-5">
        {t('titol_10')}
      </h2>

      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-sm">
          <tbody>
            {['chrome', 'edge', 'explorer', 'firefox', 'safari', 'opera'].map(browser => (
              <tr key={browser}>
                <th className="border p-3 text-left">
                  {t(`browser_${browser}`)}
                </th>
                <td className="border p-3">
                  <a
                    href={t(`browser_${browser}_url`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline break-all"
                  >
                    {t(`browser_${browser}_url`)}
                  </a>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
            <p className="mt-6 text-sm text-secondary/70">
        {t("cookies_version", {
          version: site.legal.versionDate,
        })}
      </p>
    </section>


      </div>
    </main>
  );
}