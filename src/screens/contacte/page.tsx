import ContactSchema from "@/src/components/seo/ContactSchema";
import BreadcrumbSchema from "@/src/components/seo/BreadcrumbSchema";

export default function contact() {
  return (
    <main>
      <ContactSchema />

      <BreadcrumbSchema
        items={[
          {
            key: "contact",
            url: "/contacte/",
          },
        ]}
      />
    </main>
  );
}