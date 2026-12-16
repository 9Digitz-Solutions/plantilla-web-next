import { useTranslations } from "next-intl";
import { site } from "@/src/config/site";

export default function AvisLegal() {
  const t = useTranslations("avis");

  return (
    <main className="min-h-screen bg-background text-foreground">
      <div className="mx-auto max-w-4xl px-6 py-20">

        {/* LSSI */}
        <section className="mb-12">
          <h2 className="mb-6 font-primary text-2xl font-semibold uppercase">
            {t("lssi_tit")}
          </h2>

          <div className="space-y-4">
            <p>{t("lssi_p1", { company: site.legalName })}</p>
            <p>{t("lssi_p2")}</p>
            <p>{t("lssi_p3", { company: site.legalName })}</p>
          </div>
        </section>


      {/* DADES IDENTIFICADORES */}
      <section className="mb-12">
        <h2 className="mb-6 font-primary text-2xl font-semibold uppercase">
          {t("dades_tit")}
        </h2>

        <div className="overflow-hidden rounded-lg border border-secondary/20">
          <table className="w-full border-collapse text-left">
            <tbody className="divide-y divide-secondary/20">
              <tr>
                <td className="w-2/5 bg-tertiary/40 px-4 py-4 font-semibold">
                  {t("dades_domain")}
                </td>
                <td className="px-4 py-4 break-all">
                  {site.url}
                </td>
              </tr>

              <tr>
                <td className="bg-tertiary/40 px-4 py-4 font-semibold">
                  {t("dades_commercial")}
                </td>
                <td className="px-4 py-4">{site.legal.commercialName}</td>
              </tr>

              <tr>
                <td className="bg-tertiary/40 px-4 py-4 font-semibold">
                  {t("dades_company")}
                </td>
                <td className="px-4 py-4">{site.legalName}</td>
              </tr>

              <tr>
                <td className="bg-tertiary/40 px-4 py-4 font-semibold">
                  {t("dades_tax")}
                </td>
                <td className="px-4 py-4">{site.taxId}</td>
              </tr>

              <tr>
                <td className="bg-tertiary/40 px-4 py-4 font-semibold">
                  {t("dades_address")}
                </td>
                <td className="px-4 py-4">
                  {site.address.streetAddress}, {site.address.postalCode}{" "}
                  {site.address.addressLocality}
                </td>
              </tr>

              <tr>
                <td className="bg-tertiary/40 px-4 py-4 font-semibold">
                  {t("dades_phone")}
                </td>
                <td className="px-4 py-4">{site.contact.telephone}</td>
              </tr>

              <tr>
                <td className="bg-tertiary/40 px-4 py-4 font-semibold">
                  {t("dades_email")}
                </td>
                <td className="px-4 py-4">{site.contact.email}</td>
              </tr>

              <tr>
                <td className="bg-tertiary/40 px-4 py-4 font-semibold">
                  {t("dades_registry")}
                </td>
                <td className="px-4 py-4">
                  {site.legal.registration.registry}:{" "}
                  {t("registry_volume")} {site.legal.registration.volume},{" "}
                  {t("registry_folio")} {site.legal.registration.folio},{" "}
                  {t("registry_section")} {site.legal.registration.section},{" "}
                  {t("registry_sheet")} {site.legal.registration.sheet}.
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* PROPIETAT INTELECTUAL */}
      <section className="space-y-6 mb-12">
            <h2 className="font-primary text-xl font-semibold uppercase md:text-2xl">
              {t("propietat_tit")}
            </h2>

            <div className="space-y-4">
              <p>{t("propietat_p1")}</p>
              <p>{t("propietat_p2")}</p>
              <p>
                {t("propietat_p3", {
                  company: site.legalName,
                  url: site.url,
                })}
              </p>
              <p>
                {t("propietat_p4", {
                  company: site.legalName,
                })}
              </p>
              <p>
                {t("propietat_p5", {
                  email: site.contact.email,
                })}
              </p>
            </div>
       </section>


      {/* Secció 3 - Exempció de responsabilitats */}
      <section className="space-y-6 mb-12">
        <h2 className="font-primary text-xl font-semibold uppercase md:text-2xl">
          {t("exempcio_tit")}
        </h2>

        <div className="space-y-4">
          <p>
            {t("exempcio_p1", {
              company: site.legalName,
            })}
          </p>
        </div>
      </section>


      {/* Secció - Ús de Cookies */}
      <section className="space-y-6 mb-12">
        <h2 className="font-primary text-xl font-semibold uppercase md:text-2xl">
          {t("cookies_tit")}
        </h2>

        <div className="space-y-4">
          <p>{t("cookies_p1")}</p>
          <p>{t("cookies_p2")}</p>
          <p>{t("cookies_p3")}</p>
          <p>{t("cookies_p4")}</p>
        </div>
      </section>


      {/* Secció - Política d'enllaços */}
      <section className="space-y-6 mb-12">
        <h2 className="font-primary text-xl font-semibold uppercase md:text-2xl">
          {t("enllacos_tit")}
        </h2>

        <div className="space-y-4">
          <p>
            {t("enllacos_p1", {
              company: site.legalName,
            })}
          </p>

          <p>
            {t("enllacos_p2", {
              company: site.legalName,
            })}
          </p>

          <p>
            {t("enllacos_p3", {
              company: site.legalName,
            })}
          </p>

          <p>
            {t("enllacos_p4", {
              company: site.legalName,
              email: site.contact.email,
            })}
          </p>
        </div>
      </section>


      {/* Secció - Adreces IP */}
      <section className="space-y-6 mb-12">
        <h2 className="font-primary text-xl font-semibold uppercase md:text-2xl">
          {t("ip_tit")}
        </h2>

        <div className="space-y-4">
          <p>{t("ip_p1")}</p>
          <p>{t("ip_p2")}</p>
          <p>{t("ip_p3")}</p>
        </div>
      </section>

      {/* Secció 4 - Llei aplicable i jurisdicció */}
      <section className="space-y-6">
        <h2 className="font-primary text-xl font-semibold uppercase md:text-2xl">
          {t("jurisdiccio_tit")}
        </h2>

        <div className="space-y-4">
          <p>
            {t("jurisdiccio_p1", {
              law: site.legal.jurisdiction,
            })}
          </p>

          <p>
            {t("jurisdiccio_version", {
              version: site.legal.versionDate,
            })}
          </p>
        </div>
      </section>





      </div>
    </main>
  );
}