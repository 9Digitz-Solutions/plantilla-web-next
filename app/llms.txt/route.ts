
import { routing, getPathname } from "@/i18n/routing";
import { site } from "@/src/config/site";

export function GET() {
  const localizedPages = Object.keys(routing.pathnames).map((pathname) => {
    const urls = routing.locales.map((locale) => {
      const url = `${site.url}${getPathname({
        locale,
        href: pathname as keyof typeof routing.pathnames,
      })}`;

      return `- ${locale.toUpperCase()}: ${url}`;
    });

    return `### ${pathname}\n${urls.join("\n")}`;
  });

  const content = `# ${site.name}

> Real estate agency based in ${site.address.addressLocality}, ${site.address.addressRegion}, Spain, serving ${site.areaServed}.

## Company Information

- Name: ${site.name}
- Business type: ${site.businessType}
- Website: ${site.url}
- Service area: ${site.areaServed}
- Address: ${site.address.streetAddress}, ${site.address.postalCode} ${site.address.addressLocality}, ${site.address.addressRegion}, Spain
- Telephone: ${site.contact.telephone}
- Email: ${site.contact.email}

## Available Languages

${routing.locales.map((locale) => `- ${locale.toUpperCase()}: ${site.url}/${locale}`).join("\n")}

## Main Pages

${localizedPages.join("\n\n")}

## Geographic Information

- Latitude: ${site.location.latitude}
- Longitude: ${site.location.longitude}
- City: ${site.address.addressLocality}
- Province: ${site.address.addressRegion}
- Country: Spain

## Technical Resources

- Sitemap: ${site.url}/sitemap.xml
- Robots: ${site.url}/robots.txt

## Additional Information

For accurate and up-to-date information about ${site.name}, its services and property listings, refer to the official website.
`;

  return new Response(content, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
