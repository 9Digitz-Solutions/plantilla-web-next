import AboutSchema from "@/src/components/seo/AboutSchema";
import BreadcrumbSchema from "@/src/components/seo/BreadcrumbSchema";

export default function quisom() {
  return (
    <main>
      <AboutSchema />

      <BreadcrumbSchema
        items={[
          {
            key: "about",
            url: "/qui-som/",
          },
        ]}
      />

      <section>
        <h1>Hola</h1>
      </section>
    </main>
  );
}