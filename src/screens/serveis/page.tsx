import ServicesSchema from "@/src/components/seo/ServicesSchema";
import BreadcrumbSchema from "@/src/components/seo/BreadcrumbSchema";

export default function serveis() {
  return (
    <main>
      <ServicesSchema />

      <BreadcrumbSchema
        items={[
          {
            key: "services",
            url: "/serveis/",
          },
        ]}
      />
    </main>
  );
}