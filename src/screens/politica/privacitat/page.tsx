
"use client";

import { useTranslations } from "next-intl";
import { site } from "@/src/config/site";

export default function InfoUsuari() {
  const t = useTranslations("privacy");

  return (
  <main className="min-h-screen bg-background text-foreground">
     <div className="mx-auto max-w-4xl px-6 py-20">
  

    <section className="space-y-8 mb-12">
      <h1 className="font-primary text-2xl font-medium uppercase">
        {t("info_tit")}
      </h1>

      <div className="space-y-8">
        <article className="space-y-3">
          <h3 className="font-primary text-lg font-medium">
            {t("info_q1")}
          </h3>
          <p>
            {t("info_a1", { company: site.legalName })}
          </p>
        </article>

        <article className="space-y-3">
          <h3 className="font-primary text-lg font-medium">
            {t("info_q2")}
          </h3>
          <p>{t("info_a2")}</p>
          <ul className="list-disc space-y-2 pl-6">
            <li>{t("info_a2_item1")}</li>
          </ul>
        </article>

        <article className="space-y-3">
          <h3 className="font-primary text-lg font-medium">
            {t("info_q3")}
          </h3>
          <p>{t("info_a3")}</p>
        </article>

        <article className="space-y-3">
          <h3 className="font-primary text-lg font-medium">
            {t("info_q4")}
          </h3>
          <p>
            {t("info_a4", { company: site.legalName })}
          </p>
        </article>

        {/* Drets de l'usuari */}
        <article className="space-y-3">
          <h3 className="font-primary text-lg font-medium">
            {t("drets_tit")}
          </h3>

          <p>{t("drets_intro")}</p>

          <ul className="list-disc space-y-2 pl-6">
            <li>{t("drets_1")}</li>
            <li>{t("drets_2")}</li>
            <li>{t("drets_3")}</li>
          </ul>
        </article>

        {/* Contacte per exercir els drets */}
        <article className="space-y-3">
          <h3 className="font-primary text-lg font-medium">
            {t("drets_contacte_tit")}
          </h3>

          <p>
            {t("drets_contacte", {
              company: site.legalName,
              address: `${site.address.streetAddress}, ${site.address.postalCode} ${site.address.addressLocality} (${site.address.addressRegion})`,
              email: site.contact.email,
            })}
          </p>
        </article>
      </div>
    </section>

    <section className="space-y-8 mb-12">
  <h2 className="font-primary text-2xl font-medium uppercase">
    {t("obligatori_tit")}
  </h2>

  <div className="space-y-4">
    <p>
      {t("obligatori_p1", {
        company: site.legalName,
      })}
    </p>

    <p>
      {t("obligatori_p2", {
        company: site.legalName,
      })}
    </p>
  </div>
    </section>

    <section className="space-y-8">
  <h2 className="font-primary text-2xl font-medium uppercase">
    {t("seguretat_tit")}
  </h2>

  <div className="space-y-4">
    <p>
      {t("seguretat_p1", {
        company: site.legalName,
      })}
    </p>

    <p>
      {t("seguretat_p2", {
        company: site.legalName,
      })}
    </p>

    <p>
      {t("seguretat_p3", {
        company: site.legalName,
        address: `${site.address.streetAddress}, ${site.address.postalCode} ${site.address.addressLocality} (${site.address.addressRegion})`,
        email: site.contact.email,
      })}
    </p>

    <p>
      {t("seguretat_version", {
        version: site.legal.versionDate,
      })}
    </p>
  </div>
    </section>

    </div>
  </main>
  );
}
